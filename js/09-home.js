/* Jib El BAC — لوحة الصفحة الرئيسية (home) */

// ============================================================
//  HOME (dashboard)
// ============================================================
function ring(p){ return `<div class="ring" style="--p:${p}"><span>${p}%</span></div>`; }

function vtGreet(){ const h=new Date().getHours(); return h<5?"ليلة موفقة 🌙":h<12?"صباح الخير ☀️":h<17?"نهارك سعيد 🌤️":h<21?"مساء الخير 🌇":"ليلة موفقة 🌙"; }
function renderHome(el){
  const streak = calcStreak(), daily = getDailyTerms(), wotd = daily[0], dueList = dueTerms();
  const last = meta.last && UNITS[meta.last.id] ? meta.last : null;
  const mins = Math.max(2, Math.round(daily.length*0.5));
  let unitNo = 0;
  const unitCards = langUnitIds().map(id=>UNITS[id]).map(u=>{
    const mp = masteryPct(u.terms);
    const isRev = u.id === 'review';
    const lbl = isRev ? 'المراجعة' : 'الوحدة ' + (++unitNo);
    return `<div class="hb-unit${isRev?' rev':''}" role="button" tabindex="0" data-key="${u.id}" aria-label="${esc(lbl)}: ${esc(u.title)} (${esc(u.titleAr)})" title="${esc(u.titleAr)}">
      <span class="go" aria-hidden="true">‹</span>
      <div class="ic" aria-hidden="true">${u.icon}</div>
      <div class="nm">${esc(lbl)}</div>
      <div class="tt" dir="ltr" lang="${u.lang}">${esc(u.title)}</div>
      ${u.tag ? `<span class="hb-tag">${esc(u.tag)}</span>` : ''}
      <div class="hb-bar"><i style="width:${mp}%"></i></div>
      <div class="pc">${mp}%</div>
    </div>`; }).join('');
  const revNote = (curLang()==='en') ? `<p class="hb-note">ℹ️ <b>ملاحظة:</b> وضع <b>Final Review</b> يجمع مصطلحات كل الوحدات ما عدا وحدة <b>Ancient Civilizations</b> (الأهرامات)، لأنها خاصة بالأدبيين.</p>` : '';
  const allP = masteryPct(poolTerms());
  const lvl = allP>=85 ? ['💎','المستوى الماسي'] : allP>=60 ? ['⭐','المستوى الذهبي'] : allP>=40 ? ['🥈','المستوى الفضي'] : allP>=20 ? ['🥉','المستوى البرونزي'] : ['🌱','المستوى المبتدئ'];
  const wotdHTML = wotd ? `
    <div class="sec-title">✨ كلمة اليوم</div>
    <div class="card wotd">
      <div class="w-term"><span>${esc(wotd.en)}</span>${speakBtn(wotd.en, wotd.lang)}${favBtn(wotd)}</div>
      <div class="w-ar">${esc(wotd.ar)}</div>
      ${wotd.easyEn ? `<div class="w-ex">${esc(wotd.easyEn)}</div><div class="w-ex-ar">${esc(wotd.easyAr)}</div>` : ''}
    </div>` : '';
  el.innerHTML = `
    <div class="hb-home">
    ${storageOK ? '' : '<div class="notice">⚠️ المتصفح يمنع حفظ البيانات (وضع التصفح الخاص غالبًا)، لن يُحفظ تقدمك بعد إغلاق الصفحة.</div>'}
    <section class="hb-banner">
      <div class="hb-in">
        <h2>مرحبا بك في <span class="en">Jib El BAC</span></h2>
        <svg class="hb-swoosh" viewBox="0 0 150 10" aria-hidden="true"><path d="M2 7 C 40 1, 95 1, 148 6" fill="none" stroke="#b9975b" stroke-width="2.4" stroke-linecap="round"/></svg>
        <p>طريقك نحو التفوق في البكالوريا!</p>
        <button type="button" class="hb-cta" id="hbStart" style="margin-top:14px">▶ ${last ? 'تابع المراجعة' : 'ابدأ المراجعة'}</button>
      </div>
    </section>
    <section class="hb-stats" aria-label="تقدمك">
      <div class="hb-st"><span class="ico"><span class="${streak?'flame':''}">🔥</span></span><div class="tx"><span class="lb">أيام متتالية</span><span class="vl">${streak}</span></div></div>
      <div class="hb-st pg"><div class="tx"><span class="lb">نسبة التقدم</span><div class="row"><div class="hb-bar"><i style="width:${allP}%"></i></div><b>${allP}%</b></div></div></div>
      <div class="hb-st lv"><span class="ico">🏆</span><div class="tx"><span class="lb">مستواك الحالي</span><span class="vl">${lvl[1]} ${lvl[0]}</span></div></div>
    </section>
    ${dueList.length ? `<button type="button" class="due-banner" id="dueBanner"><span class="ico">⏰</span><b>عندك ${dueList.length} كلمة تحتاج مراجعة الآن</b><em>راجعها ←</em></button>` : ''}
    <div class="hb-sec" id="hbUnitsHead"><b>📖 الوحدات الدراسية</b><small>اختر الوحدة التي تريد مراجعتها</small></div>
    <div class="hb-units" id="hbUnits">${unitCards}</div>
    ${revNote}
    <div class="hb-two">
      <div class="hb-act">
        <h3>🗂️ ممارسة المفردات</h3>
        <p>تعلّم كلمات جديدة بسهولة</p>
        <button type="button" class="hb-cta" id="hbVocab">← ابدأ الآن</button>
        <svg class="art" viewBox="0 0 128 128" aria-hidden="true"><rect x="14" y="26" width="64" height="82" rx="9" fill="#6b5436" transform="rotate(-12 46 67)"/><rect x="30" y="22" width="70" height="88" rx="10" fill="#8a6f4a" transform="rotate(-4 65 66)"/><rect x="40" y="26" width="72" height="88" rx="10" fill="#f7f1e1" stroke="#d8c9a6" stroke-width="2"/><text x="76" y="86" text-anchor="middle" font-family="Plus Jakarta Sans,sans-serif" font-weight="800" font-size="38" fill="#3b3a2e">Aa</text><path d="M112 14l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#e0b458"/><path d="M12 96l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#e0b458"/></svg>
      </div>
      <div class="hb-act alt">
        <h3>⚡ التحديات اليومية</h3>
        <p>اختبر معلوماتك في تحدٍّ سريع وممتع</p>
        <button type="button" class="hb-cta" id="hbChal">🎮 ابدأ التحدي</button>
        <svg class="art" viewBox="0 0 128 128" aria-hidden="true"><defs><linearGradient id="hbg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e8c77a"/><stop offset="1" stop-color="#9a7430"/></linearGradient></defs><rect x="54" y="6" width="20" height="9" rx="3" fill="url(#hbg1)"/><circle cx="64" cy="70" r="50" fill="url(#hbg1)"/><circle cx="64" cy="70" r="43" fill="#f7f1e1"/><g stroke="#8a6a2c" stroke-width="2.4" stroke-linecap="round"><path d="M64 33v8M64 99v8M27 70h8M93 70h8"/></g><path d="M64 70V45" stroke="#3b3a2e" stroke-width="3.4" stroke-linecap="round"/><path d="M64 70l17 10" stroke="#3b3a2e" stroke-width="3.4" stroke-linecap="round"/><circle cx="64" cy="70" r="4.5" fill="#8a6a2c"/><path d="M14 22l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#e0b458"/><path d="M112 40l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#e0b458"/></svg>
      </div>
    </div>
    ${wotdHTML}
    </div>`;
  $('#hbStart').onclick = ()=>{ if(last) openSet(UNITS[last.id], last.mode); else { const t = $('#hbUnitsHead'); if(t) t.scrollIntoView({behavior:'smooth', block:'start'}); } };
  $('#hbVocab').onclick = ()=>openSet(makeSet('daily','🗂️','Vocabulary Practice','ممارسة المفردات', curLang()==='fr' ? seededShuffle(poolTerms(), Math.random) : daily), 'flash');
  $('#hbChal').onclick = ()=>openSet(makeSet('daily','⚡','Daily Challenge','التحدي اليومي', curLang()==='fr' ? seededShuffle(poolTerms(), Math.random) : daily), 'challenge');
  if(dueList.length) $('#dueBanner').onclick = ()=>openSet(makeSet('due','⏰','Due for Review','مراجعة مستحقة', smartOrder(dueList).slice(0,40)), 'flash');
  $$('.hb-unit', el).forEach(c=>{
    const open = ()=>openSet(UNITS[c.dataset.key], 'menu');
    c.addEventListener('click', open);
    c.addEventListener('keydown', e=>{ if(e.key==='Enter' || e.key===' '){ e.preventDefault(); open(); } });
  });
}
