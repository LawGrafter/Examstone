/**
 * Production server for Railway (or any Node host).
 * Serves the static site that `npm run build` writes to /out, and handles the contact form.
 * No dependencies: Node 22 built-ins only.
 *
 * Environment variables (set in Railway > Variables):
 *   PORT              set by Railway automatically
 *   CANONICAL_HOST    default examstone.com; www and examstone.in are redirected here
 *   NYLAS_API_KEY, NYLAS_GRANT_ID, NYLAS_API_URI, NYLAS_SENDER_EMAIL
 *                     preferred: send through the Nylas HTTPS API (same grant as the Rapid Steno
 *                     backend). Railway blocks SMTP on Hobby plans, so Nylas is what works there.
 *   SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS   fallback when Nylas is not set (e.g. local dev)
 *   CONTACT_TO        where contact emails go (default info@rapidsteno.com)
 *   CONTACT_WEBHOOK_URL optional: also POST each message as JSON (Make, Zapier, Google Apps Script)
 * Every message is also written to the Railway logs, so none is lost if email fails.
 * Locally, `npm start` reads these from .env (never committed).
 */
import { createServer } from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { join, extname, normalize } from 'node:path'
import { gzipSync } from 'node:zlib'
import { fileURLToPath } from 'node:url'
import nodemailer from 'nodemailer'
import { normalizeMobile, emailProblem } from './lib/contact-rules.mjs'

const ROOT = join(fileURLToPath(new URL('.', import.meta.url)), 'out')
const PORT = Number(process.env.PORT) || 3000
const CANONICAL = process.env.CANONICAL_HOST || 'examstone.com'
const REDIRECT_HOSTS = new Set([`www.${CANONICAL}`, 'examstone.in', 'www.examstone.in'])

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml; charset=utf-8',
  '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif', '.ico': 'image/x-icon', '.gif': 'image/gif',
  '.woff': 'font/woff', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.map': 'application/json',
}
const COMPRESSIBLE = new Set(['.html', '.css', '.js', '.json', '.txt', '.xml', '.svg', '.webmanifest', '.map'])
const SECURITY = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Frame-Options': 'SAMEORIGIN',
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
}

/** Files are read once and kept in memory (the site is small and never changes while running). */
const cache = new Map()
async function load(file) {
  if (cache.has(file)) return cache.get(file)
  const s = await stat(file).catch(() => null)
  if (!s || !s.isFile()) return null
  const body = await readFile(file)
  const ext = extname(file).toLowerCase()
  const entry = { body, gz: COMPRESSIBLE.has(ext) && body.length > 1024 ? gzipSync(body) : null, type: TYPES[ext] || 'application/octet-stream', ext }
  cache.set(file, entry)
  return entry
}

function send(req, res, status, entry, pathname) {
  const headers = { ...SECURITY, 'Content-Type': entry.type, Vary: 'Accept-Encoding' }
  headers['Cache-Control'] = pathname.startsWith('/_next/static/')
    ? 'public, max-age=31536000, immutable'
    : entry.ext === '.html' ? 'public, max-age=0, must-revalidate' : 'public, max-age=86400'
  let body = entry.body
  if (entry.gz && /\bgzip\b/.test(req.headers['accept-encoding'] || '')) { body = entry.gz; headers['Content-Encoding'] = 'gzip' }
  headers['Content-Length'] = body.length
  res.writeHead(status, headers)
  res.end(req.method === 'HEAD' ? undefined : body)
}

function redirect(res, status, location) {
  res.writeHead(status, { ...SECURITY, Location: location, 'Content-Length': 0 })
  res.end()
}

async function readBody(req, limit = 20_000) {
  let size = 0
  const chunks = []
  for await (const c of req) {
    size += c.length
    if (size > limit) throw new Error('too large')
    chunks.push(c)
  }
  return Buffer.concat(chunks).toString('utf8')
}

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])

const mailer = process.env.SMTP_USER && process.env.SMTP_PASS
  ? nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: Number(process.env.SMTP_PORT) || 587,
      secure: Number(process.env.SMTP_PORT) === 465,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 20_000,
    })
  : null
const env = (k) => (process.env[k] || '').trim()
const nylasReady = () => !!(env('NYLAS_API_KEY') && env('NYLAS_GRANT_ID'))
console.log(nylasReady() ? '[contact] email via Nylas (HTTPS)' : mailer ? '[contact] email via SMTP' : '[contact] no email set up: messages are only logged')

/** Send one email through the Nylas v3 API, from the grant's mailbox. */
async function sendViaNylas({ to, replyTo, subject, html }) {
  const base = (env('NYLAS_API_URI') || 'https://api.us.nylas.com').replace(/\/$/, '')
  const message = { subject, body: html, to: [{ email: to }], reply_to: [replyTo] }
  if (env('NYLAS_SENDER_EMAIL')) message.from = [{ name: 'Examstone Website', email: env('NYLAS_SENDER_EMAIL') }]
  const r = await fetch(`${base}/v3/grants/${encodeURIComponent(env('NYLAS_GRANT_ID'))}/messages/send`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${env('NYLAS_API_KEY')}`, 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(message),
    signal: AbortSignal.timeout(30_000),
  })
  const text = await r.text().catch(() => '')
  if (!r.ok) throw new Error(`Nylas send failed (HTTP ${r.status}): ${text.slice(0, 300)}`)
  let id
  try { id = JSON.parse(text)?.data?.id } catch {}
  return { messageId: id || 'nylas' }
}

async function deliverContact(msg) {
  console.log('[contact]', JSON.stringify(msg))
  const jobs = []
  if (nylasReady() || mailer) {
    const when = new Date(msg.at).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' })
    const to = process.env.CONTACT_TO || 'info@rapidsteno.com'
    const subject = `Examstone contact form: ${msg.topic ? msg.topic + ' - ' : ''}${msg.name}`
    const mailHtml = `<div style="font-family:Arial,sans-serif;font-size:15px;color:#14213D"><h2 style="margin:0 0 12px">New message from examstone.com</h2><table cellpadding="6" style="border-collapse:collapse"><tr><td style="color:#5B6A92">Name</td><td><b>${esc(msg.name)}</b></td></tr><tr><td style="color:#5B6A92">Email</td><td><a href="mailto:${esc(msg.email)}">${esc(msg.email)}</a></td></tr><tr><td style="color:#5B6A92">Mobile</td><td><a href="https://wa.me/91${esc(msg.phone.replace(/\D/g, '').slice(-10))}">${esc(msg.phone || '-')}</a> (WhatsApp)</td></tr><tr><td style="color:#5B6A92">Topic</td><td>${esc(msg.topic || '-')}</td></tr><tr><td style="color:#5B6A92">Sent</td><td>${esc(when)} IST</td></tr></table><p style="margin:16px 0 6px;color:#5B6A92">Message</p><div style="padding:14px 16px;background:#F4F6FB;border-left:3px solid #F59E0B;white-space:pre-wrap">${esc(msg.message)}</div><p style="color:#8F9CC0;font-size:13px">Reply to this email to answer the student directly.</p></div>`
    if (nylasReady()) {
      jobs.push(sendViaNylas({ to, replyTo: { email: msg.email, name: msg.name.replace(/"/g, '') }, subject, html: mailHtml }))
    } else jobs.push(mailer.sendMail({
      from: `"Examstone Website" <${process.env.SMTP_USER}>`,
      to,
      replyTo: `"${msg.name.replace(/"/g, '')}" <${msg.email}>`,
      subject,
      text: `Name: ${msg.name}\nEmail: ${msg.email}\nMobile: ${msg.phone || '-'}\nTopic: ${msg.topic || '-'}\nSent: ${when} IST\n\n${msg.message}\n\nReply to this email to answer the student.`,
      html: mailHtml,
    }))
  }
  if (process.env.CONTACT_WEBHOOK_URL) {
    jobs.push(fetch(process.env.CONTACT_WEBHOOK_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(msg) }))
  }
  const results = await Promise.allSettled(jobs)
  for (const r of results) {
    if (r.status === 'rejected') console.error('[contact] delivery failed:', r.reason?.message || r.reason)
    else if (r.value && r.value.ok === false) console.error('[contact] webhook failed:', r.value.status)
    else if (r.value?.messageId) console.log('[contact] email sent', r.value.messageId)
  }
}

async function handleContact(req, res) {
  let back = null
  try {
    const f = new URLSearchParams(await readBody(req))
    const mobile = normalizeMobile(f.get('phone'))
    const email = (f.get('email') || '').trim().slice(0, 254)
    const msg = {
      name: (f.get('name') || '').trim().slice(0, 120),
      email,
      phone: mobile ? `+91 ${mobile.slice(0, 5)} ${mobile.slice(5)}` : '',
      topic: (f.get('topic') || '').trim().slice(0, 80),
      message: (f.get('message') || '').trim().slice(0, 5000),
      at: new Date().toISOString(),
    }
    if (f.get('company')) {
      // Honeypot filled in: a bot. Show the thanks page and send nothing.
    } else if (!mobile) back = 'phone'
    else if (emailProblem(email)) back = 'email'
    else if (msg.name.length >= 2 && msg.message) {
      // Reply at once; email delivery runs in the background so the visitor never waits on it.
      deliverContact(msg).catch((e) => console.error('[contact] delivery error:', e?.message || e))
    }
  } catch (e) {
    console.error('[contact] bad request:', e.message)
  }
  redirect(res, 303, back ? `/contact/?error=${back}#message` : '/contact/thanks/')
}

const server = createServer(async (req, res) => {
  try {
    const host = (req.headers['x-forwarded-host'] || req.headers.host || '').split(':')[0].toLowerCase()
    const url = new URL(req.url, 'http://x')
    if (REDIRECT_HOSTS.has(host)) return redirect(res, 301, `https://${CANONICAL}${url.pathname}${url.search}`)

    let pathname
    try { pathname = decodeURIComponent(url.pathname) } catch { pathname = '/' }

    if (req.method === 'POST' && (pathname === '/contact/thanks/' || pathname === '/contact/thanks' || pathname === '/contact/')) return handleContact(req, res)
    if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405, { Allow: 'GET, HEAD' }); return res.end() }
    if (pathname === '/healthz') { res.writeHead(200, { 'Content-Type': 'text/plain' }); return res.end('ok') }

    // trailingSlash: true in next.config, so page URLs end in "/". Add it when missing.
    if (!extname(pathname) && !pathname.endsWith('/')) return redirect(res, 308, `${pathname}/${url.search}`)

    const safe = normalize(pathname).replace(/^(\.\.[/\\])+/, '')
    const file = join(ROOT, safe, safe.endsWith('/') ? 'index.html' : '')
    if (!file.startsWith(ROOT)) return redirect(res, 302, '/')

    const entry = await load(file)
    if (entry) return send(req, res, 200, entry, pathname)
    const notFound = await load(join(ROOT, '404.html'))
    if (notFound) return send(req, res, 404, notFound, '/404.html')
    res.writeHead(404); res.end('Not found')
  } catch (e) {
    console.error(e)
    if (!res.headersSent) res.writeHead(500)
    res.end()
  }
})

server.listen(PORT, '0.0.0.0', () => console.log(`Examstone site on port ${PORT}, serving ${ROOT}`))
