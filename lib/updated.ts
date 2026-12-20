import { SITE } from '@/lib/site'

/**
 * When each page's content was last changed or checked against the official notice (YYYY-MM-DD).
 * Update the date whenever you edit a page; it feeds the sitemap's <lastmod>, the exam pages'
 * structured data (dateModified) and the "Updated" line shown on exam pages.
 */
export const UPDATED: Record<string, string> = {
  '/': '2026-12-19',
  '/exams/allahabad-high-court-ro-aro/': '2026-12-19',
  '/exams/delhi-high-court-pa-spa/': '2026-12-19',
  '/exams/punjab-court-clerk/': '2026-12-19',
  '/exams/dsssb-delhi-district-courts/': '2026-12-19',
  '/practice/': '2026-12-20',
  '/practice/mock-tests/': '2026-12-20',
  '/practice/essay-writing/': '2026-12-20',
  '/practice/letter-writing/': '2026-12-20',
  '/practice/precis-writing/': '2026-12-20',
  '/practice/comprehension/': '2026-12-20',
  '/practice/hindi-english-translation/': '2026-12-20',
  '/about/': '2026-12-19',
  '/blog/': '2026-12-19',
  '/contact/': '2026-12-19',
  '/terms/': '2026-12-19',
  '/privacy-policy/': '2026-12-19',
  '/refund-policy/': '2026-12-19',
  '/shipping-policy/': '2026-12-19',
}

/** Who writes and checks the exam pages, shown on the page and in structured data. */
export const REVIEWER = 'Examstone exam team'

/** "19 Dec 2026" from "2026-12-19" */
export function shortDate(iso: string) {
  const [y, m, d] = iso.split('-').map(Number)
  return `${d} ${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][m - 1]} ${y}`
}

/** WebPage node for an exam page's JSON-LD: author, reviewer, publisher and dateModified. */
export function examWebPageLd(path: string, name: string, description: string, about: string) {
  const url = `${SITE.url}${path}`
  const team = { '@type': 'Organization', name: REVIEWER, url: `${SITE.url}/about/`, parentOrganization: { '@id': `${SITE.url}/#org` } }
  return {
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: 'en-IN',
    dateModified: UPDATED[path],
    lastReviewed: UPDATED[path],
    author: team,
    reviewedBy: team,
    publisher: { '@type': 'Organization', '@id': `${SITE.url}/#org`, name: SITE.name, url: SITE.url },
    about: { '@type': 'Thing', name: about },
    isPartOf: { '@type': 'WebSite', '@id': `${SITE.url}/#website`, url: SITE.url, name: SITE.name },
    breadcrumb: { '@id': `${url}#breadcrumb` },
  }
}
