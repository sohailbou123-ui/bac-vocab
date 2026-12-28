/* Jib El BAC — مراجعتي: المستحقة، النقائص، الأخطاء، المفضلة */

// ============================================================
//  REVIEW (مراجعتي): المستحقة · النقائص · الأخطاء · المفضلة
// ============================================================
function renderDue(el){
  const list = smartOrder(dueTerms());
  const head = `<div class="sec-title">⏰ مستحقة للمراجعة <small>كلمات حان وقت مراجعتها</small></div>`;
  if(!list.length){ el.innerHTML = head + `<div class="card empty"><span class="big-ico">✅</span>ما عندك كلمات مستحقة الآن. تدرّب على وحدة وراح تظهر هنا الكلمات عند موعد مراجعتها.</div>`; return; }
  el.innerHTML = head + `<div class="card"><b style="font-family:Tajawal">${list.length} كلمة</b>${practiceButtons()}</div><div class="list-wrap">${list.slice(0,120).map(t=>rowHTML(t)).join('')}</div>`;
  wirePractice(el, ()=>makeSet('due','⏰','Due for Review','مراجعة مستحقة', list.slice(0,40), 'review'));
}
function renderReview(el){
  const tabs = [['due','⏰','مستحقة',dueTerms().length],['weak','🎯','النقائص',weakTerms().length],['mistakes','❌','الأخطاء',mistakeTerms().length],['favs','⭐','المفضلة',favTerms().length]];
  if(!tabs.some(t=>t[0]===ST.rtab)) ST.rtab = 'due';
  el.innerHTML = `
    <div class="page-head"><h2>🔁 مراجعتي</h2><p>كل ما يحتاج مراجعة في مكان واحد</p></div>
    <div class="subtabs" role="tablist">${tabs.map(([id,ico,l,n])=>`<button type="button" class="subtab${ST.rtab===id?' active':''}" data-t="${id}" role="tab">${ico} ${l}${n?` <span class="n">${n}</span>`:''}</button>`).join('')}</div>
    <div id="reviewBody"></div>`;
  on('.subtab', e=>{ ST.rtab = e.currentTarget.dataset.t; render(); }, el);
  ({ due:renderDue, weak:renderWeak, mistakes:renderMistakes, favs:renderFavs }[ST.rtab])($('#reviewBody'));
}

// ============================================================
//  SHARED ROW + PRACTICE BUTTONS (weak / mistakes / favs)
// ============================================================
function rowHTML(t, extra){
  const w = wp(t), bx = w ? w.box : 0;
  return `<div class="term-row">
    <span class="box-dot b${bx}" title="الصندوق ${bx}"></span>
    <span class="src" title="${esc(UNITS[t.src].titleAr)}">${UNITS[t.src].icon}</span>
    <span class="term-row-en">${esc(t.en)}</span>
    <span class="term-row-ar">${esc(t.ar)}</span>
    ${extra||''}${favBtn(t)}${speakBtn(t.en, t.lang)}
  </div>`;
}
function practiceButtons(){
  return `<div class="act-grid">
    <button type="button" class="act-btn primary" data-m="flash">📚 بطاقات</button>
    <button type="button" class="act-btn" data-m="quiz">🎯 كويز</button>
    <button type="button" class="act-btn" data-m="drill">✍️ كتابة</button>
    <button type="button" class="act-btn" data-m="match">🃏 مطابقة</button>
  </div>`;
}
function wirePractice(el, getSet){ on('[data-m]', e=>openSet(getSet(), e.currentTarget.dataset.m), el); }

// ============================================================
//  WEAK WORDS (النقائص)
// ============================================================
function renderWeak(el){
  const list = weakTerms();
  const attempted = poolTerms().filter(t=>!isNew(t)).length;
  // دقة كل وحدة
  const unitAcc = langBaseIds().map(id=>{
    let c = 0, w = 0; UNITS[id].terms.forEach(t=>{ const p = wp(t); if(p){ c += p.correct||0; w += p.wrong||0; } });
    return { u:UNITS[id], n:c+w, acc:(c+w) ? Math.round(c/(c+w)*100) : null };
  }).filter(x=>x.acc !== null).sort((a,b)=>a.acc-b.acc);
  let html = `<div class="sec-title">🎯 النقائص <small>الكلمات اللي تغلط فيها أكثر — تظهر هنا تلقائيًا</small></div>`;
  if(!list.length){
    html += `<div class="card empty"><span class="big-ico">${attempted?'🎉':'🌱'}</span>${attempted ? 'ما عندك نقائص حاليًا — استمر هكذا!' : 'ابدأ التدريب وراح تظهر هنا الكلمات الصعبة عليك.'}</div>`;
    el.innerHTML = html; return;
  }
  html += `<div class="card"><b style="font-family:Tajawal">${list.length} كلمة تحتاج مراجعة</b>${practiceButtons()}</div>`;
  if(unitAcc.length){
    html += `<div class="sec-title">📉 دقتك في كل وحدة</div><div class="card">${unitAcc.map(x=>
      `<div class="box-row"><span class="nm">${x.u.icon} <bdi dir="ltr">${esc(x.u.title)}</bdi></span><div class="bar ${x.acc<60?'pink':x.acc<80?'yellow':''}"><i style="width:${x.acc}%"></i></div><span class="v">${x.acc}%</span></div>`).join('')}</div>`;
  }
  html += `<div class="sec-title">📋 الكلمات <small>الأضعف أولاً</small></div><div class="list-wrap">${list.slice(0,150).map(t=>{
    const w = wp(t);
    return rowHTML(t, `<span class="chip bad">✗ ${w.wrong} · ${accuracyOf(t)}%</span>`);
  }).join('')}</div>`;
  el.innerHTML = html;
  wirePractice(el, ()=>makeSet('weak','🎯','My Weak Words','نقائصي', smartOrder(weakTerms()).slice(0,60), 'review'));
}

// ============================================================
//  MISTAKES (الأخطاء)
// ============================================================
function fmtTime(ms){ const d = new Date(ms); return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0'); }
function dayLabel(ms){
  const k = dayKey(new Date(ms)), t = new Date(); const y = new Date(); y.setDate(t.getDate()-1);
  if(k === dayKey(t)) return 'اليوم'; if(k === dayKey(y)) return 'أمس';
  const d = new Date(ms); return d.getDate()+'/'+(d.getMonth()+1)+'/'+d.getFullYear();
}
function renderMistakes(el){
  const log = meta.mistakes.filter(m=>TERM_BY_KEY[m.k]);
  let html = `<div class="sec-title">❌ سجل الأخطاء <small>آخر ${Math.min(log.length,80)} خطأ</small></div>`;
  if(!log.length){
    el.innerHTML = html + `<div class="card empty"><span class="big-ico">✨</span>ما عندك أخطاء مسجّلة بعد. كل إجابة غلط راح تنحفظ هنا مع وقتها وطريقة الإجابة.</div>`;
    return;
  }
  const counts = {}; log.forEach(m=>{ counts[m.k] = (counts[m.k]||0)+1; });
  html += `<div class="card"><b style="font-family:Tajawal">${mistakeTerms().length} كلمة مختلفة غلطت فيها</b>${practiceButtons()}
    <div class="btn-row"><button type="button" class="btn sm bad" id="clearMis">🗑 مسح السجل</button></div></div>`;
  let lastDay = '';
  log.slice(0,80).forEach(m=>{
    const t = TERM_BY_KEY[m.k], dl = dayLabel(m.t);
    if(dl !== lastDay){ html += `<div class="day-head">${dl}</div>`; lastDay = dl; }
    html += `<div class="mis-row">
      <span class="t">${fmtTime(m.t)}</span><span class="m" title="${esc(m.m)}">${MODE_ICON[m.m]||'•'}</span>
      <span class="en">${esc(t.en)}</span><span class="ar">${esc(t.ar)}</span>
      ${counts[m.k]>1 ? `<span class="chip bad">×${counts[m.k]}</span>` : ''}
      ${favBtn(t)}${speakBtn(t.en, t.lang)}
      ${m.g ? `<span class="given">${m.m==='voice'?'سمعتك تقول':'كتبت'}: <b>${esc(m.g)}</b></span>` : ''}
    </div>`;
  });
  el.innerHTML = html;
  wirePractice(el, ()=>makeSet('mistakes','❌','My Mistakes','أخطائي', smartOrder(mistakeTerms()).slice(0,40), 'review'));
  $('#clearMis').onclick = ()=>{ if(confirm('مسح سجل الأخطاء؟ (تقدّمك في الكلمات يبقى)')){ meta.mistakes = []; saveMeta(); render(); } };
}

// ============================================================
//  FAVORITES (المفضلة)
// ============================================================
function renderFavs(el){
  const list = favTerms();
  let html = `<div class="sec-title">⭐ المفضلة <small>اضغط ☆ على أي كلمة لإضافتها</small></div>`;
  if(!list.length){
    el.innerHTML = html + `<div class="card empty"><span class="big-ico">⭐</span>ما عندك كلمات مفضلة بعد. اضغط على النجمة ☆ في البطاقات أو القائمة لحفظ الكلمات المهمة.</div>`;
    return;
  }
  html += `<div class="card"><b style="font-family:Tajawal">${list.length} كلمة مفضلة</b>${practiceButtons()}</div><div class="list-wrap">${list.map(t=>rowHTML(t)).join('')}</div>`;
  el.innerHTML = html;
  wirePractice(el, ()=>makeSet('favs','⭐','Favorites','المفضلة', smartOrder(favTerms()), 'review'));
}
