'use client'

import { useState } from 'react'

/* Hero sample for the translation page: a marked answer in either direction, switchable. */

type Part = string | { wrong: string; right: string }
type Sample = { src: string; srcLang: string; ans: Part[]; ansLang: string; score: string; crit: [string, string][] }

const SAMPLES: Record<'eh' | 'he', Sample> = {
  eh: {
    src: 'The accused was granted bail by the court, and the complainant was asked to appear as a witness.',
    srcLang: 'en',
    ans: ['न्यायालय द्वारा अभियुक्त को ', { wrong: 'बेल', right: 'जमानत' }, ' प्रदान की गई तथा परिवादी को ', { wrong: 'गवाह', right: 'साक्षी' }, ' के रूप में उपस्थित होने को कहा गया।'],
    ansLang: 'hi',
    score: '21/25',
    crit: [['Meaning', '10/10'], ['Grammar', '7/8'], ['Legal words', '4/7']],
  },
  he: {
    src: 'न्यायालय द्वारा अभियुक्त को जमानत प्रदान की गई तथा परिवादी को साक्षी के रूप में उपस्थित होने को कहा गया।',
    srcLang: 'hi',
    ans: ['The ', { wrong: 'court gave', right: 'Court granted' }, ' bail to the accused, and the ', { wrong: 'complainer', right: 'complainant' }, ' was asked to appear as a witness.'],
    ansLang: 'en',
    score: '20/25',
    crit: [['Meaning', '10/10'], ['Grammar', '6/8'], ['Legal words', '4/7']],
  },
}

const Arrow = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
)

export default function TranslationDemo() {
  const [mode, setMode] = useState<'eh' | 'he'>('eh')
  const s = SAMPLES[mode]

  return (
    <aside className="tr-card" aria-label="Example of a marked translation">
      <div className="tr-top">
        <div className="tr-seg" role="group" aria-label="Translation direction">
          <button type="button" aria-pressed={mode === 'eh'} onClick={() => setMode('eh')}>English <Arrow /> Hindi</button>
          <button type="button" aria-pressed={mode === 'he'} onClick={() => setMode('he')}>Hindi <Arrow /> English</button>
        </div>
      </div>
      <div key={mode} className="tr-body">
        <p className={`tr-src${s.srcLang === 'hi' ? ' hi' : ''}`} lang={s.srcLang}>{s.src}</p>
        <p className={`tr-yours${s.ansLang === 'hi' ? ' hi' : ''}`} lang={s.ansLang}>
          {s.ans.map((p, i) => typeof p === 'string'
            ? <span key={i}>{p}</span>
            : <span key={i} className="tr-err">{p.wrong}<em>{p.right}</em></span>)}
        </p>
        <span className="tr-note">Use the legal term</span>
        <ul className="es-crit tr-crit">
          {s.crit.map(([k, v]) => <li key={k}><span>{k}</span><b>{v}</b></li>)}
        </ul>
      </div>
      <span className="es-score">{s.score}</span>
    </aside>
  )
}
