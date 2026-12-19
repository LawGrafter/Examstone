import type { Metadata, Viewport } from 'next'
import { SHARE_IMAGE } from '@/lib/social'
import Script from 'next/script'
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
  openGraph: {
    type: 'website', siteName: SITE.name, locale: 'en_IN', url: `${SITE.url}/`,
    title: 'Court Exam Mock Tests and AI Answer Marking | Examstone',
    description: 'Mock tests and AI-marked essay, précis, letter and translation for Allahabad HC RO/ARO, Delhi HC PA/SPA, DSSSB SPA/PA/JJA and Punjab Court Clerk.',
    images: [SHARE_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Court Exam Mock Tests and AI Answer Marking | Examstone',
    description: 'Mock tests and AI-marked essay, précis, letter and translation for Allahabad HC RO/ARO, Delhi HC PA/SPA, DSSSB SPA/PA/JJA and Punjab Court Clerk.',
    images: [SHARE_IMAGE.url],
  },
  applicationName: SITE.name,
  formatDetection: { telephone: false },
  alternates: { canonical: '/' },
}

/** Google Tag Manager container. Google Analytics (GA4) and other tags are managed inside GTM. */
const GTM_ID = 'GTM-5NFQQBFG'

export const viewport: Viewport = { themeColor: '#14213D', width: 'device-width', initialScale: 1 }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <noscript>
          <iframe src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`} height="0" width="0" style={{ display: 'none', visibility: 'hidden' }} title="Google Tag Manager" />
        </noscript>
        {children}
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
      </body>
    </html>
  )
}
