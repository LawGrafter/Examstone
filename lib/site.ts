/**
 * One place for brand, contact and link settings used across the website.
 * When the app moves to app.examstone.com, change APP_URL only.
 */
export const SITE = {
  name: 'Examstone',
  url: 'https://examstone.com',
  appUrl: 'https://exam.rapidsteno.com',
  legalName: 'Atvicon Technologies',
  gstin: '09BZJPA3758E1ZD',
  email: 'support@examstone.com',
  phone: '+91 63940 58460',
  phoneRaw: '916394058460',
  tagline: 'Mock tests and AI-marked writing practice for court and government exams.',
} as const

export const appLink = (path: string) => `${SITE.appUrl}${path}`
export const whatsappLink = (text?: string) =>
  `https://wa.me/${SITE.phoneRaw}${text ? `?text=${encodeURIComponent(text)}` : ''}`
