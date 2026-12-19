import type { Metadata } from 'next'
import { SITE } from '@/lib/site'

/** Shared preview image for WhatsApp, Facebook, LinkedIn, X and Telegram (1200 × 630). */
export const SHARE_IMAGE = {
  url: '/og.png',
  width: 1200,
  height: 630,
  alt: 'Examstone: mock tests and AI answer marking for court exams',
  type: 'image/png',
}

/**
 * Adds the full set of Open Graph and X (Twitter) tags to a page's metadata:
 * page address, title, description, site name, language and the share image.
 * Use: export const metadata = withSocial({ title, description, alternates }, '/about/')
 */
export function withSocial(meta: Metadata, path: string, type: 'website' | 'article' = 'website'): Metadata {
  const raw = meta.title
  const base = typeof raw === 'string' ? raw : raw && typeof raw === 'object' && 'absolute' in raw ? raw.absolute : SITE.name
  const title = base.includes(SITE.name) ? base : `${base} | ${SITE.name}`
  const description = (meta.description ?? undefined) as string | undefined
  return {
    ...meta,
    openGraph: { type, siteName: SITE.name, locale: 'en_IN', url: `${SITE.url}${path}`, title, description, images: [SHARE_IMAGE] },
    twitter: { card: 'summary_large_image', title, description, images: [SHARE_IMAGE.url] },
  }
}
