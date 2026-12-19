/**
 * Home page interactions: hero marking animation, mock test (normal and TCS layouts),
 * descriptive paper list, scroll-driven essay marking, précis, comprehension,
 * translation and letter demos. Plain DOM code that works on the server-rendered markup.
 * Returns a cleanup function so timers and listeners stop when the page unmounts.
 */
export function initHome() {
  const timers = [], listeners = [], observers = [];
  const setInterval = (f, ms) => { const id = window.setInterval(f, ms); timers.push(id); return id; };
  const setTimeout = (f, ms) => { const id = window.setTimeout(f, ms); timers.push(id); return id; };
  const addEventListener = (e, f, o) => { window.addEventListener(e, f, o); listeners.push([e, f, o]); };
  class IntersectionObserver extends window.IntersectionObserver { constructor(cb, o) { super(cb, o); observers.push(this); } }
  // Empty the containers this code fills, so running it twice (React dev mode) does not duplicate content
  ['ans', 'pal', 'tpal', 'cqs'].forEach((id) => { const e = document.getElementById(id); if (e) e.innerHTML = ''; });

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* question palette visibility */
  const qnav = document.querySelector('.qnav');
  function onScroll(){ if (qnav) qnav.classList.toggle('show', scrollY > innerHeight * .6); }
  addEventListener('scroll', onScroll, {passive:true}); onScroll();

  /* hero typing + marking */
  const segs = [
    {t:"The e-Courts project has changed how an ordinary litigant reaches the court. Case status, cause lists and orders are now online, and "},
    {t:"virtual hearings have cut travel for parties in remote districts", m:"good"},
    {t:". Filing has moved to e-filing centres in every district court. "},
    {t:"However, the digital divide remains a barrier", m:"bad"},
    {t:" for litigants without devices or internet access."},
    {t:"\n\nCourts should pair this with legal aid desks in every district, so that "},
    {t:"technology widens access instead of narrowing it", m:"good"},
    {t:"."}
  ];
  const ans = document.getElementById('ans');
  const spans = segs.map(s => { const e = document.createElement('span'); if (s.m) e.className = 'mk' + (s.m === 'bad' ? ' bad' : ''); ans.appendChild(e); return e; });
  const $ = id => document.getElementById(id);
  function finishMarks(){
    const steps = [
      () => spans[1].classList.add('on'),
      () => $('n1').classList.add('on'),
      () => spans[3].classList.add('on'),
      () => $('n2').classList.add('on'),
      () => spans[6].classList.add('on'),
      () => $('n3').classList.add('on'),
      () => $('score').classList.add('on'),
      () => $('sfoot').classList.add('on')
    ];
    steps.forEach((f,i) => setTimeout(f, reduce ? 0 : i * 300));
  }
  // The answer is already written when the page opens; only the checking is animated.
  segs.forEach((s, i) => { spans[i].textContent = s.t; });
  const tag = $('tagai');
  if (reduce) { finishMarks(); }
  else {
    const sheet = $('sheet');
    let scan = sheet.querySelector('.scan');
    if (!scan) { scan = document.createElement('span'); scan.className = 'scan'; scan.setAttribute('aria-hidden', 'true'); sheet.appendChild(scan); }
    tag.textContent = 'AI is checking this answer…';
    tag.classList.add('on', 'busy');
    setTimeout(() => scan.classList.add('on'), 250);
    setTimeout(() => { finishMarks(); }, 900);
    setTimeout(() => { tag.classList.remove('busy'); tag.textContent = 'Marked in 38 seconds'; }, 3600);
  }

  /* reveal lines */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } }), {threshold:.4});
  document.querySelectorAll('.reveal-line').forEach(el => io.observe(el));

  /* question palette nav */
  const links = [...qnav.querySelectorAll('a')];
  const secs = [...document.querySelectorAll('[data-q]')];
  const seen = new Set();
  const navIO = new IntersectionObserver(es => {
    es.forEach(e => {
      if (!e.isIntersecting) return;
      const i = secs.indexOf(e.target);
      links.forEach((l,j) => { l.classList.toggle('cur', j === i); if (seen.has(j)) l.classList.add('seen'); });
      seen.add(i);
    });
  }, {rootMargin:'-45% 0px -50% 0px'});
  secs.forEach(s => navIO.observe(s));

  /* mock test: one state, two layouts */
  const Q = [
    {sec:0, en:{q:"Under which Article of the Constitution is the Supreme Court a court of record?", o:["Article 129","Article 136","Article 141","Article 32"]}, hi:{q:"संविधान के किस अनुच्छेद के अंतर्गत सर्वोच्च न्यायालय अभिलेख न्यायालय है?", o:["अनुच्छेद 129","अनुच्छेद 136","अनुच्छेद 141","अनुच्छेद 32"]}, a:0},
    {sec:1, en:{q:"Choose the word closest in meaning to 'ad interim'.", o:["Permanent","For the time being","After the trial","Without notice"]}, hi:{q:"'ad interim' का निकटतम अर्थ चुनिए।", o:["स्थायी","फ़िलहाल के लिए","मुकदमे के बाद","बिना सूचना के"]}, a:1},
    {sec:2, en:{q:"Choose the correct English word for 'न्यायपालिका'.", o:["Legislature","Executive","Judiciary","Tribunal"]}, hi:{q:"'न्यायपालिका' के लिए सही अंग्रेज़ी शब्द चुनिए।", o:["Legislature","Executive","Judiciary","Tribunal"]}, a:2}
  ];
  const SECS = ['General Knowledge','English','Hindi'];
  const st = {qi:0, pick:[null,null,null], rev:[false,false,false], vis:new Set([0]), lang:'en', lay:'normal', done:false};
  const N = 20;
  const status = i => i > 2 ? 'nv' : (st.rev[i] && st.pick[i] !== null ? 'am' : st.rev[i] ? 'mk' : st.pick[i] !== null ? 'an' : st.vis.has(i) ? 'na' : 'nv');
  const pal = $('pal');
  for (let i = 0; i < N; i++){ const s = document.createElement('span'); s.textContent = i+1; pal.appendChild(s); }
  const tpal = $('tpal');
  for (let i = 0; i < N; i++){ const b = document.createElement('button'); b.setAttribute('aria-label','Question '+(i+1)); b.innerHTML = '<span class="tb nv">'+(i+1)+'</span>'; b.onclick = () => { if (i < 3) { st.qi = i; st.vis.add(i); render(); } }; tpal.appendChild(b); }
  function opts(box, d, tcs){
    box.innerHTML = '';
    d.o.forEach((t,i) => {
      const on = st.pick[st.qi] === i;
      let el;
      if (tcs){
        el = document.createElement('label'); el.className = 'tcs-opt' + (on ? ' sel' : '');
        el.innerHTML = '<input type="radio" name="tq"><b>'+String.fromCharCode(65+i)+'.</b><span></span>';
        el.querySelector('input').checked = on; el.lastChild.textContent = t;
        el.querySelector('input').onchange = () => { st.pick[st.qi] = i; render(); };
      } else {
        el = document.createElement('button'); el.className = 'opt' + (on ? ' sel' : '');
        el.setAttribute('role','radio'); el.setAttribute('aria-checked', on);
        el.innerHTML = '<span class="dot"></span><span></span>'; el.lastChild.textContent = t;
        el.onclick = () => { st.pick[st.qi] = i; render(); };
      }
      box.appendChild(el);
    });
  }
  function render(){
    const q = Q[st.qi];
    $('mock').classList.toggle('off', st.lay !== 'normal' || st.done);
    $('tcs').classList.toggle('on', st.lay === 'tcs' && !st.done);
    $('donewrap').classList.toggle('on', st.done);
    if (st.done) return;
    $('qno').textContent = 'Question ' + (st.qi+1) + ' of 3';
    $('qtext').textContent = q.en.q;
    opts($('opts'), q.en, false);
    [...pal.children].forEach((c,i) => { const s = status(i); c.className = (i === st.qi ? 'cur ' : '') + ({an:'ans',na:'no',mk:'rev',am:'rev'}[s] || ''); });
    const d = q[st.lang];
    $('tqn').textContent = 'Question No. ' + (st.qi+1);
    $('tqt').textContent = d.q; $('tqt').classList.toggle('hi', st.lang === 'hi');
    opts($('topts'), d, true);
    [...$('tcstabs').children].forEach((b,i) => { b.classList.toggle('act', i === q.sec); b.setAttribute('aria-selected', i === q.sec); });
    $('tsec').textContent = SECS[q.sec];
    [...tpal.children].forEach((b,i) => { b.classList.toggle('cur', i === st.qi); b.firstChild.className = 'tb ' + status(i); });
    const c = {an:0,na:0,nv:0,mk:0,am:0}; for (let i = 0; i < N; i++) c[status(i)]++;
    $('tleg').innerHTML = '<div><span class="tb an">'+c.an+'</span>Answered</div><div><span class="tb na">'+c.na+'</span>Not Answered</div><div><span class="tb nv">'+c.nv+'</span>Not Visited</div><div><span class="tb mk">'+c.mk+'</span>Marked for Review</div><div class="full"><span class="tb am">'+c.am+'</span>Answered &amp; Marked for Review (will be considered for evaluation)</div>';
  }
  function go(i){ st.qi = i; st.vis.add(i); render(); }
  function finish(){ const sc = st.pick.filter((p,i) => p === Q[i].a).length; $('doneh').textContent = 'You scored ' + sc + ' of 3.'; st.done = true; render(); }
  document.querySelectorAll('[data-act]').forEach(b => b.onclick = () => {
    const a = b.dataset.act;
    if (a === 'clear') { st.pick[st.qi] = null; render(); return; }
    if (a === 'back') { if (st.qi > 0) go(st.qi - 1); return; }
    if (a === 'mark') st.rev[st.qi] = true;
    if (a === 'next' && st.pick[st.qi] !== null) st.rev[st.qi] = false;
    if (st.qi < 2) go(st.qi + 1); else finish();
  });
  [...$('tcstabs').children].forEach((b,i) => b.onclick = () => go(i));
  $('tcslang').onchange = e => { st.lang = e.target.value; render(); };
  document.querySelectorAll('[data-lay]').forEach(b => b.onclick = () => { document.querySelectorAll('[data-lay]').forEach(o => o.setAttribute('aria-pressed', o === b)); st.lay = b.dataset.lay; render(); });
  $('again').onclick = () => { Object.assign(st, {qi:0, pick:[null,null,null], rev:[false,false,false], vis:new Set([0]), done:false}); render(); };
  render();

  let t = 2*3600, timerOn = false;
  const fmt = x => [Math.floor(x/3600), Math.floor(x%3600/60), x%60].map(n => String(n).padStart(2,'0')).join(':');
  new IntersectionObserver(es => { if (es[0].isIntersecting && !timerOn){ timerOn = true; setInterval(() => { t = Math.max(0, t-1); document.querySelectorAll('[data-timer]').forEach(e => e.textContent = fmt(t)); }, 1000); } }, {threshold:.2}).observe($('stage1'));

  /* descriptive paper accordion */
  document.querySelectorAll('.qrow').forEach(r => {
    const toggle = () => { document.querySelectorAll('.qrow').forEach(o => { const on = o === r; o.classList.toggle('open', on); o.setAttribute('aria-expanded', on); }); };
    r.addEventListener('click', toggle);
    r.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
  });

  /* scroll-driven marking */
  const mk = $('mktrack'), items = [...document.querySelectorAll('.crit-item')], fbs = [...$('fb').children], totEl = $('tot'), prog = $('prog');
  const marks = [8,6,6,6];
  function markProgress(){
    const sticky = innerWidth > 980;
    let p;
    if (sticky){ const r = mk.getBoundingClientRect(); p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight))); }
    else { const r = mk.getBoundingClientRect(); p = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight + r.height * .2))); }
    if (reduce) p = 1;
    let total = 0;
    items.forEach((it,i) => {
      const on = p > .12 + i * .18;
      it.classList.toggle('on', on);
      it.querySelector('i').style.width = on ? it.querySelector('i').dataset.w + '%' : '0';
      if (on) total += marks[i];
      if (fbs[i]) fbs[i].classList.toggle('on', on);
    });
    totEl.textContent = total;
    prog.style.width = (p * 100) + '%';
  }
  addEventListener('scroll', markProgress, {passive:true}); addEventListener('resize', markProgress); markProgress();

  /* translation */
  const T = {
    en:{src:'The <w k="1">petitioner</w> is <w k="2">directed</w> to file a fresh <w k="3">affidavit</w> within two weeks.', dst:'<w k="1">याचिकाकर्ता</w> को दो सप्ताह के भीतर नया <w k="3">शपथपत्र</w> दाखिल करने का <w k="2">निर्देश</w> दिया जाता है।', sl:'Source, English', dl:'Your translation, Hindi'},
    hi:{src:'<w k="1">याचिकाकर्ता</w> को दो सप्ताह के भीतर नया <w k="3">शपथपत्र</w> दाखिल करने का <w k="2">निर्देश</w> दिया जाता है।', dst:'The <w k="1">petitioner</w> is <w k="2">directed</w> to file a fresh <w k="3">affidavit</w> within two weeks.', sl:'Source, Hindi', dl:'Your translation, English'}
  };
  function setDir(d){
    const x = T[d], conv = h => h.replace(/<w k="(\d)">/g,'<span class="w" data-k="$1" tabindex="0">').replace(/<\/w>/g,'</span>');
    $('tsrc').innerHTML = '<span class="lab">'+x.sl+'</span>' + conv(x.src);
    $('tdst').innerHTML = '<span class="lab">'+x.dl+'</span>' + conv(x.dst);
    $('tsrc').classList.toggle('hi', d === 'hi'); $('tdst').classList.toggle('hi', d === 'en');
    document.querySelectorAll('.tcard .w').forEach(w => {
      const on = v => document.querySelectorAll('.tcard .w[data-k="'+w.dataset.k+'"]').forEach(o => o.classList.toggle('hl', v));
      w.addEventListener('mouseenter', () => on(true)); w.addEventListener('mouseleave', () => on(false));
      w.addEventListener('focus', () => on(true)); w.addEventListener('blur', () => on(false));
    });
  }
  document.querySelectorAll('[data-dir]').forEach(b => b.onclick = () => { document.querySelectorAll('[data-dir]').forEach(o => o.setAttribute('aria-pressed', o === b)); setDir(b.dataset.dir); });
  setDir('en');
  let demoK = 1;
  const demo = setInterval(() => { if (document.querySelector('.tcard .w:hover')) return; document.querySelectorAll('.tcard .w').forEach(o => o.classList.toggle('hl', o.dataset.k == demoK)); demoK = demoK % 3 + 1; }, 1600);


  /* précis */
  const words = el => el.textContent.trim().split(/\s+/).length;
  const pw = words($('ptext')), yw = words($('ytext')), lim = Math.round(pw / 3);
  $('pw').textContent = pw + ' words';
  $('ym').textContent = 'Your précis: ' + yw + ' words';
  $('lim').textContent = 'Limit: ' + lim + ' words';
  const meter = $('meter'), maxW = lim * 1.25;
  meter.querySelector('s').style.left = (lim / maxW * 100) + '%';
  const cpbtn = $('cpbtn'), prgrid = $('prgrid');
  const setCp = v => { prgrid.classList.toggle('show-cp', v); cpbtn.setAttribute('aria-pressed', v); cpbtn.textContent = v ? 'Hide copied lines' : 'Show copied lines'; };
  cpbtn.onclick = () => setCp(cpbtn.getAttribute('aria-pressed') !== 'true');
  new IntersectionObserver((es, o) => { if (es[0].isIntersecting){ meter.querySelector('i').style.width = (yw / maxW * 100) + '%'; setTimeout(() => setCp(true), reduce ? 0 : 1600); o.disconnect(); } }, {threshold:.35}).observe(prgrid);

  /* comprehension */
  const CQ = [
    {q:"For the Allahabad High Court, a decision of the Bombay High Court is:", o:["Binding","Only persuasive","Irrelevant","Binding if recent"], a:1, line:4},
    {q:"Which part of a judgment binds the lower courts?", o:["Obiter dicta","Ratio decidendi","The headnote","A dissent"], a:1, line:5},
    {q:"Which drawback of the doctrine does the passage mention?", o:["It increases litigation","It slows the correction of old errors","It weakens the Supreme Court","It removes certainty"], a:1, line:7}
  ];
  const cqs = $('cqs'), plines = [...$('psg').children];
  let right = 0, answered = 0;
  CQ.forEach((c,ci) => {
    const d = document.createElement('div'); d.className = 'cq';
    d.innerHTML = '<p></p><div class="o"></div><p class="why" aria-live="polite"></p>';
    d.firstChild.textContent = (ci+1) + '. ' + c.q;
    c.o.forEach((t,i) => {
      const b = document.createElement('button'); b.textContent = t;
      b.onclick = () => {
        if (d.dataset.done) return; d.dataset.done = 1; answered++;
        const ok = i === c.a; if (ok) right++;
        b.classList.add(ok ? 'right' : 'wrong');
        if (!ok) d.querySelectorAll('.o button')[c.a].classList.add('right');
        plines.forEach((l,j) => l.classList.toggle('ev', j === c.line - 1));
        d.querySelector('.why').textContent = (ok ? 'Correct. ' : 'The answer is "' + c.o[c.a] + '". ') + 'See line ' + c.line + ' of the passage.';
        $('cmtally').innerHTML = '<b>' + right + ' of ' + answered + '</b> correct so far. A full passage has 8 to 10 questions and is marked out of 40.';
      };
      d.querySelector('.o').appendChild(b);
    });
    cqs.appendChild(d);
  });
  const tally = document.createElement('p'); tally.className = 'cm-tally'; tally.id = 'cmtally'; tally.textContent = 'Pick an answer for each question.'; cqs.appendChild(tally);
  let ct = 900, cOn = false;
  new IntersectionObserver(es => { if (es[0].isIntersecting && !cOn){ cOn = true; setInterval(() => { ct = Math.max(0, ct-1); $('cmtimer').textContent = String(Math.floor(ct/60)).padStart(2,'0') + ':' + String(ct%60).padStart(2,'0'); }, 1000); } }, {threshold:.3}).observe($('comprehension'));

  /* letter */
  const parts = [...$('parts').children], ltr = $('ltr');
  new IntersectionObserver((es, o) => { if (es[0].isIntersecting){ parts.forEach((p,i) => setTimeout(() => p.classList.add('on'), reduce ? 0 : i * 180)); o.disconnect(); } }, {threshold:.25}).observe($('parts'));
  parts.forEach(p => {
    const hot = v => ltr.querySelectorAll('[data-p="'+p.dataset.p+'"]').forEach(e => e.classList.toggle('hot', v));
    p.addEventListener('mouseenter', () => hot(true)); p.addEventListener('mouseleave', () => hot(false));
    p.addEventListener('focus', () => hot(true)); p.addEventListener('blur', () => hot(false));
  });
  document.querySelectorAll('[data-mode]').forEach(b => b.onclick = () => {
    document.querySelectorAll('[data-mode]').forEach(o => o.setAttribute('aria-pressed', o === b));
    ltr.className = 'ltr mode-' + b.dataset.mode;
    parts.forEach(p => p.classList.toggle('miss', b.dataset.mode === 'marked' && ['2','5','7'].includes(p.dataset.p)));
  });


  return () => {
    timers.forEach((id) => { window.clearInterval(id); window.clearTimeout(id); });
    listeners.forEach(([e, f, o]) => window.removeEventListener(e, f, o));
    observers.forEach((o) => o.disconnect());
  };
}
