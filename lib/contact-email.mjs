/**
 * Email sent to the admin inbox for each contact form message.
 * Table-based layout with inline styles, so it renders the same in Gmail, Outlook and phone mail apps.
 */

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])

const C = {
  navy: '#14213D', navy2: '#1E2E55', saffron: '#F59E0B', ink: '#14213D', ink2: '#3D4A6B', ink3: '#6B7899',
  rule: '#E3E8F3', mist: '#F4F6FB', page: '#EEF1F7', green: '#1F9D55',
}
const FONT = "'Segoe UI',Roboto,Helvetica,Arial,sans-serif"

/** Small pill showing the topic, coloured by kind. */
function topicPill(topic) {
  const t = String(topic || 'General enquiry')
  const tone = /payment|refund/i.test(t) ? ['#FEF3DC', '#8A4B00'] : /login|account/i.test(t) ? ['#E7EDFD', '#1E3FAE'] : ['#E3F4EA', '#14663A']
  return `<span style="display:inline-block;padding:5px 12px;border-radius:999px;background:${tone[0]};color:${tone[1]};font:600 12px/1.4 ${FONT};letter-spacing:.2px">${esc(t)}</span>`
}

function row(label, valueHtml, last = false) {
  return `<tr>
    <td style="padding:13px 0;${last ? '' : `border-bottom:1px solid ${C.rule};`}width:110px;vertical-align:top;font:500 13px/1.5 ${FONT};color:${C.ink3}">${label}</td>
    <td style="padding:13px 0;${last ? '' : `border-bottom:1px solid ${C.rule};`}vertical-align:top;font:600 15px/1.5 ${FONT};color:${C.ink}">${valueHtml}</td>
  </tr>`
}

function button(href, label, bg, fg) {
  return `<td style="padding:0 6px 10px 0">
    <a href="${esc(href)}" target="_blank" style="display:inline-block;padding:12px 20px;border-radius:10px;background:${bg};color:${fg};font:700 14px/1 ${FONT};text-decoration:none;white-space:nowrap">${label}</a>
  </td>`
}

/**
 * @param {{name:string,email:string,phone:string,topic:string,message:string}} msg
 * @param {string} when  e.g. "19 Dec 2026, 12:34 pm"
 * @returns {{subject:string, html:string, text:string}}
 */
export function buildContactEmail(msg, when) {
  const digits = String(msg.phone || '').replace(/\D/g, '').slice(-10)
  const wa = digits ? `https://wa.me/91${digits}?text=${encodeURIComponent(`Hi ${msg.name}, this is Examstone replying to your message.`)}` : ''
  const replyHref = `mailto:${msg.email}?subject=${encodeURIComponent(`Re: your message to Examstone${msg.topic ? ` (${msg.topic})` : ''}`)}`
  const subject = `[Examstone] New enquiry: ${msg.topic || 'General'} · ${msg.name}`
  const preheader = `${msg.name} wrote: ${String(msg.message).slice(0, 90)}`

  const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>${esc(subject)}</title></head>
<body style="margin:0;padding:0;background:${C.page};-webkit-text-size-adjust:100%">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent">${esc(preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.page}">
  <tr><td align="center" style="padding:28px 12px">
    <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid ${C.rule}">

      <!-- Header -->
      <tr><td style="background:${C.navy};padding:22px 28px">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
          <td style="font:700 22px/1 ${FONT};color:#ffffff;letter-spacing:-.4px">examstone<span style="color:${C.saffron}">.</span></td>
          <td align="right" style="font:600 12px/1.4 ${FONT};color:#AFBBDA;letter-spacing:.6px;text-transform:uppercase">Website enquiry</td>
        </tr></table>
      </td></tr>
      <tr><td style="height:4px;background:${C.saffron};line-height:4px;font-size:0">&nbsp;</td></tr>

      <!-- Intro -->
      <tr><td style="padding:28px 28px 6px">
        <p style="margin:0 0 10px">${topicPill(msg.topic)}</p>
        <h1 style="margin:0;font:700 22px/1.3 ${FONT};color:${C.ink};letter-spacing:-.3px">New message from ${esc(msg.name)}</h1>
        <p style="margin:6px 0 0;font:400 14px/1.5 ${FONT};color:${C.ink3}">Received ${esc(when)} IST via the contact form on examstone.com</p>
      </td></tr>

      <!-- Details -->
      <tr><td style="padding:14px 28px 4px">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
          ${row('Name', esc(msg.name))}
          ${row('Email', `<a href="mailto:${esc(msg.email)}" style="color:#2F5BEA;text-decoration:none">${esc(msg.email)}</a>`)}
          ${row('Mobile', digits ? `<a href="tel:+91${digits}" style="color:${C.ink};text-decoration:none">${esc(msg.phone)}</a>` : '–')}
          ${row('Topic', esc(msg.topic || '–'), true)}
        </table>
      </td></tr>

      <!-- Message -->
      <tr><td style="padding:14px 28px 6px">
        <p style="margin:0 0 8px;font:600 12px/1.4 ${FONT};color:${C.ink3};letter-spacing:.6px;text-transform:uppercase">Message</p>
        <div style="background:${C.mist};border-left:4px solid ${C.saffron};border-radius:0 10px 10px 0;padding:16px 18px;font:400 15px/1.65 ${FONT};color:${C.ink2};white-space:pre-wrap;word-break:break-word">${esc(msg.message)}</div>
      </td></tr>

      <!-- Actions -->
      <tr><td style="padding:18px 28px 18px">
        <table role="presentation" cellpadding="0" cellspacing="0"><tr>
          ${button(replyHref, 'Reply by email', C.navy, '#ffffff')}
          ${wa ? button(wa, 'Reply on WhatsApp', C.green, '#ffffff') : ''}
        </tr></table>
        <p style="margin:4px 0 0;font:400 13px/1.5 ${FONT};color:${C.ink3}">Tip: pressing Reply in your mail app also goes straight to ${esc(msg.email)}.</p>
      </td></tr>

      <!-- Footer -->
      <tr><td style="background:${C.mist};border-top:1px solid ${C.rule};padding:16px 28px">
        <p style="margin:0;font:400 12px/1.6 ${FONT};color:${C.ink3}">Sent automatically by <a href="https://examstone.com" style="color:${C.ink3}">examstone.com</a> · Atvicon Technologies<br>Promised reply time on the website: within one working day.</p>
      </td></tr>

    </table>
  </td></tr>
</table>
</body></html>`

  const text = [
    `New message from ${msg.name} (examstone.com contact form)`,
    `Received: ${when} IST`,
    '',
    `Name:   ${msg.name}`,
    `Email:  ${msg.email}`,
    `Mobile: ${msg.phone || '-'}`,
    `Topic:  ${msg.topic || '-'}`,
    '',
    'Message:',
    msg.message,
    '',
    `Reply by email: ${msg.email}`,
    wa ? `Reply on WhatsApp: ${wa}` : '',
  ].filter((l) => l !== null).join('\n')

  return { subject, html, text }
}
