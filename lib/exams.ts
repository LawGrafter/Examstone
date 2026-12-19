/**
 * Exams shown on the website. Prices match lib/exam-plan-catalog.ts in the app.
 * Exam pattern figures come from the app's lib/exam-config-2026.ts (AHC, DHC) and from
 * the SSSC Punjab notice 37C/SSSC/PB/2026; check each against the official notification
 * before its exam page goes live.
 */
export type ExamCard = {
  slug: string
  court: string
  title: string
  shortName: string
  /** Short name used in the exam strip and footer */
  label: string
  /** Short pass code printed on the card */
  code: string
  /** live = pass on sale; soon = page only, pass not on sale yet */
  status: 'live' | 'soon'
  /** What Examstone provides for this exam, shown as tags on the card */
  includes: string[]
  /** 1, 2 and 3 month offer prices; null while the pass is not on sale */
  prices: [number, number, number] | null
}

export const EXAMS: ExamCard[] = [
  {
    slug: 'allahabad-high-court-ro-aro',
    court: 'Allahabad High Court',
    title: 'Review Officer / Assistant Review Officer',
    shortName: 'RO/ARO',
    label: 'Allahabad High Court RO/ARO',
    code: 'AHC-ROARO-26',
    status: 'live',
    includes: ['Mock tests', 'Essay', 'Précis', 'Comprehension', 'Translation'],
    prices: [299, 499, 699],
  },
  {
    slug: 'delhi-high-court-pa-spa',
    court: 'Delhi High Court',
    title: 'Personal Assistant / Senior Personal Assistant',
    shortName: 'PA/SPA',
    label: 'Delhi High Court PA/SPA',
    code: 'DHC-PASPA-26',
    status: 'live',
    includes: ['Essay', 'Letter', 'Grammar and comprehension', 'Translation'],
    prices: [299, 499, 699],
  },
  {
    slug: 'punjab-court-clerk',
    court: 'Punjab & Haryana High Court (SSSC)',
    title: 'Clerk, District Courts of Punjab',
    shortName: 'Clerk',
    label: 'Punjab Court Clerk',
    code: 'SSSC-PB-CLK-26',
    status: 'soon',
    includes: ['Mock tests', 'Essay', 'Letter', 'Précis', 'Translation'],
    prices: null,
  },
  {
    slug: 'dsssb-delhi-district-courts',
    court: 'Delhi District Courts (DSSSB)',
    title: 'Senior PA, PA and Junior Judicial Assistant',
    shortName: 'SPA/PA/JJA',
    label: 'Delhi District Courts SPA/PA/JJA',
    code: 'DSSSB-DC-04-26',
    status: 'soon',
    includes: ['Mock tests', 'Essay', 'Grammar', 'Translation'],
    prices: null,
  },
]

/** Original prices shown struck through next to the offer prices (1, 2, 3 months) */
export const MRP: [number, number, number] = [599, 999, 1399]
/** Extra discount from a coupon in the app, by number of months (shown as a note, no code) */
export const COUPON_OFF: Record<number, number> = { 2: 50, 3: 100 }

export const LIVE_EXAMS = EXAMS.filter((e) => e.status === 'live')
export const AI_CREDITS_FROM = { price: 99, credits: 50 }
export const GATEWAY_FEE_PERCENT = 2
