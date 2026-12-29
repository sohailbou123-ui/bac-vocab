/* Jib El BAC — قسم اللغة العربية: أسئلة تطبيقية فقط (صور بيانية، محسّنات، أساليب، مقاطع، أدب) */
(function(){
const D = window.AR_DATA || { quizzes: [] };
const SECS = [
  { id:'img', ic:'🎨', t:'الصور البيانية', sub:'كلّها مخلوطة: ما نوع الصورة؟', c:'#e07a1f' },
  { id:'bad', ic:'✨', t:'المحسّنات البديعية', sub:'جناس · سجع · طباق · مقابلة · اقتباس', c:'#1f9d8b' },
  { id:'txt', ic:'📜', t:'أسئلة المقاطع', sub:'اقرأ المقطع ثم أجب عن أسئلته', c:'#8e5bd6' },
  { id:'sty', ic:'📣', t:'الأساليب', sub:'خبري وإنشائي وأغراضهما البلاغية', c:'#d6456b' },
  { id:'lit', ic:'🖋️', t:'الأدب والأنماط', sub:'النزعة · العاطفة · النمط · الاتّساق', c:'#3b7dd8' }
];
const ALL = D.quizzes, BY = {}; ALL.forEach(L => BY[L.id] = L);
const secQuizzes = sec => ALL.filter(L => L.sec === sec);

/* ---------- بنك الأسئلة ---------- */
const QS = [];
/* الأنواع الستّة تظهر كلّها دائمًا وبنفس الترتيب، فلا يُعرف الجواب بالاستثناء */
const TYPES = ['تشبيه', 'استعارة مكنية', 'استعارة تصريحية', 'كناية', 'مجاز مرسل', 'مجاز عقلي'];
/* p = المقطع · c = الجواب الصحيح · w = الخيارات الخاطئة · e = التوضيح · k = النوع الدقيق للصورة */
ALL.forEach(L => L.q.forEach((r, i) => QS.push(L.mix
  ? { id: L.id + '-' + (i + 1), l: L.id, sec: L.sec, t: L.t, p: r[0], q: r[1].endsWith('كلّه') || r[1].endsWith('كلّها') ? 'ما نوع الصورة البيانية في ' + r[1] + '؟' : 'ما نوع الصورة في «' + r[1] + '»؟', c: TYPES[r[2]], k: r[3], e: r[4] }
  : { id: r[4] || L.id + '-' + (i + 1), l: L.id, sec: L.sec, t: L.t, p: r[0] || L.p || '', q: r[1], c: r[2][0], w: r[2].slice(1), e: r[3] })));

const hx = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
const shuf = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pctOf = (a, b) => b ? Math.round(a / b * 100) : 0;
const toast = (t, ty) => { try { showFloatingFeedback(t, ty || 'bad'); } catch (e) {} };

/* ---------- التخزين: meta.ar = { lv:{}, wrong:[], best:{} } ---------- */
function ARM(){
  if (!meta.ar || typeof meta.ar !== 'object') meta.ar = {};
  const h = meta.ar;
  if (!h.lv || typeof h.lv !== 'object') h.lv = {};
  if (!Array.isArray(h.wrong)) h.wrong = [];
  if (!h.best || typeof h.best !== 'object') h.best = {};
  return h;
}
const qlv = id => ARM().lv[id] || 0;
function markQ(q, ok){
  const h = ARM();
  h.lv[q.id] = ok ? Math.min(3, qlv(q.id) + 1) : 0;
  const w = h.wrong.indexOf(q.id);
  if (ok && w > -1 && h.lv[q.id] >= 2) h.wrong.splice(w, 1);
  if (!ok && w === -1) h.wrong.push(q.id);
  try { bumpDay(ok); } catch (e) { saveMeta(); }
  saveMeta();
}
const known = qs => qs.filter(q => qlv(q.id) >= 1).length;
function arStat(){
  const h = ARM(), k = known(QS);
  return { total: QS.length, known: k, quizzes: ALL.length, wrong: QS.filter(q => h.wrong.includes(q.id)).length, pct: pctOf(k, QS.length) };
}

const AR = { s: 'choose', el: null, sec: null, q: null };
const put = html => { if (AR.el) AR.el.innerHTML = '<div class="ht ar">' + html + '</div>'; };
const top = (backAct, backLbl, title, extra) => '<div class="ht-top"><button type="button" class="ht-back" data-act="' + backAct + '">' + backLbl + '</button><b>' + title + '</b>' + (extra || '<span></span>') + '</div>';

/* ---------- شاشة الاختيار ---------- */
function ring(p){ return '<div class="ht-ring" style="--p:' + p + '"><span>' + p + '%</span></div>'; }
function vChoose(){
  AR.s = 'choose'; AR.sec = null; AR.q = null;
  const st = arStat();
  const secCard = S => {
    const qs = QS.filter(q => q.sec === S.id), pct = pctOf(known(qs), qs.length);
    return '<button type="button" class="ht-pick ar-pick" style="--ac:' + S.c + '" data-act="asec" data-v="' + S.id + '">' +
      '<span class="ic">' + S.ic + '</span>' +
      '<span class="tx"><b>' + S.t + '</b><small>' + S.sub + '</small>' +
        '<small class="gp-meta">' + qs.length + ' سؤالًا · متقن ' + pct + '%</small>' +
        '<span class="gp-bar"><i style="width:' + pct + '%"></i></span>' +
      '</span><em class="ar-go">‹</em></button>';
  };
  put(
    top('back', '↩ المواد', '📖 اللغة العربية') +
    '<div class="ht-hero ar-hero">' +
      '<div class="ht-hero-tx"><span class="ar-hero-k">السنة الثالثة ثانوي · الشعب العلمية</span>' +
      '<h2>أسئلة تطبيقية في البلاغة والنصوص</h2>' +
      '<p>أبيات وآيات ومقاطع، وأنت تحلّل · أجبت صحيحًا عن <b>' + st.known + '</b> من ' + st.total + ' سؤالًا</p></div>' +
      ring(st.pct) +
    '</div>' +
    '<div class="ar-quick">' +
      '<button type="button" class="ht-btn ar-qbtn" data-act="aall">🎯 اختبار شامل: 25 سؤالًا</button>' +
      (st.wrong ? '<button type="button" class="ht-btn ar-qbtn ghost" data-act="awrong">❌ مراجعة أخطائي (' + st.wrong + ')</button>' : '') +
    '</div>' +
    '<div class="ar-subh"><b>اختر نوع الأسئلة</b></div>' +
    '<div class="ht-choose">' + SECS.map(secCard).join('') + '</div>' +
    '<p class="ar-src">📚 جزء من الأسئلة مأخوذ من «المفيد في دروس الأدب والقواعد والبلاغة» للأستاذ رايس سفيان</p>'
  );
}

/* ---------- كويزات القسم ---------- */
function vSec(sec){
  const S = SECS.find(x => x.id === sec);
  if (!S) return vChoose();
  AR.s = 'home'; AR.sec = sec; AR.q = null;
  const h = ARM(), qs = QS.filter(q => q.sec === sec);
  const wr = qs.filter(q => h.wrong.includes(q.id)).length;
  if (sec === 'img') return put(
    top('achoose', '↩ الأقسام', S.ic + ' ' + S.t) +
    '<div class="ht-hero ar-hero" style="--ac:' + S.c + '"><div class="ht-hero-tx"><h2>ما نوع الصورة؟</h2>' +
      '<p>' + qs.length + ' صورة مخلوطة: تشبيه، استعارة، كناية، مجاز. تختار النوع، ثم يظهر لك شرح خفيف.</p></div>' + ring(pctOf(known(qs), qs.length)) + '</div>' +
    '<div class="ar-quick">' +
      '<button type="button" class="ht-btn yes ar-qbtn" data-act="asecquiz" data-v="img" data-n="15">▶ ابدأ: 15 صورة</button>' +
      '<button type="button" class="ht-btn ar-qbtn" data-act="asecquiz" data-v="img" data-n="30">🔥 تحدّي 30 صورة</button>' +
      (wr ? '<button type="button" class="ht-btn ar-qbtn ghost" data-act="awrong" data-v="img">❌ صور أخطأت فيها (' + wr + ')</button>' : '') +
    '</div>'
  );
  const row = L => {
    const lq = QS.filter(q => q.l === L.id), lp = pctOf(known(lq), lq.length);
    return '<button type="button" class="ar-lrow" data-act="aquiz" data-v="' + L.id + '">' +
      '<span class="ar-lic">' + L.ic + '</span>' +
      '<span class="ar-ltx"><b>' + hx(L.t) + '</b><small>' + hx(L.sub) + '</small>' +
        '<span class="gp-bar ar-lbar"><i style="width:' + lp + '%"></i></span>' +
        '<span class="ar-lmeta">' + lq.length + (lq.length > 10 ? ' سؤالًا' : ' أسئلة') + ' · متقن ' + lp + '%</span></span>' +
      '<span class="ht-mini yes ar-lq">🎯 ابدأ</span></button>';
  };
  put(
    top('achoose', '↩ الأقسام', S.ic + ' ' + S.t) +
    '<div class="ar-quick">' +
      '<button type="button" class="ht-btn ar-qbtn" data-act="asecquiz" data-v="' + sec + '">🎯 كويز مختلط: ' + Math.min(15, qs.length) + ' سؤالًا</button>' +
      (wr ? '<button type="button" class="ht-btn ar-qbtn ghost" data-act="awrong" data-v="' + sec + '">❌ أخطائي (' + wr + ')</button>' : '') +
    '</div>' +
    '<div class="ar-list" style="--ac:' + S.c + '">' + secQuizzes(sec).map(row).join('') + '</div>'
  );
}

/* ---------- المقطع: *** تفصل بين الشطرين، والسطر الذي يبدأ بـ — هو المصدر ---------- */
function passage(p){
  if (!p) return '';
  return '<div class="ar-pass">' + p.split('\n').map(l =>
    l.startsWith('— ') ? '<cite>' + hx(l) + '</cite>'
    : l.includes(' *** ') ? '<p class="v">' + l.split(' *** ').map(x => '<span>' + hx(x) + '</span>').join('') + '</p>'
    : '<p>' + hx(l) + '</p>').join('') + '</div>';
}

function scopeTitle(sc){
  if (sc.t === 'lesson') return (BY[sc.l] || {}).t || 'كويز';
  if (sc.t === 'sec') return 'كويز ' + ((SECS.find(x => x.id === sc.sec) || {}).t || '');
  if (sc.t === 'wrong') return 'مراجعة أخطائي';
  return 'اختبار شامل';
}
function scopeKey(sc){ return sc.t === 'lesson' ? 'L:' + sc.l : sc.t === 'sec' ? 'S:' + sc.sec + (sc.n || '') : sc.t === 'wrong' ? 'W' + (sc.sec || '') : 'ALL'; }
function weakPick(arr, n){
  return arr.map(q => [qlv(q.id) * 1.4 + Math.random() * 1.5, q]).sort((a, b) => a[0] - b[0]).slice(0, n).map(x => x[1]);
}
function arStart(scope){
  let items;
  if (scope.t === 'lesson') items = QS.filter(q => q.l === scope.l);
  else if (scope.t === 'sec') items = weakPick(QS.filter(q => q.sec === scope.sec), scope.n || 15);
  else if (scope.t === 'all') items = weakPick(QS, 25);
  else if (scope.t === 'wrong') items = QS.filter(q => ARM().wrong.includes(q.id) && (!scope.sec || q.sec === scope.sec));
  if (!items || !items.length) { toast('ما كاينش أسئلة للمراجعة — حلّ كويز أول'); return; }
  if (scope.t === 'wrong') items = shuf(items);
  AR.q = { scope: Object.assign({}, scope), items: items.map(q => Object.assign({}, q, { opts: q.k ? TYPES : shuf([q.c, ...q.w]) })), i: 0, score: 0, miss: [], lock: false, pick: -1, ok: false };
  AR.s = 'quiz';
  vQuiz();
  try { window.scrollTo({ top: 0 }); } catch (e) {}
}
function vQuiz(){
  const g = AR.q; if (!g) return vChoose();
  const q = g.items[g.i]; const n = g.items.length;
  const best = ARM().best[scopeKey(g.scope)];
  const opts = q.opts.map((t, ix) => {
    let cls = 'ht-opt ar-opt';
    if (g.lock) { if (t === q.c) cls += ' good'; else if (ix === g.pick) cls += ' bad'; }
    return '<button type="button" class="' + cls + '" data-act="aans" data-v="' + ix + '"' + (g.lock ? ' disabled' : '') + '>' + hx(t) + '</button>';
  }).join('');
  const exp = g.lock
    ? '<div class="ar-exp ' + (g.ok ? 'good' : 'bad') + '">' +
        '<b>' + (g.ok ? '✓ إجابة صحيحة!' : '✕ إجابة خاطئة') + '</b>' +
        (q.k ? '<p class="ar-kind">🎨 ' + hx(q.k) + '</p>' : g.ok ? '' : '<p><b>الصحيح:</b> ' + hx(q.c) + '</p>') +
        (q.e !== q.c ? '<p>' + hx(q.e) + '</p>' : '') +
        '<button type="button" class="ht-btn yes ar-next" data-act="anext">' + (g.i >= n - 1 ? '🏁 النتيجة' : 'التالي ←') + '</button>' +
      '</div>'
    : '';
  put(
    top('aquit', '↩ خروج', '🎯 ' + hx(scopeTitle(g.scope)), '<span class="ar-score">النقاط ' + g.score + '</span>') +
    '<div class="ar-qhead"><span>السؤال ' + (g.i + 1) + ' / ' + n + '</span>' +
      (best ? '<b>أفضل نتيجة: ' + best.score + '/' + best.n + ' (' + best.pct + '%)</b>' : '') + '</div>' +
    '<div class="ht-prog"><i style="width:' + Math.round(g.i / n * 100) + '%"></i></div>' +
    '<div class="ar-qcard">' + (g.lock || g.scope.t === 'lesson' ? '<span class="ar-qtag">' + hx(q.t) + '</span>' : '') + passage(q.p) +
      '<div class="ht-q ar-q">' + hx(q.q) + '</div>' +
      '<div class="ht-opts ar-opts' + (q.k ? ' six' : '') + '">' + opts + '</div>' + exp + '</div>' +
    '<p class="ar-kbd">💡 على الحاسوب: الأرقام للاختيار · Enter للسؤال التالي</p>'
  );
}
function arNext(){
  const g = AR.q; if (!g || !g.lock) return;
  if (g.i >= g.items.length - 1) { vEnd(); return; }
  g.i++; g.lock = false; g.pick = -1; g.ok = false;
  vQuiz();
  try { window.scrollTo({ top: 0 }); } catch (e) {}
}
function vEnd(){
  const g = AR.q; if (!g) return vChoose();
  AR.s = 'end';
  const n = g.items.length; const pct = pctOf(g.score, n);
  const k = scopeKey(g.scope); const h = ARM();
  const old = h.best[k];
  const isBest = !old || pct > old.pct || (pct === old.pct && g.score > old.score);
  if (isBest) { h.best[k] = { score: g.score, n: n, pct: pct }; saveMeta(); }
  if (pct >= 80) { try { confetti(); } catch (e) {} }
  const msg = pct >= 90 ? 'ممتاز! 🌟 راك جاهز' : pct >= 70 ? 'جيد جدًا 👏 كملكة قريبة' : pct >= 50 ? 'لا بأس، واصل المراجعة 💪' : 'راجع التوضيحات وأعد المحاولة 🔄';
  put(
    top('aquit', '↩ خروج', '🏁 ' + hx(scopeTitle(g.scope)), '') +
    '<div class="ht-res ar-res">' +
      '<div class="big">' + pct + '<small>%</small></div>' +
      '<p>' + g.score + ' إجابة صحيحة من ' + n + ' — ' + msg + (isBest ? ' · <b>أفضل نتيجة جديدة! 🏆</b>' : '') + '</p>' +
      (g.miss.length
        ? '<ul class="sh-miss ar-miss">' + g.miss.map(m => '<li>' + passage(m.p) + hx(m.q) + '<i>❌ إجابتك: ' + hx(m.given) + '</i><b>✅ الصواب: ' + hx(m.a) + '</b></li>').join('') + '</ul>'
        : '<p class="ar-perfect">ما غلطت في أي سؤال 🎉</p>') +
      '<div class="ht-two">' +
        '<button type="button" class="ht-btn" data-act="aretry">🔄 أعد الاختبار</button>' +
        '<button type="button" class="ht-btn yes" data-act="aquit">↩ رجوع</button>' +
      '</div>' +
    '</div>'
  );
  try { window.scrollTo({ top: 0 }); } catch (e) {}
}

/* ---------- الأحداث ---------- */
function arQuit(){
  const g = AR.q;
  if (!g) return vChoose();
  const sc = g.scope;
  if (sc.t === 'all') return vChoose();
  if (sc.t === 'lesson') return vSec((BY[sc.l] || {}).sec);
  if (sc.t === 'sec') return vSec(sc.sec);
  return vChoose();
}
function onClick(e){
  const b = e.target.closest ? e.target.closest('[data-act]') : null;
  if (!b) return;
  if (b.tagName === 'SUMMARY') return;
  const a = b.dataset.act, v = b.dataset.v;
  switch (a) {
    case 'back': go('welcome'); break;
    case 'achoose': vChoose(); break;
    case 'asec': vSec(v); try { window.scrollTo({ top: 0 }); } catch (er) {} break;
    case 'aquiz': { const L = BY[v]; if (L) { AR.sec = L.sec; arStart({ t: 'lesson', l: L.id, sec: L.sec }); } break; }
    case 'asecquiz': { const S = SECS.find(x => x.id === v); if (S) arStart({ t: 'sec', sec: v, n: +b.dataset.n || 0 }); break; }
    case 'aall': arStart({ t: 'all' }); break;
    case 'awrong': arStart({ t: 'wrong', sec: v || null }); break;
    case 'aans': {
      const g = AR.q; if (!g || g.lock) return;
      const ix = +v; const q = g.items[g.i];
      const ok = q.opts[ix] === q.c;
      g.lock = true; g.pick = ix; g.ok = ok;
      if (ok) g.score++; else g.miss.push({ p: q.p, q: q.q, a: q.k || q.c, given: q.opts[ix] });
      markQ(q, ok);
      vQuiz();
      break;
    }
    case 'anext': arNext(); break;
    case 'aretry': { const g = AR.q; if (g) arStart(g.scope); break; }
    case 'aquit': arQuit(); break;
  }
}
function onKey(e){
  if (ST.view !== 'ar' || AR.s !== 'quiz' || !AR.q) return;
  const tg = e.target || {};
  if (tg.tagName === 'INPUT' || tg.tagName === 'TEXTAREA' || e.ctrlKey || e.metaKey || e.altKey) return;
  const g = AR.q;
  if (g.lock && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); arNext(); return; }
  if (!g.lock && e.key >= '1' && e.key <= '6') {
    const ix = +e.key - 1; const q = g.items[g.i];
    if (ix < q.opts.length) {
      const fake = { target: { closest: () => ({ dataset: { act: 'aans', v: String(ix) }, tagName: 'BUTTON' }) } };
      e.preventDefault(); onClick(fake);
    }
  }
}
document.addEventListener('keydown', onKey);
window.openArabic = function(){ AR.s = 'choose'; AR.sec = null; AR.q = null; ST.view = 'ar'; render(); try { window.scrollTo({ top: 0 }); } catch (e) {} };
window.openArabicAt = function(k){
  openArabic();
  try {
    if (SECS.some(S => S.id === k)) vSec(k);
    else if (k === 'quiz') arStart({ t: 'all' });
    else if (k === 'wrong') arStart({ t: 'wrong' });
  } catch (e) {}
};
window.renderArabic = function(stage){
  AR.el = stage;
  stage.onclick = onClick;
  if (AR.s === 'choose') vChoose();
  else if (AR.s === 'home' && AR.sec) vSec(AR.sec);
  else if (AR.s === 'quiz') vQuiz();
  else if (AR.s === 'end') vEnd();
  else vChoose();
};
window.arStat = arStat;
/* الرئيسية تُرسم قبل تحميل هذا الملف، فنعيد رسمها ليظهر العدد الصحيح للأسئلة */
if (ST.view === 'welcome') render();
window.__AR = { data: D, quizzes: ALL, qs: QS, stat: arStat, store: ARM, secs: SECS };
})();
