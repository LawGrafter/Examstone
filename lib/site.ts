/**
 * One place for brand, contact and link settings used across the website.
 * appUrl is the practice app (app.examstone.com). Every Log in / Register link uses it.
 */
export const SITE = {
  name: 'Examstone',
  url: 'https://examstone.com',
  appUrl: 'https://app.examstone.com',
  legalName: 'Atvicon Technologies',
  gstin: '09BZJPA3758E1ZD',
  email: 'info@rapidsteno.com',
  phone: '+91 63940 58460',
  phoneRaw: '916394058460',
  tagline: 'Mock tests and AI-marked writing practice for court and government exams.',
} as const

/** Official social profiles. Shown in the footer and listed for Google as sameAs. Add new ones here. */
export const SOCIAL = [
  { name: 'Instagram', handle: '@examstone', url: 'https://www.instagram.com/examstone/' },
  { name: 'Facebook', handle: 'Examstone', url: 'https://www.facebook.com/profile.php?id=61597535770735' },
  { name: 'YouTube', handle: '@examstone', url: 'https://www.youtube.com/@examstone' },
] as const

/** 24px stroke icons for the social links. */
export const SOCIAL_ICONS: Record<string, string> = {
  Instagram: 'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zm5 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm5.5-1.5h.01',
  YouTube: 'M21.6 7.2a2.6 2.6 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4a2.6 2.6 0 0 0-1.8 1.8C2 8.8 2 12 2 12s0 3.2.4 4.8a2.6 2.6 0 0 0 1.8 1.8c1.6.4 7.8.4 7.8.4s6.2 0 7.8-.4a2.6 2.6 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3z',
  Facebook: 'M15 3h-2.5A4.5 4.5 0 0 0 8 7.5V10H5.5v3.5H8V21h3.5v-7.5H14l.5-3.5h-3V7.8c0-.9.5-1.3 1.3-1.3H15z',
}

export const appLink = (path: string) => `${SITE.appUrl}${path}`
export const whatsappLink = (text?: string) =>
  `https://wa.me/${SITE.phoneRaw}${text ? `?text=${encodeURIComponent(text)}` : ''}`
