import type { MetadataRoute } from 'next'
import { SITE } from '@/lib/site'
import { UPDATED } from '@/lib/updated'
import { getPosts } from '@/lib/blog'

export const dynamic = 'force-static'

/** Add each new page here as it is built (exam pages, policies, about, contact). */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE.url}/`, lastModified: UPDATED['/'], changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE.url}/exams/allahabad-high-court-ro-aro/`, lastModified: UPDATED['/exams/allahabad-high-court-ro-aro/'], changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE.url}/exams/delhi-high-court-pa-spa/`, lastModified: UPDATED['/exams/delhi-high-court-pa-spa/'], changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE.url}/exams/punjab-court-clerk/`, lastModified: UPDATED['/exams/punjab-court-clerk/'], changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITE.url}/exams/dsssb-delhi-district-courts/`, lastModified: UPDATED['/exams/dsssb-delhi-district-courts/'], changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITE.url}/practice/`, lastModified: UPDATED['/practice/'], changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE.url}/practice/mock-tests/`, lastModified: UPDATED['/practice/mock-tests/'], changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE.url}/practice/essay-writing/`, lastModified: UPDATED['/practice/essay-writing/'], changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE.url}/practice/letter-writing/`, lastModified: UPDATED['/practice/letter-writing/'], changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE.url}/practice/precis-writing/`, lastModified: UPDATED['/practice/precis-writing/'], changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE.url}/practice/comprehension/`, lastModified: UPDATED['/practice/comprehension/'], changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE.url}/practice/hindi-english-translation/`, lastModified: UPDATED['/practice/hindi-english-translation/'], changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE.url}/about/`, lastModified: UPDATED['/about/'], changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE.url}/blog/`, lastModified: UPDATED['/blog/'], changeFrequency: 'weekly', priority: 0.6 },
    { url: `${SITE.url}/contact/`, lastModified: UPDATED['/contact/'], changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE.url}/terms/`, lastModified: UPDATED['/terms/'], changeFrequency: 'monthly', priority: 0.3 },
    { url: `${SITE.url}/privacy-policy/`, lastModified: UPDATED['/privacy-policy/'], changeFrequency: 'monthly', priority: 0.3 },
    { url: `${SITE.url}/refund-policy/`, lastModified: UPDATED['/refund-policy/'], changeFrequency: 'monthly', priority: 0.3 },
    { url: `${SITE.url}/shipping-policy/`, lastModified: UPDATED['/shipping-policy/'], changeFrequency: 'monthly', priority: 0.3 },
    // Blog posts are added automatically from content/blog/*.md
    ...getPosts().map((p) => ({ url: `${SITE.url}/blog/${p.slug}/`, lastModified: p.updated, changeFrequency: 'monthly' as const, priority: 0.7 })),
  ]
}
