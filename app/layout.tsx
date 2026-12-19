import type { Metadata, Viewport } from 'next'
import { SITE } from '@/lib/site'
// Fonts are self-hosted (no request to Google), which loads faster on mobile data.
import '@fontsource/sora/latin-400.css'
import '@fontsource/sora/latin-500.css'
import '@fontsource/sora/latin-600.css'
import '@fontsource/sora/latin-700.css'
import '@fontsource/inter/latin-400.css'
import '@fontsource/inter/latin-500.css'
import '@fontsource/inter/latin-600.css'
import '@fontsource/noto-sans-devanagari/devanagari-400.css'
import '@fontsource/noto-sans-devanagari/devanagari-600.css'
import '@fontsource/caveat/latin-700.css'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: 'Court Exam Mock Tests and AI Answer Marking | Examstone',
    template: '%s | Examstone',
  },
  description:
    'Mock tests and AI-marked essay, précis, letter and translation for Allahabad HC RO/ARO, Delhi HC PA/SPA, DSSSB SPA/PA/JJA and Punjab Court Clerk.',
  openGraph: { type: 'website', siteName: SITE.name, locale: 'en_IN' },
  twitter: { card: 'summary_large_image' },
  applicationName: SITE.name,
  formatDetection: { telephone: false },
  alternates: { canonical: '/' },
}

export const viewport: Viewport = { themeColor: '#14213D', width: 'device-width', initialScale: 1 }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
