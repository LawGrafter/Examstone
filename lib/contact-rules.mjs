/**
 * Contact form rules, shared by the browser (components/ContactForm.tsx) and the server
 * (server.mjs), so both always check the same way.
 */

/** Throwaway email domains that students should not use (the common ones). */
const DISPOSABLE = new Set([
  'mailinator.com', 'guerrillamail.com', 'guerrillamail.info', 'sharklasers.com', 'grr.la', '10minutemail.com',
  '10minutemail.net', 'tempmail.com', 'temp-mail.org', 'temp-mail.io', 'tempmail.net', 'tempmailo.com',
  'yopmail.com', 'yopmail.net', 'getnada.com', 'nada.email', 'trashmail.com', 'trashmail.de', 'dispostable.com',
  'maildrop.cc', 'mintemail.com', 'throwawaymail.com', 'fakeinbox.com', 'mohmal.com', 'emailondeck.com',
  'mailnesia.com', 'mailcatch.com', 'spamgourmet.com', 'tempinbox.com', 'burnermail.io', 'mail.tm',
  'moakt.com', 'tmail.ws', 'tmpmail.org', 'tmpmail.net', 'inboxkitten.com', 'mytemp.email', 'emailfake.com',
  'mailpoof.com', 'dropmail.me', 'luxusmail.org', 'harakirimail.com', 'mail7.io', 'spambox.us', 'trbvm.com',
])

/** Common typos of popular domains, mapped to the right one. */
const TYPOS = {
  'gmail.co': 'gmail.com', 'gmial.com': 'gmail.com', 'gmai.com': 'gmail.com', 'gamil.com': 'gmail.com',
  'gmail.con': 'gmail.com', 'gmail.cm': 'gmail.com', 'gmal.com': 'gmail.com', 'gnail.com': 'gmail.com',
  'yahoo.co': 'yahoo.com', 'yaho.com': 'yahoo.com', 'yahoo.con': 'yahoo.com', 'hotmal.com': 'hotmail.com',
  'hotmail.co': 'hotmail.com', 'outlok.com': 'outlook.com', 'outlook.co': 'outlook.com', 'rediffmail.co': 'rediffmail.com',
}

/**
 * Indian mobile number: 10 digits starting with 6, 7, 8 or 9.
 * Accepts spaces, dashes and a leading +91, 91 or 0. Returns the 10 digits, or null if not valid.
 */
export function normalizeMobile(input) {
  let d = String(input || '').replace(/[\s\-().]/g, '')
  if (d.startsWith('+')) d = d.slice(1)
  if (d.length === 12 && d.startsWith('91')) d = d.slice(2)
  else if (d.length === 11 && d.startsWith('0')) d = d.slice(1)
  return /^[6-9]\d{9}$/.test(d) && !/^(\d)\1{9}$/.test(d) ? d : null
}

/** Why an email address is not accepted, or null if it is fine. */
export function emailProblem(input) {
  const email = String(input || '').trim().toLowerCase()
  if (!email) return 'Please enter your email address.'
  if (email.length > 254 || !/^[a-z0-9._%+'-]+@[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$/.test(email) || email.includes('..')) {
    return 'Please enter a valid email address, like name@gmail.com.'
  }
  const domain = email.split('@')[1]
  if (TYPOS[domain]) return `Did you mean ${email.split('@')[0]}@${TYPOS[domain]}? Please check the spelling.`
  if (DISPOSABLE.has(domain)) return 'Please use your regular email address, not a temporary one.'
  return null
}

export const MOBILE_ERROR = 'Please enter a valid 10-digit Indian mobile number, like 98765 43210.'
