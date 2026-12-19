import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import HomeEffects from '@/components/HomeEffects'
import SeoBox from '@/components/SeoBox'
import PassPrice from '@/components/PassPrice'
import { SITE, SOCIAL, appLink } from '@/lib/site'
import { EXAMS, AI_CREDITS_FROM, GATEWAY_FEE_PERCENT } from '@/lib/exams'
import { FAQS } from '@/lib/faqs'
import Reviews from '@/components/Reviews'

const SECTIONS: [id: string, label: string][] = [["hero", "Start"], ["exams", "Exams and pricing"], ["stage1", "Mock tests"], ["stage2", "Writing papers"], ["marking", "Essay"], ["precis", "Précis"], ["comprehension", "Comprehension"], ["translation", "Translation"], ["letter", "Letter writing"], ["guide", "Guide"], ["reviews", "Student reviews"], ["faq", "Questions"]]

export default function HomePage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Organization', '@id': `${SITE.url}/#org`, name: SITE.name, url: SITE.url, description: 'Examstone is an online practice platform for Indian court and government recruitment exams, with mock tests in the TCS iON interface and AI marking of essay, précis, letter, comprehension and Hindi–English translation answers.', logo: `${SITE.url}/icon-512.png`, image: `${SITE.url}/og.png`, email: SITE.email, telephone: `+${SITE.phoneRaw}`, legalName: SITE.legalName, sameAs: SOCIAL.map((x) => x.url), taxID: SITE.gstin, areaServed: 'IN', contactPoint: [{ '@type': 'ContactPoint', telephone: `+${SITE.phoneRaw}`, email: SITE.email, contactType: 'customer support', availableLanguage: ['English', 'Hindi'] }] },
      { '@type': 'WebSite', '@id': `${SITE.url}/#website`, name: SITE.name, url: SITE.url, inLanguage: 'en-IN', publisher: { '@id': `${SITE.url}/#org` } },
      { '@type': 'FAQPage', mainEntity: FAQS.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    ],
  }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <nav className="qnav" aria-label="Page sections">
        {SECTIONS.map(([id, label], i) => (
          <a key={id} href={`#${id}`}>{i + 1}<span>{label}</span></a>
        ))}
      </nav>
      <main>
        <section className="hero" id="hero" data-q>
          <div className="wrap">
            <div>
              <h1><span className="h1-kw">Court exam mock tests and AI answer marking</span><span className="h1-main">Prepare for every paper of your court exam.</span></h1>
              <p className="lede">Full-length mock tests in the TCS iON interface for the objective paper, and AI evaluation for the descriptive paper: essay, précis, letter, comprehension and Hindi–English translation, marked the way the official scheme would. In English and <span className="hi">हिन्दी</span>.</p>
              <div className="ctas">
                <a className="btn btn-sun" href={appLink('/signup')}>Register for free</a>
                <a className="btn btn-line" href="#exams">See exams and pricing</a>
              </div>
              <p className="fine">Free registration. No card needed.</p>
            </div>
            <div className="sheet" id="sheet" aria-label="Sample answer being marked">
              <p className="q">Q2. Discuss the role of e-Courts in improving access to justice. <span>(30 marks)</span></p>
              <svg className="score" id="score" viewBox="0 0 100 64" aria-hidden="true"><ellipse cx={50} cy={32} rx={46} ry={27} transform="rotate(-6 50 32)" /><text x={50} y={44} textAnchor="middle">26/30</text></svg>
              <div className="ans" id="ans" />
              <span className="note" id="n1" style={{top: 118}}>Good example, +2</span>
              <span className="note" id="n2" style={{top: 208}}>Add NJDG data here</span>
              <span className="note" id="n3" style={{top: 418}}>Strong close, +1</span>
              <div className="sheet-foot" id="sfoot"><span>Content <b>8/9</b></span><span>Structure <b>6/7</b></span><span>Language <b>6/7</b></span><span>Relevance <b>6/7</b></span></div>
              <span className="tag-ai" id="tagai">Marked in 38 seconds</span>
            </div>
          </div>
          <div className="hero-marquee" aria-label="Exams covered">
            <p>Exams covered</p>
            <div className="mq">
              <div className="mq-track">
                {[0, 1, 2, 3].map((k) => (
                  <ul key={k} aria-hidden={k > 0 ? true : undefined}>
                    {EXAMS.map((e) => (
                      <li key={e.slug}><Link href={`/exams/${e.slug}`} tabIndex={k > 0 ? -1 : undefined}>{e.label}{e.status === 'soon' ? ', coming soon' : ''}</Link></li>
                    ))}
                    <li className="soon">More courts coming soon</li>
                  </ul>
                ))}
              </div>
            </div>
          </div>
        </section>
        
        

        {/* What is Examstone: a plain definition for search engines and AI answers */}
        <section className="what" id="what-is-examstone" aria-labelledby="what-h">
          <div className="wrap what-grid">
            <div className="what-entry">
              <h2 id="what-h" className="sec-h">What is Examstone?</h2>
              <p className="what-word"><b>Ex·am·stone</b><i>noun</i><span>/ɪɡˈzæm.stəʊn/</span></p>
              <p className="what-def">
                <strong>Examstone is an online practice platform for Indian court and government recruitment exams.</strong> It gives you full-length mock tests in the TCS iON exam interface and AI marking of descriptive answers (essay, précis, letter, comprehension and Hindi–English translation) against each exam&apos;s official scheme, in English and Hindi.
              </p>
              <p className="what-use"><em>As in:</em> &ldquo;I practised my RO/ARO Mains essays on Examstone and got marks in a minute.&rdquo;</p>
            </div>
            <div className="what-side">
              <dl className="what-facts">
                <div><dt>For exams like</dt><dd>
                  {EXAMS.map((e, i) => (<span key={e.slug}><Link href={`/exams/${e.slug}/`}>{e.label}</Link>{i < EXAMS.length - 1 ? ', ' : ''}</span>))}
                </dd></div>
                <div><dt>Languages</dt><dd>English and <span className="hi">हिन्दी</span></dd></div>
                <div><dt>Price</dt><dd>Free to register; exam passes from ₹{EXAMS.find((e) => e.prices)?.prices?.[0]} for 1 month</dd></div>
                <div><dt>Run by</dt><dd>{SITE.legalName}, India</dd></div>
              </dl>
              <p className="what-not">Examstone is independent and is not connected to any High Court or recruitment board.</p>
            </div>
          </div>
        </section>

        <section className="pricing" id="exams" data-q>
          <div className="wrap">
            <h2 className="sec-h">Choose your exam.</h2>
            <p className="sec-sub">One pass covers the mock tests and writing practice for your exam. Open an exam to see its full pattern, what the pass includes and every plan.</p>
            <div className="passes">
              {EXAMS.map((e) => (
                <article className={`epass${e.status === 'soon' ? ' is-soon' : ''}`} key={e.slug}>
                  <header className="epass-top">
                    <span className="epass-label">{e.status === 'soon' ? 'Coming soon' : 'Examstone pass'}</span>
                    <span className="epass-code">{e.code}</span>
                  </header>
                  <div className="epass-body">
                    <p className="epass-court"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 21h18M5 21V10M19 21V10M9 21v-7M15 21v-7M2 10l10-7 10 7z" /></svg>{e.court}</p>
                    <h3>{e.title}</h3>
                    <p className="epass-inc">What you get</p>
                    <ul className="epass-tags">
                      {e.includes.map((t) => (
                        <li key={t} className={t === 'Mock tests' ? 'tag-mock' : undefined}>{t}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="epass-stub">
                    {e.prices ? (
                      <PassPrice prices={e.prices} href={`/exams/${e.slug}`} />
                    ) : (
                      <div className="stub-grid is-soon">
                        <div className="sg-price"><small>Pass launching</small><p className="eprice soon">Soon</p></div>
                        <Link className="btn btn-sun" href={`/exams/${e.slug}`}>View more details</Link>
                        <p className="stub-note">See the exam pattern and what the pass will include.</p>
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
            <p className="price-note">AI marking credits can be added to any pass, from ₹{AI_CREDITS_FROM.price} for {AI_CREDITS_FROM.credits} credits. Prices are in Indian rupees. A {GATEWAY_FEE_PERCENT}% payment gateway charge is added at checkout, and a GST invoice is issued by {SITE.legalName}.</p>
          </div>
        </section>

        <section className="stage1" id="stage1" data-q>
          <div className="wrap">
            <h2 className="sec-h">The mock looks exactly like exam day.</h2>
            <p className="sec-sub">Practise in our clean layout, or switch to the TCS iON layout used on exam day: same tabs, palette, legend and buttons. Try three questions in either.</p>
            <div className="switch lay" role="group" aria-label="Mock layout">
              <button aria-pressed="true" data-lay="normal">Normal layout</button>
              <button aria-pressed="false" data-lay="tcs">TCS exam layout</button>
            </div>
            <div className="mock" id="mock">
              <div className="mock-bar"><span>AHC RO/ARO Mock 14 &nbsp;|&nbsp; General Studies</span><span className="timer" data-timer aria-label="Time left">02:00:00</span></div>
              <div className="mock-q">
                <p className="qno" id="qno">Question 1 of 3</p>
                <p className="qtext" id="qtext" />
                <div className="opts" id="opts" role="radiogroup" />
                <div className="mock-act">
                  <button className="btn btn-ghost" data-act="mark">Mark for review</button>
                  <button className="btn btn-ghost" data-act="clear">Clear response</button>
                  <button className="btn btn-ok" data-act="next">Save &amp; next</button>
                </div>
              </div>
              <aside className="mock-side">
                <h3>Question palette</h3>
                <div className="pal" id="pal" />
                <div className="legend">
                  <span><i style={{background: 'var(--ok)'}} />Answered</span>
                  <span><i style={{background: 'var(--no)'}} />Not answered</span>
                  <span><i style={{background: 'var(--rev)'}} />Marked for review</span>
                  <span><i style={{background: 'var(--nv)'}} />Not visited</span>
                </div>
              </aside>
            </div>
            <div className="tcs" id="tcs">
              <div className="tcs-main">
                <div className="tcs-row"><span className="tcs-title">AHC RO/ARO Mock 14</span><span className="tcs-time">Time Left: <span data-timer>02:00:00</span></span></div>
                <div className="tcs-row tcs-tabs">
                  <div className="tabs" id="tcstabs" role="tablist"><button data-sec={0}>General Knowledge</button><button data-sec={1}>English</button><button data-sec={2}>Hindi</button></div>
                  <label>View in: <select id="tcslang"><option value="en">English</option><option value="hi">हिंदी</option></select></label>
                </div>
                <div className="tcs-row tcs-meta"><span>Question Type: <b>Multiple Choice</b></span><span>Marks for correct answer: <b className="g">1</b> &nbsp;|&nbsp; Negative Marks: <b className="r">0.25</b></span></div>
                <div className="tcs-body"><p className="qn" id="tqn">Question No. 1</p><p className="qt" id="tqt" /><div id="topts" role="radiogroup" /></div>
                <div className="tcs-bar">
                  <div><button className="tcs-btn" data-act="mark">Mark for Review &amp; Next</button><button className="tcs-btn" data-act="clear">Clear Response</button></div>
                  <div><button className="tcs-btn" data-act="back">Back</button><button className="tcs-btn pri" data-act="next">Save &amp; Next</button></div>
                </div>
              </div>
              <aside className="tcs-side">
                <div className="tcs-cand"><span className="ph"><svg width={30} height={30} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><circle cx={12} cy={8} r={4} /><path d="M4 21c0-4 4-6 8-6s8 2 8 6" /></svg></span><div><small>Candidate</small><strong>Your name</strong></div></div>
                <div className="tcs-leg" id="tleg" />
                <p className="tcs-sec" id="tsec">General Knowledge</p>
                <p className="tcs-pal-h">Choose a Question</p>
                <div className="tcs-pal" id="tpal" />
              </aside>
            </div>
            <div className="mock-done-wrap" id="donewrap">
              <div className="mock-done on">
                <h3 id="doneh">You scored 0 of 3.</h3>
                <p>A full mock has 200 questions, a section-wise score, your rank among everyone who took it, and an explanation for every answer.</p>
                <a className="btn btn-blue" href={appLink('/signup')}>Register free for full mocks</a>
                <button className="btn btn-ghost" id="again" style={{marginLeft: 8}}>Try again</button>
              </div>
            </div>
            <div className="facts"><span><b>1,000+</b> mock tests</span><span><b>Hindi and English</b> for every question</span><span><b>Pause</b> and resume any test</span></div>
            <SeoBox id="stage1" />
          </div>
        </section>
        
        
        <section className="stage2" id="stage2" data-q>
          <div className="wrap">
            <h2 className="sec-h">Then the paper most people skip practising.</h2>
            <p className="sec-sub">Descriptive answers decide the merit list, and they are the hardest to get feedback on. Pick a question to see what gets checked.</p>
            <div className="paper" id="paper">
              <div className="paper-head">
                <div><h3>Descriptive paper</h3><p>Answer in English or Hindi. Every answer is marked with feedback.</p></div>
                <div className="meta">Practice anytime<br />Marks as per the 2026 notifications</div>
              </div>
              <div className="paper-cols" aria-hidden="true"><span /><span /><span><i>RO/ARO</i><i>PA/SPA</i></span></div>
              <div className="qrow open" tabIndex={0} role="button" aria-expanded="true">
                <div className="n">1.</div>
                <div className="body"><h3>Essay writing <span className="hi">निबंध</span></h3>
                  <div className="detail"><div><p>Topics across law and governance, technology, environment, economy and social issues. Marked on four criteria, with a line-by-line note on what to fix.</p><ul><li>Conceptual accuracy</li><li>Relevance</li><li>Structure and flow</li><li>Language</li></ul><a className="see" href="#marking">See how an essay is marked</a></div></div></div>
                <div className="m"><span>30</span><span>40</span></div>
              </div>
              <div className="qrow" tabIndex={0} role="button" aria-expanded="false">
                <div className="n">2.</div>
                <div className="body"><h3>Précis writing <span className="hi">सारांश</span></h3>
                  <div className="detail"><div><p>Exam-length passages. We check that you kept the meaning, stayed within the word limit and did not copy lines from the passage.</p><ul><li>Word count</li><li>Meaning kept</li><li>Copied lines</li><li>Title</li></ul><a className="see" href="#precis">See how a précis is marked</a></div></div></div>
                <div className="m"><span>30</span><span className="na" aria-label="Not in this paper">–</span></div>
              </div>
              <div className="qrow" tabIndex={0} role="button" aria-expanded="false">
                <div className="n">3.</div>
                <div className="body"><h3>Comprehension <span className="hi">अपठित गद्यांश</span></h3>
                  <div className="detail"><div><p>Legal and general passages with a 15-minute timer, as in the exam.</p><ul><li>Accuracy</li><li>Inference</li><li>Time taken</li></ul><a className="see" href="#comprehension">Try a comprehension passage</a></div></div></div>
                <div className="m"><span>40</span><span>25</span></div>
              </div>
              <div className="qrow" tabIndex={0} role="button" aria-expanded="false">
                <div className="n">4.</div>
                <div className="body"><h3>Translation <span className="hi">अनुवाद</span></h3>
                  <div className="detail"><div><p>Court and legal passages, Hindi to English and English to Hindi, with separate scores for each direction.</p><ul><li>Legal terms</li><li>Meaning</li><li>Grammar</li><li>Natural phrasing</li></ul><a className="see" href="#translation">See translation feedback</a></div></div></div>
                <div className="m"><span>50</span><span>20</span></div>
              </div>
              <div className="qrow" tabIndex={0} role="button" aria-expanded="false">
                <div className="n">5.</div>
                <div className="body"><h3>Letter writing <span className="hi">पत्र लेखन</span></h3>
                  <div className="detail"><div><p>Official court letters in the correct format, for the Delhi High Court PA/SPA paper.</p><ul><li>Format</li><li>Tone</li><li>Content</li><li>Language</li></ul><a className="see" href="#letter">See a marked letter</a></div></div></div>
                <div className="m"><span className="na" aria-label="Not in this paper">–</span><span>15</span></div>
              </div>
            </div>
            <p className="paper-note">Typing test software is included with the RO/ARO pass.</p>
            <SeoBox id="stage2" />
          </div>
        </section>
        
        
        <section className="marking" id="marking" data-q>
          <div className="mk-track" id="mktrack"><div className="stick">
              <div className="wrap">
                <div>
                  <h2 className="sec-h">Essay: what happens after you press submit.</h2>
                  <p className="sec-sub">Your answer is read against the exam's own marking scheme, one criterion at a time. Keep scrolling to watch an essay get marked.</p>
                  <div className="crit" id="crit">
                    <div className="crit-item"><span>Conceptual accuracy and clarity</span><b>8 / 9</b><div className="bar"><i data-w={89} /></div></div>
                    <div className="crit-item"><span>Relevance to the topic</span><b>6 / 7</b><div className="bar"><i data-w={86} /></div></div>
                    <div className="crit-item"><span>Logical structure and flow</span><b>6 / 7</b><div className="bar"><i data-w={86} /></div></div>
                    <div className="crit-item"><span>Language and expression</span><b>6 / 7</b><div className="bar"><i data-w={86} /></div></div>
                  </div>
                </div>
                <div className="result">
                  <div className="result-top">
                    <div><h3>Essay: e-Courts and access to justice</h3><p>582 words &nbsp;|&nbsp; AHC RO/ARO pattern</p></div>
                    <div className="total"><span id="tot">0</span><small>/30</small></div>
                  </div>
                  <div className="fb" id="fb">
                    <div><svg width={18} height={18} viewBox="0 0 18 18" aria-hidden="true"><circle cx={9} cy={9} r={8} fill="#E3F4EA" /><path d="M5.5 9.2l2.3 2.2 4.7-4.8" stroke="#2E9E5B" strokeWidth="1.8" fill="none" /></svg><span>Clear introduction that defines e-Courts and states your position in two lines.</span></div>
                    <div><svg width={18} height={18} viewBox="0 0 18 18" aria-hidden="true"><circle cx={9} cy={9} r={8} fill="#E3F4EA" /><path d="M5.5 9.2l2.3 2.2 4.7-4.8" stroke="#2E9E5B" strokeWidth="1.8" fill="none" /></svg><span>Good use of virtual hearings as a concrete example.</span></div>
                    <div><svg width={18} height={18} viewBox="0 0 18 18" aria-hidden="true"><circle cx={9} cy={9} r={8} fill="#FEF3DC" /><path d="M9 5v5M9 12.6v.4" stroke="#B45309" strokeWidth="1.8" /></svg><span>Paragraph 3 says the digital divide "remains" but gives no evidence. Add a figure from the National Judicial Data Grid.</span></div>
                    <div><svg width={18} height={18} viewBox="0 0 18 18" aria-hidden="true"><circle cx={9} cy={9} r={8} fill="#FEF3DC" /><path d="M9 5v5M9 12.6v.4" stroke="#B45309" strokeWidth="1.8" /></svg><span>Conclusion repeats the introduction. End with one specific reform instead.</span></div>
                  </div>
                  <div className="prog"><i id="prog" /></div>
                </div>
              </div>
            </div></div>
          <div className="wrap mk-after"><SeoBox id="marking" /></div>
        </section>
        
        
        <section className="pr" id="precis" data-q>
          <div className="wrap">
            <h2 className="sec-h">Précis: say it in a third of the words.</h2>
            <p className="sec-sub">Your précis is checked for length, meaning and lines lifted straight from the passage. The most common mistake is copying, so we flag every copied line.</p>
            <div className="pr-grid" id="prgrid">
              <div className="card">
                <div className="card-h"><b>Passage</b><span id="pw" /></div>
                <p className="pr-text" id="ptext">Lok Adalats were set up to reduce the burden on regular courts and to give ordinary people a quicker and cheaper way to settle disputes. They hear matters such as motor accident claims, family disputes, bank recovery cases and minor offences that can be compounded. There is no court fee in a Lok Adalat, and any fee already paid in a regular court is refunded when the matter is settled. <span className="cp">Its award is final and binding on both parties</span>, and no appeal lies against it. Because a settlement depends on agreement, the process is less adversarial, and the relationship between the parties is often preserved. Critics point out, however, that pressure to settle quickly can push weaker parties into unfair compromises.</p>
              </div>
              <div className="card">
                <div className="card-h"><b>Your précis</b><button className="chip" id="cpbtn" aria-pressed="false">Show copied lines</button></div>
                <div className="pr-answer">
                  <p className="pr-title">Lok Adalats: justice by consent</p>
                  <p className="pr-text" id="ytext">Lok Adalats settle disputes such as accident claims and family matters quickly, without court fees. <span className="cp">Its award is final and binding on both parties</span>. Settlement by agreement preserves relationships, though haste may push weaker parties into unfair deals.</p>
                </div>
                <div className="meter" id="meter"><i /><s /></div>
                <div className="meter-l"><span id="ym" /><span id="lim" /></div>
                <ul className="notes">
                  <li><span className="ic ok">✓</span><span>Within the word limit, and the title sums up the passage.</span></li>
                  <li><span className="ic ok">✓</span><span>Keeps all four ideas: purpose, no fee, finality, and the criticism.</span></li>
                  <li><span className="ic w">!</span><span>One sentence is copied word for word from the passage. Rewrite it, for example: "Their decisions cannot be appealed."</span></li>
                </ul>
                <div className="sc"><span>Précis score</span><b>24<small style={{fontSize: 16, color: 'var(--ink-3)'}}>/30</small></b></div>
              </div>
            </div>
            <SeoBox id="precis" />
          </div>
        </section>
        
        
        <section className="cm" id="comprehension" data-q>
          <div className="wrap">
            <h2 className="sec-h">Comprehension: every answer points back to the passage.</h2>
            <p className="sec-sub">A 15-minute timer, as in the exam. Answer a question and the line that proves the answer lights up.</p>
            <div className="cm-grid">
              <div className="psg">
                <div className="card-h"><b>Passage: the doctrine of precedent</b><span className="cm-timer" id="cmtimer">15:00</span></div>
                <ol id="psg">
                  <li>The doctrine of precedent requires lower courts to follow the decisions of higher courts.</li>
                  <li>Under Article 141, the law declared by the Supreme Court is binding on all courts in India.</li>
                  <li>A High Court's decisions bind the subordinate courts within its own state.</li>
                  <li>A decision of one High Court is only persuasive for another High Court.</li>
                  <li>Only the ratio decidendi, the reasoning essential to the decision, is binding.</li>
                  <li>Remarks made in passing, called obiter dicta, may guide later judges but do not bind them.</li>
                  <li>The doctrine brings certainty to the law, though it can slow the correction of old errors.</li>
                </ol>
              </div>
              <div id="cqs" />
            </div>
            <SeoBox id="comprehension" />
          </div>
        </section>
        
        
        <section className="trans" id="translation" data-q>
          <div className="wrap">
            <div>
              <h2 className="sec-h">Legal translation, both ways.</h2>
              <p className="sec-sub">Court language has its own words. Your translation is checked term by term, so you learn the ones examiners look for. Hover a highlighted word to see its pair.</p>
              <div className="switch" role="group" aria-label="Translation direction">
                <button aria-pressed="true" data-dir="en">English to Hindi</button>
                <button aria-pressed="false" data-dir="hi">Hindi to English</button>
              </div>
            </div>
            <div className="tcard">
              <p className="tline" id="tsrc" />
              <p className="tline" id="tdst" />
              <div className="tfoot"><span>Legal terms <b>3 of 3 correct</b></span><span>Meaning <b>kept</b></span><span>Score <b>9 / 10</b></span></div>
            </div>
          </div>
          <div className="wrap tnote"><SeoBox id="translation" /></div>
        </section>
        
        
        <section className="lt" id="letter" data-q>
          <div className="wrap">
            <h2 className="sec-h">Letter writing: format first, then content.</h2>
            <p className="sec-sub">Official letters lose marks on format before anyone reads the content. We check every part, in order. Hover a part to find it in the letter.</p>
            <div className="lt-grid">
              <ol className="parts" id="parts">
                <li data-p={1} tabIndex={0}><b>Sender's address</b><small>Designation and office, not your home address</small></li>
                <li data-p={2} tabIndex={0} className="miss"><b>Date</b><small>Below the sender's address, written in full</small></li>
                <li data-p={3} tabIndex={0}><b>Receiver's address</b><small>Designation first, then office and place</small></li>
                <li data-p={4} tabIndex={0}><b>Subject</b><small>One line that says what the letter is about</small></li>
                <li data-p={5} tabIndex={0} className="miss"><b>Salutation</b><small>"Sir" or "Madam" in an official letter</small></li>
                <li data-p={6} tabIndex={0}><b>Body</b><small>The problem, its effect, and the request</small></li>
                <li data-p={7} tabIndex={0} className="miss"><b>Complimentary close</b><small>"Yours faithfully" goes with "Sir"</small></li>
                <li data-p={8} tabIndex={0}><b>Signature and designation</b><small>Name below the signature, then the post</small></li>
              </ol>
              <div>
                <div className="lt-switch" role="group" aria-label="Letter view">
                  <button aria-pressed="true" data-mode="marked">Your draft, marked</button>
                  <button aria-pressed="false" data-mode="model">Model letter</button>
                </div>
                <div className="ltr mode-marked" id="ltr">
                  <p data-p={1}>From<br />The Personal Assistant, Court No. 12<br />Delhi High Court, New Delhi</p>
                  <p data-p={2}><span className="pn">Date missing, −1</span><span className="a">19 December 2026</span></p>
                  <p data-p={3}>To<br />The Registrar General<br />Delhi High Court, New Delhi</p>
                  <p data-p={4}><b>Subject:</b> Repair of the stenography machine in Court No. 12</p>
                  <p data-p={5}><span className="pn">Use "Sir" in an official letter</span><span className="d">Dear Registrar,</span><span className="a">Sir,</span></p>
                  <p data-p={6}>The stenography machine in Court No. 12 has not printed since 15 December 2026. Daily orders are now typed on a spare computer, which delays their upload. You are requested to arrange its repair or replacement at the earliest.</p>
                  <p data-p={7}><span className="pn">"Yours faithfully" goes with "Sir"</span><span className="d">Yours sincerely,</span><span className="a">Yours faithfully,</span></p>
                  <p data-p={8}>(Signature)<br />Name<br />Personal Assistant, Court No. 12</p>
                  <span className="ltr-score">12/15</span>
                </div>
              </div>
            </div>
            <SeoBox id="letter" />
          </div>
        </section>
        
        
        
        
        <section className="guide" id="guide" data-q>
          <div className="wrap">
            <h2 className="sec-h">Preparing for court exams online, explained.</h2>
            <div className="guide-grid">
              <div><h3>What is a descriptive paper?</h3><p>Many court and government recruitment exams add a written paper after the objective stage. It usually has an essay, a précis, a comprehension passage, a translation and, for some posts, an official letter. These answers carry heavy marks and often decide the final merit list, and in most exams they are now typed on a computer.</p></div>
              <div><h3>How AI answer evaluation works</h3><p>When you submit an answer, Examstone reads it against the marking scheme of your exam, criterion by criterion, and explains every mark it gives or cuts. It is a strict practice examiner that shows you what to fix next. It does not replace the official result.</p></div>
              <div><h3>Mock tests in the TCS iON pattern</h3><p>Court recruitment exams are conducted on the TCS iON interface. Our TCS layout copies its section tabs, question palette, five answer statuses and buttons, so you can practise answering, reviewing and moving between sections exactly as you will on exam day.</p></div>
              <div><h3>Practise in Hindi or English</h3><p>Every mock test question is available in both languages, and you can write essays, précis, letters and comprehension answers in the language you will use in the exam. Translation is practised in both directions.</p></div>
              <div><h3>Who Examstone is for</h3><p>Aspirants for Review Officer, Assistant Review Officer, Personal Assistant, Senior Personal Assistant, stenographer and court clerk posts, and anyone preparing for an exam with a descriptive paper. Pause and resume make it work for students with jobs.</p></div>
              <div><h3>Track your progress</h3><p>Your dashboard shows scores by section, accuracy over time, daily streaks, your wrong answers by topic and your rank among other students, so you always know which paper needs the most work.</p></div>
            </div>
          </div>
        </section>
        
        
        <Reviews />


        <section className="faq" id="faq" data-q>
          <div className="wrap">
            <div>
              <h2 className="sec-h">Questions students ask us.</h2>
              <p className="sec-sub">Anything else, message us on WhatsApp at +91 63940 58460.</p>
            </div>
            <div className="qa">
              {FAQS.map(([q, a], i) => (<details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>))}
            </div>
          </div>
        </section>
        
        
        <section className="final">
          <div className="wrap">
            <div>
              <h2>Write your first answer today. See your marks in about a minute.</h2>
              <p>Registration is free. Pick a pass when you are ready.</p>
            </div>
            <a className="btn btn-sun" href={appLink('/signup')}>Register for free</a>
          </div>
        </section>
        
      </main>
      <Footer />
      <HomeEffects />
    </>
  )
}

