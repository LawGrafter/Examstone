/**
 * "Helpful for these exams": the one place on practice pages where exam names are listed,
 * for search engines and AI answers. Keep the page text itself exam-neutral; add new exams
 * to EXAMS_COVERED only.
 */
export const EXAMS_COVERED = [
  'Allahabad High Court RO/ARO',
  'Allahabad High Court Personal Secretary (PS)',
  'Delhi High Court PA/SPA',
  'Delhi High Court Junior Judicial Assistant (JJA)',
  'Delhi District Courts (DSSSB) SPA/PA/JJA',
  'Punjab Court Clerk (SSSC)',
  'Patna High Court Stenographer',
  'Supreme Court Personal Assistant',
  'Supreme Court Junior Court Assistant (JCA)',
  'SSC and other government exams',
  'Other High Court and District Court recruitments',
] as const

/** For JSON-LD: the exams a page is relevant to (WebPage.about). */
export const EXAMS_ABOUT = EXAMS_COVERED.map((name) => ({ '@type': 'Thing', name }))

export default function ExamsCovered({ practice }: { practice: string }) {
  return (
    <section className="xp-sec ec" aria-labelledby="ec-h">
      <div className="wrap ec-in">
        <div>
          <h2 className="sec-h" id="ec-h">Helpful for these exams</h2>
          <p className="xp-p">
            {practice} on Examstone is used by aspirants preparing for court and government recruitment exams, including:
          </p>
        </div>
        <ul className="ec-list">
          {EXAMS_COVERED.map((e) => <li key={e}>{e}</li>)}
        </ul>
      </div>
    </section>
  )
}
