/* Jib El BAC — قسم اللغة العربية: الأدب + القواعد + البلاغة (قراءة + كويزات) */
(function(){
const D = window.AR_DATA || { lit:[], ext:[], qaw:[], bal:[] };
const SECS = [
  { id:'lit', ic:'📜', t:'الأدب', sub:'المحاور الأدبية وملاحقها', d:'المحاور السبعة: الشعر التعليمي، النثر العلمي، المهجر، الثورة الجزائرية، فلسطين، الشعر الاجتماعي، فنّ المقال + ملاحق الأنماط والأساليب.', c:'#8e5bd6' },
  { id:'qaw', ic:'✏️', t:'القواعد', sub:'دروس الإعراب والبناء', d:'إذ/إذا/إذًا/إذن، الجمل التي لها محل والتي لا محل لها، الحال والتمييز، البدل وعطف البيان، أنواع الخبر، لو/لولا/لوما + ثوابت وتطبيقات.', c:'#3a5ef7' },
  { id:'bal', ic:'🎨', t:'البلاغة', sub:'الصور البيانية والمحسّنات والأساليب', d:'التشبيه، الاستعارة، الكناية، المجاز المرسل والعقلي، المحسّنات اللفظية والمعنوية، الأسلوب الخبري والإنشائي + تطبيقات البكالوريا.', c:'#e07a1f' }
];
const MULTI = { lit: ['الأدب', []], qaw: ['القواعد', []], bal: ['البلاغة', []] };
function attach(list, sec){
  const out = [];
  (list || []).forEach(L => {
    if (!L || !L.id) return;
    L.sec = sec;
    out.push(L);
  });
  return out;
}
const LIT = attach(D.lit, 'lit');
const EXT = attach(D.ext, 'lit');
const QAW = attach(D.qaw, 'qaw');
const BAL = attach(D.bal, 'bal');
const ALL = [...LIT, ...EXT, ...QAW, ...BAL];
const BY = {}; ALL.forEach(L => BY[L.id] = L);
function secLessons(sec){
  if (sec === 'lit') return [...LIT, ...EXT];
  if (sec === 'qaw') return QAW;
  if (sec === 'bal') return BAL;
  return [];
}

/* ---------- بنك الأسئلة (كل سؤال = qa من الدروس) ---------- */
const QS = [];
function collect(list, sec){
  list.forEach(L => (L.qa || []).forEach((x, i) => {
    QS.push({ id: L.id + '-' + (i + 1), l: L.id, sec: sec, n: L.n, t: L.t, q: x.q, a: x.a });
  }));
}
collect(LIT, 'lit'); collect(EXT, 'lit'); collect(QAW, 'qaw'); collect(BAL, 'bal');

const hx = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
const shuf = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pctOf = (a, b) => b ? Math.round(a / b * 100) : 0;
const norm = s => String(s || '').replace(/[\u064B-\u0652\u0670\u0640]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').toLowerCase();
const toast = (t, ty) => { try { showFloatingFeedback(t, ty || 'bad'); } catch (e) {} };

/* ---------- التخزين: meta.ar = { lv:{}, wrong:[], best:{}, read:{} } ---------- */
function ARM(){
  if (!meta.ar || typeof meta.ar !== 'object') meta.ar = {};
  const h = meta.ar;
  if (!h.lv || typeof h.lv !== 'object') h.lv = {};
  if (!Array.isArray(h.wrong)) h.wrong = [];
  if (!h.best || typeof h.best !== 'object') h.best = {};
  if (!h.read || typeof h.read !== 'object') h.read = {};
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
function arStat(){
  const h = ARM();
  const known = QS.filter(q => qlv(q.id) >= 1).length;
  const read = ALL.filter(L => h.read[L.id]).length;
  const pct = Math.round((known / Math.max(1, QS.length)) * 70 + (read / Math.max(1, ALL.length)) * 30);
  return { total: QS.length, known: known, lessons: ALL.length, read: read, wrong: h.wrong.length, pct: pct,
    lit: LIT.length + EXT.length, qaw: QAW.length, bal: BAL.length };
}

const AR = { s: 'choose', el: null, sec: null, lesson: null, q: null, qaOpen: false };
const put = html => { if (AR.el) AR.el.innerHTML = '<div class="ht ar">' + html + '</div>'; };
const top = (backAct, backLbl, title, extra) => '<div class="ht-top"><button type="button" class="ht-back" data-act="' + backAct + '">' + backLbl + '</button><b>' + title + '</b>' + (extra || '<span></span>') + '</div>';

/* ---------- شاشة الاختيار ---------- */
function ring(p){ return '<div class="ht-ring" style="--p:' + p + '"><span>' + p + '%</span></div>'; }
function vChoose(){
  AR.s = 'choose'; AR.sec = null; AR.lesson = null; AR.q = null;
  const st = arStat(); const h = ARM();
  const card = (id, S, n, known, total, pct) =>
    '<button type="button" class="ht-pick ar-pick" style="--ac:' + S.c + '" data-act="asec" data-v="' + id + '">' +
      '<span class="ic">' + S.ic + '</span>' +
      '<span class="tx"><b>' + S.t + '</b><small>' + S.sub + '</small>' +
        '<small class="gp-meta">' + n + ' درسًا · ' + total + ' سؤالًا · متقن ' + pct + '%</small>' +
        '<span class="gp-bar"><i style="width:' + pct + '%"></i></span>' +
      '</span><em class="ar-go">‹</em></button>';
  const secCard = (S) => {
    const ls = secLessons(S.id);
    const qs = QS.filter(q => q.sec === S.id);
    const known = qs.filter(q => qlv(q.id) >= 1).length;
    const read = ls.filter(L => h.read[L.id]).length;
    const pct = Math.round(pctOf(known, qs.length) * 0.7 + pctOf(read, ls.length) * 0.3);
    return card(S.id, S, ls.length, known, qs.length, pct);
  };
  put(
    top('back', '↩ المواد', '📖 اللغة العربية', '<button type="button" class="ht-mini" data-act="asearch">🔍 بحث</button>') +
    '<div class="ht-hero ar-hero">' +
      '<div class="ht-hero-tx"><span class="ar-hero-k">السنة الثالثة ثانوي · الشعب العلمية</span>' +
      '<h2>اللغة العربية — الأدب والقواعد والبلاغة</h2>' +
      '<p><b>' + st.lit + '</b> محورًا وملحقًا في الأدب · <b>' + st.qaw + '</b> دروس قواعد · <b>' + st.bal + '</b> دروس بلاغة · <b>' + st.total + '</b> سؤالًا محلولًا</p>' +
      '<p>حلّلت <b>' + st.known + '</b> من ' + st.total + ' سؤالًا · قرأت <b>' + st.read + '</b> من ' + st.lessons + ' درسًا</p></div>' +
      ring(st.pct) +
    '</div>' +
    '<div class="ar-quick">' +
      '<button type="button" class="ht-btn ar-qbtn" data-act="aall">🎯 اختبار شامل — ' + Math.min(25, QS.length) + ' سؤالًا</button>' +
      (st.wrong ? '<button type="button" class="ht-btn ar-qbtn ghost" data-act="awrong">❌ مراجعة أخطائي (' + st.wrong + ')</button>' : '') +
    '</div>' +
    '<div class="ar-subh"><b>الأقسام</b><small>اختر قسمًا للقراءة والكويزات</small></div>' +
    '<div class="ht-choose">' + SECS.map(secCard).join('') + '</div>' +
    '<p class="ar-src">📚 المصدر: «' + hx(D.meta ? D.meta.src : '') + '» — ' + hx(D.meta ? D.meta.author : '') + '</p>'
  );
}

/* ---------- الصفحة الرئيسية للقسم ---------- */
function vSec(sec){
  const S = SECS.find(x => x.id === sec);
  if (!S) return vChoose();
  AR.s = 'home'; AR.sec = sec; AR.lesson = null; AR.q = null;
  const ls = secLessons(sec);
  const h = ARM();
  const qs = QS.filter(q => q.sec === sec);
  const known = qs.filter(q => qlv(q.id) >= 1).length;
  const read = ls.filter(L => h.read[L.id]).length;
  const wr = qs.filter(q => h.wrong.includes(q.id)).length;
  const pct = Math.round(pctOf(known, qs.length) * 0.7 + pctOf(read, ls.length) * 0.3);
  const row = L => {
    const lq = QS.filter(q => q.l === L.id);
    const lk = lq.filter(q => qlv(q.id) >= 1).length;
    const lp = pctOf(lk, lq.length);
    const isRead = !!h.read[L.id];
    return '<div class="ar-lrow">' +
      '<button type="button" class="ar-lmain" data-act="aread" data-v="' + L.id + '">' +
        '<span class="ar-lic">' + (L.ic || '📘') + '</span>' +
        '<span class="ar-ltx"><span class="ar-ln">' + hx(L.n) + (isRead ? ' <i class="ar-read">✓ مقروء</i>' : '') + '</span>' +
        '<b>' + hx(L.t) + '</b><small>' + hx(L.sub || '') + '</small>' +
        '<span class="gp-bar ar-lbar"><i style="width:' + lp + '%"></i></span>' +
        '<span class="ar-lmeta">' + lq.length + ' سؤالًا · متقن ' + lp + '%' + (lk ? ' · ' + lk + ' محلول' : '') + '</span></span>' +
      '</button>' +
      '<button type="button" class="ht-mini yes ar-lq" data-act="aquiz" data-v="' + L.id + '">🎯 كويز</button>' +
    '</div>';
  };
  const litBlock = sec === 'lit'
    ? '<div class="ar-subh"><b>المحاور الأدبية</b><small>' + LIT.length + ' محاور</small></div><div class="ar-list">' + LIT.map(row).join('') + '</div>' +
      '<div class="ar-subh"><b>ملاحق الأدب</b><small>' + EXT.length + ' ملاحق</small></div><div class="ar-list">' + EXT.map(row).join('') + '</div>'
    : '<div class="ar-list">' + ls.map(row).join('') + '</div>';
  put(
    top('achoose', '↩ الأقسام', S.ic + ' ' + S.t, '<button type="button" class="ht-mini" data-act="asearch">🔍 بحث</button>') +
    '<div class="ht-hero ar-hero" style="--ac:' + S.c + '">' +
      '<div class="ht-hero-tx"><span class="ar-hero-k">' + hx(S.sub) + '</span><h2>' + S.ic + ' ' + S.t + '</h2>' +
      '<p>' + hx(S.d) + '</p>' +
      '<p>قرأت <b>' + read + '</b> من ' + ls.length + ' درسًا · حللت <b>' + known + '</b> من ' + qs.length + ' سؤالًا</p></div>' +
      ring(pct) +
    '</div>' +
    '<div class="ar-quick">' +
      '<button type="button" class="ht-btn ar-qbtn" data-act="asecquiz" data-v="' + sec + '">🎯 كويز ' + S.t + ' — ' + Math.min(15, qs.length) + ' سؤالًا</button>' +
      (wr ? '<button type="button" class="ht-btn ar-qbtn ghost" data-act="awrong" data-v="' + sec + '">❌ أخطائي (' + wr + ')</button>' : '') +
    '</div>' +
    litBlock
  );
}

/* ---------- قارئ الدرس ---------- */
function openRead(id){
  const L = BY[id]; if (!L) return vChoose();
  AR.lesson = L; AR.sec = L.sec; AR.s = 'read'; AR.q = null; AR.qaOpen = false;
  const h = ARM();
  if (!h.read[L.id]) { h.read[L.id] = 1; saveMeta(); }
  vRead(L);
}
function vRead(L){
  const h = ARM();
  const ls = secLessons(L.sec); const ix = ls.findIndex(x => x.id === L.id);
  const prev = ix > 0 ? ls[ix - 1] : null; const next = ix > -1 && ix < ls.length - 1 ? ls[ix + 1] : null;
  const secT = (SECS.find(x => x.id === L.sec) || {}).t || '';
  const vals = (L.values && L.values.length)
    ? '<div class="ar-card ar-vals"><h4>💎 القيم المستفادة</h4><ul>' + L.values.map(v => '<li>' + hx(v) + '</li>').join('') + '</ul></div>' : '';
  const pts = (L.points || []).map((p, i) =>
    '<div class="ar-pt"><h4><span class="ar-ptn">' + (i + 1) + '</span>' + hx(p.h) + '</h4><ul>' + p.l.map(x => '<li>' + hx(x) + '</li>').join('') + '</ul></div>'
  ).join('');
  const qaOpen = AR.qaOpen ? ' open' : '';
  const qa = (L.qa || []).map((x, i) =>
    '<details class="ar-qa"' + qaOpen + '><summary><span class="ar-qn">س' + (i + 1) + '</span>' + hx(x.q) + '</summary><div class="ar-ans">' + hx(x.a) + '</div></details>'
  ).join('');
  const lq = QS.filter(q => q.l === L.id);
  const done = h.read[L.id] ? '<i class="ar-read">✓ مقروء</i>' : '';
  put(
    top('asec', '↩ ' + secT, L.ic + ' ' + hx(L.n),
      '<button type="button" class="ht-mini yes" data-act="aquiz" data-v="' + L.id + '">🎯 اختبرني</button>') +
    '<article class="ar-doc">' +
      '<header class="ar-doc-h" style="--ac:' + ((SECS.find(x => x.id === L.sec) || {}).c || 'var(--primary)') + '">' +
        '<span class="ar-tag">' + hx(L.n) + ' · ' + hx(L.tag || secT) + '</span>' +
        '<h2>' + hx(L.t) + ' ' + done + '</h2>' +
        '<p class="ar-doc-sub">' + hx(L.sub || '') + '</p>' +
        (L.author ? '<p class="ar-author"><b>الأعلام:</b> ' + hx(L.author) + '</p>' : '') +
        '<div class="ar-meta">' +
          (L.kind ? '<span><b>اللون/الفن:</b> ' + hx(L.kind) + '</span>' : '') +
          (L.school ? '<span><b>المدرسة/الاتجاه:</b> ' + hx(L.school) + '</span>' : '') +
          (L.era ? '<span><b>العصر:</b> ' + hx(L.era) + '</span>' : '') +
        '</div>' +
      '</header>' +
      (L.note ? '<div class="ar-note"><b>📌 خلاصة للحفظ</b><p>' + hx(L.note) + '</p></div>' : '') +
      '<div class="ar-pts">' + pts + '</div>' +
      vals +
      (L.tip ? '<div class="ar-tip"><b>🎯 نصيحة البكالوريا</b><p>' + hx(L.tip) + '</p></div>' : '') +
      '<div class="ar-qa-h"><b>❓ أسئلة البكالوريا المحتملة حول الدرس</b><small>' + lq.length + ' سؤالًا — اضغط على السؤال لعرض الجواب</small><button type="button" class="ht-mini" data-act="arqa">' + (AR.qaOpen ? 'إخفاء الأجوبة' : 'إظهار كل الأجوبة') + '</button></div>' +
      '<div class="ar-qas">' + qa + '</div>' +
      '<div class="ar-quizcta"><button type="button" class="ht-btn yes" data-act="aquiz" data-v="' + L.id + '">🎯 اختبر نفسك في هذا الدرس (' + lq.length + ' سؤالًا)</button></div>' +
      '<div class="ar-pn">' +
        (prev ? '<button type="button" class="ht-mini" data-act="aread" data-v="' + prev.id + '">‹ ' + hx(prev.n) + ': ' + hx(prev.t) + '</button>' : '<span></span>') +
        (next ? '<button type="button" class="ht-mini" data-act="aread" data-v="' + next.id + '">' + hx(next.n) + ': ' + hx(next.t) + ' ›</button>' : '<span></span>') +
      '</div>' +
    '</article>'
  );
}

/* ---------- القاعدة: خيارات «ما هذه الدولة» للأسئلة = نفس الدرس ثم نفس القسم ---------- */
function makeOpts(q){
  const seen = new Set([q.a]);
  const cand = QS.filter(x => x.id !== q.id && !seen.has(x.a));
  const L = cand.filter(x => x.l === q.l).sort((a, b) => Math.abs(a.a.length - q.a.length) - Math.abs(b.a.length - q.a.length));
  const S = shuf(cand.filter(x => x.sec === q.sec && x.l !== q.l))
    .sort((a, b) => Math.abs(a.a.length - q.a.length) - Math.abs(b.a.length - q.a.length));
  const R = shuf(cand.filter(x => x.sec !== q.sec));
  const pick = [];
  for (const x of [...L, ...S, ...R]) {
    if (seen.has(x.a)) continue;
    seen.add(x.a); pick.push(x.a);
    if (pick.length >= 3) break;
  }
  return shuf([q.a, ...pick]);
}
function scopeTitle(sc){
  if (sc.t === 'lesson') return (BY[sc.l] || {}).t || 'كويز';
  if (sc.t === 'sec') return 'كويز ' + ((SECS.find(x => x.id === sc.sec) || {}).t || '');
  if (sc.t === 'wrong') return 'مراجعة أخطائي';
  return 'اختبار شامل';
}
function scopeKey(sc){ return sc.t === 'lesson' ? 'L:' + sc.l : sc.t === 'sec' ? 'S:' + sc.sec : sc.t === 'wrong' ? 'W' + (sc.sec || '') : 'ALL'; }
function weakPick(arr, n){
  return arr.map(q => [qlv(q.id) * 1.4 + Math.random() * 1.5, q]).sort((a, b) => a[0] - b[0]).slice(0, n).map(x => x[1]);
}
function arStart(scope){
  let items;
  if (scope.t === 'lesson') items = QS.filter(q => q.l === scope.l);
  else if (scope.t === 'sec') items = weakPick(QS.filter(q => q.sec === scope.sec), 15);
  else if (scope.t === 'all') items = weakPick(QS, 25);
  else if (scope.t === 'wrong') items = QS.filter(q => ARM().wrong.includes(q.id) && (!scope.sec || q.sec === scope.sec));
  if (!items || !items.length) { toast('ما كاينش أسئلة للمراجعة — حلّ كويز أول'); return; }
  if (scope.t === 'wrong') items = shuf(items);
  AR.q = { scope: Object.assign({}, scope), items: items.map(q => Object.assign({}, q, { opts: makeOpts(q) })), i: 0, score: 0, miss: [], lock: false, pick: -1, ok: false };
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
    if (g.lock) { if (t === q.a) cls += ' good'; else if (ix === g.pick) cls += ' bad'; }
    return '<button type="button" class="' + cls + '" data-act="aans" data-v="' + ix + '"' + (g.lock ? ' disabled' : '') + '>' + hx(t) + '</button>';
  }).join('');
  const exp = g.lock
    ? '<div class="ar-exp ' + (g.ok ? 'good' : 'bad') + '">' +
        '<b>' + (g.ok ? '✓ إجابة صحيحة!' : '✕ إجابة خاطئة') + '</b>' +
        (g.ok ? '<p>' + hx(q.a) + '</p>' : '<p><b>الصحيح:</b> ' + hx(q.a) + '</p>') +
        '<button type="button" class="ht-btn yes ar-next" data-act="anext">' + (g.i >= n - 1 ? '🏁 النتيجة' : 'التالي ←') + '</button>' +
      '</div>'
    : '';
  put(
    top('aquit', '↩ خروج', '🎯 ' + hx(scopeTitle(g.scope)), '<span class="ar-score">النقاط ' + g.score + '</span>') +
    '<div class="ar-qhead"><span>السؤال ' + (g.i + 1) + ' / ' + n + '</span>' +
      (best ? '<b>أفضل نتيجة: ' + best.score + '/' + best.n + ' (' + best.pct + '%)</b>' : '<b>قراءة + كويز = إتقان</b>') + '</div>' +
    '<div class="ht-prog"><i style="width:' + Math.round(g.i / n * 100) + '%"></i></div>' +
    '<div class="ar-qcard"><span class="ar-qtag">' + hx(q.n || '') + ' · ' + hx(q.t || '') + '</span>' +
      '<div class="ht-q ar-q">' + hx(q.q) + '</div>' +
      '<div class="ht-opts ar-opts">' + opts + '</div>' + exp + '</div>' +
    '<p class="ar-kbd">💡 على الحاسوب: الأرقام 1-4 للاختيار · Enter للسؤال التالي</p>'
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
  const msg = pct >= 90 ? 'ممتاز! 🌟 راك جاهز' : pct >= 70 ? 'جيد جدًا 👏 كملكة قريبة' : pct >= 50 ? 'لا بأس، واصل المراجعة 💪' : 'أعد قراءة الدرس ثم أعد الاختبار 📖';
  put(
    top('aquit', '↩ خروج', '🏁 ' + hx(scopeTitle(g.scope)), '') +
    '<div class="ht-res ar-res">' +
      '<div class="big">' + pct + '<small>%</small></div>' +
      '<p>' + g.score + ' إجابة صحيحة من ' + n + ' — ' + msg + (isBest ? ' · <b>أفضل نتيجة جديدة! 🏆</b>' : '') + '</p>' +
      (g.miss.length
        ? '<ul class="sh-miss ar-miss">' + g.miss.map(m => '<li>' + hx(m.q) + '<i>❌ إجابتك: ' + hx(m.given) + '</i><b>✅ الصواب: ' + hx(m.a) + '</b></li>').join('') + '</ul>'
        : '<p class="ar-perfect">ما غلطت في أي سؤال 🎉</p>') +
      '<div class="ht-two">' +
        '<button type="button" class="ht-btn" data-act="aretry">🔄 أعد الاختبار</button>' +
        (g.scope.t === 'lesson' ? '<button type="button" class="ht-btn yes" data-act="aread" data-v="' + g.scope.l + '">📖 اقرأ الدرس</button>'
          : '<button type="button" class="ht-btn yes" data-act="aquit">↩ رجوع</button>') +
      '</div>' +
    '</div>'
  );
  try { window.scrollTo({ top: 0 }); } catch (e) {}
}

/* ---------- البحث ---------- */
function lessonText(L){
  const parts = [L.t, L.sub, L.tag, L.author, L.kind, L.school, L.era, L.note, L.tip, ...(L.values || [])];
  (L.points || []).forEach(p => { parts.push(p.h); (p.l || []).forEach(x => parts.push(x)); });
  (L.qa || []).forEach(x => { parts.push(x.q); parts.push(x.a); });
  return parts.filter(Boolean).join(' ');
}
function arSearchRender(q){
  const box = AR.el ? AR.el.querySelector('#arSearchRes') : null; if (!box) return;
  const nq = norm(q).trim();
  if (nq.length < 2) { box.innerHTML = '<div class="ar-empty">🔍 اكتب كلمتين على الأقل: «التشبيه»، «إذ»، «فنّ المقال»، «محمد صالح باوية»... أو جرّب: <button type="button" class="ht-chip" data-act="aqtry" data-v="إذ">إذ</button> <button type="button" class="ht-chip" data-act="aqtry" data-v="التشبيه">التشبيه</button> <button type="button" class="ht-chip" data-act="aqtry" data-v="النمط التفسيري">النمط التفسيري</button> <button type="button" class="ht-chip" data-act="aqtry" data-v="لو">لو</button></div>'; return; }
  const hits = [];
  for (const L of ALL) {
    const hay = norm(lessonText(L));
    const pos = hay.indexOf(nq);
    if (pos === -1) continue;
    let snippet = '';
    for (const p of (L.points || [])) {
      for (const x of (p.l || [])) if (norm(x).indexOf(nq) > -1) { snippet = x; break; }
      if (snippet) break;
    }
    if (!snippet) for (const x of (L.qa || [])) { if (norm(x.q).indexOf(nq) > -1) { snippet = 'س: ' + x.q; break; } if (norm(x.a).indexOf(nq) > -1) { snippet = x.a; break; } }
    if (!snippet) snippet = L.note || L.sub || '';
    hits.push({ L: L, snip: snippet });
  }
  const S = sec => SECS.find(x => x.id === sec) || { t: '' };
  box.innerHTML = hits.length
    ? '<p class="ar-hits">' + hits.length + ' نتيجة</p>' + hits.map(h =>
        '<button type="button" class="ar-hit" data-act="aread" data-v="' + h.L.id + '">' +
          '<span class="ar-lic">' + (h.L.ic || '📘') + '</span>' +
          '<span class="ar-ltx"><span class="ar-ln">' + S(h.L.sec).t + ' · ' + hx(h.L.n) + '</span><b>' + hx(h.L.t) + '</b>' +
          '<small>' + hx(String(h.snip || '').slice(0, 220)) + '</small></span></button>').join('')
    : '<div class="ar-empty">ما لقيناش نتائج لـ «' + hx(q) + '» — جرّب كلمة أخرى.</div>';
}
function vSearch(){
  AR.s = 'search'; AR.q = null;
  put(
    top('achoose', '↩ الأقسام', '🔍 البحث في دروس العربية', '') +
    '<div class="ar-search"><input type="search" id="arSearch" class="ar-inp" placeholder="ابحث في الأدب والقواعد والبلاغة..." autocomplete="off" inputmode="search" aria-label="ابحث"></div>' +
    '<div id="arSearchRes"><div class="ar-empty">🔍 اكتب كلمتين على الأقل: «التشبيه»، «إذ»، «فنّ المقال»، «محمد صالح باوية»...</div></div>'
  );
  const inp = AR.el ? AR.el.querySelector('#arSearch') : null;
  if (inp) { try { inp.focus(); } catch (e) {} }
}

/* ---------- الأحداث ---------- */
function arQuit(){
  const g = AR.q;
  if (!g) return vChoose();
  const sc = g.scope;
  if (sc.t === 'all') return vChoose();
  if (sc.t === 'lesson') return vSec((BY[sc.l] || {}).sec || 'lit');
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
    case 'aread': openRead(v); try { window.scrollTo({ top: 0 }); } catch (er) {} break;
    case 'aquiz': { const L = BY[v]; if (L) { AR.sec = L.sec; arStart({ t: 'lesson', l: L.id, sec: L.sec }); } break; }
    case 'asecquiz': { const S = SECS.find(x => x.id === v); if (S) arStart({ t: 'sec', sec: v }); break; }
    case 'aall': arStart({ t: 'all' }); break;
    case 'awrong': arStart({ t: 'wrong', sec: v || null }); break;
    case 'asearch': vSearch(); break;
    case 'aqtry': { const inp = AR.el && AR.el.querySelector('#arSearch'); if (inp) { inp.value = v; arSearchRender(v); } break; }
    case 'arqa': { AR.qaOpen = !AR.qaOpen; const ds = AR.el ? AR.el.querySelectorAll('.ar-qa') : []; ds.forEach(d => { if (AR.qaOpen) d.setAttribute('open', ''); else d.removeAttribute('open'); }); b.textContent = AR.qaOpen ? 'إخفاء الأجوبة' : 'إظهار كل الأجوبة'; break; }
    case 'aans': {
      const g = AR.q; if (!g || g.lock) return;
      const ix = +v; const q = g.items[g.i];
      const ok = q.opts[ix] === q.a;
      g.lock = true; g.pick = ix; g.ok = ok;
      if (ok) g.score++; else g.miss.push({ q: q.q, a: q.a, given: q.opts[ix] });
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
  if (!g.lock && e.key >= '1' && e.key <= '4') {
    const ix = +e.key - 1; const q = g.items[g.i];
    if (ix < q.opts.length) {
      const fake = { target: { closest: () => ({ dataset: { act: 'aans', v: String(ix) }, tagName: 'BUTTON' }) } };
      e.preventDefault(); onClick(fake);
    }
  }
}
function onInput(e){
  if (e.target && e.target.id === 'arSearch') arSearchRender(e.target.value);
}

document.addEventListener('keydown', onKey);
window.openArabic = function(){ AR.s = 'choose'; AR.sec = null; AR.lesson = null; AR.q = null; ST.view = 'ar'; render(); try { window.scrollTo({ top: 0 }); } catch (e) {} };
window.openArabicAt = function(k){
  openArabic();
  try {
    if (k === 'lit' || k === 'qaw' || k === 'bal') vSec(k);
    else if (k === 'quiz') arStart({ t: 'all' });
    else if (k === 'wrong') arStart({ t: 'wrong' });
  } catch (e) {}
};
window.renderArabic = function(stage){
  AR.el = stage;
  stage.onclick = onClick;
  stage.oninput = onInput;
  if (AR.s === 'choose') vChoose();
  else if (AR.s === 'home' && AR.sec) vSec(AR.sec);
  else if (AR.s === 'read' && AR.lesson) vRead(AR.lesson);
  else if (AR.s === 'quiz') vQuiz();
  else if (AR.s === 'end') vEnd();
  else if (AR.s === 'search') vSearch();
  else vChoose();
};
window.arStat = arStat;
window.__AR = { data: D, lessons: ALL, qs: QS, stat: arStat, store: ARM, ls: secLessons, secs: SECS };
})();
