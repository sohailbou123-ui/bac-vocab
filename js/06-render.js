/* Jib El BAC — المنسّق: render، شريط الوحدة، التبويبات */

// ============================================================
//  RENDER ORCHESTRATOR
// ============================================================
function renderNav(){
  const nav = $('#mainNav'); if(!nav) return;
  if((!curLang() && ST.view !== 'study') || ST.view === 'welcome' || ST.view === 'hist' || ST.view === 'sharia' || ST.view === 'geo' || ST.view === 'ar' || ST.view === 'philo'){ nav.innerHTML = ''; nav.style.display = 'none'; return; }
  nav.style.display = '';
  const L = curLang(), due = dueTerms().length;
  const items = [
    ['home','🏠','الرئيسية',0],
    ['review','🔁','مراجعتي',due],
    ['stats','📊','تقدّمي',0],
    ['lang', L ? flagHTML(L, 14) : '🌍', L ? (L==='fr' ? 'Français' : 'English') + ' ⇄' : 'اللغة', 0]
  ];
  nav.innerHTML = items.map(([id,ico,label,n])=>
    `<button type="button" class="nav-btn${id==='lang'?' lang':''}${ST.view===id?' active':''}" data-view="${id}">${ico} <span class="lbl">${label}</span><span class="n${n?'':' zero'}">${n}</span></button>`).join('');
  on('.nav-btn', e=>{ const v = e.currentTarget.dataset.view; if(v === 'lang'){ go('welcome'); } else go(v); }, nav);
}

function render(){
  stopTimers();
  document.body.setAttribute('data-view', ST.view);
  document.body.classList.toggle('pick-lang', !curLang() && ST.view !== 'study');
  renderNav();
  const stage = $('#stage'), bar = $('#unitBar'), tabs = $('#tabs');
  const k = ST.view + '|' + ST.mode + '|' + (ST.set ? ST.set.id : '');
  const changed = k !== ST._k; ST._k = k;
  if(ST.view === 'study' && ST.set){
    stage.className = 'stage';
    buildUnitBar(bar); buildTabs(tabs);
    renderMode(stage);
  } else {
    bar.style.display = 'none'; bar.innerHTML = ''; tabs.style.display = 'none'; tabs.innerHTML = '';
    stage.className = '';
    if(ST.view === 'welcome'){ renderWelcome(stage); if(changed) stage.classList.add('view'); return; }
    if(ST.view === 'hist'){ renderHistory(stage); const ub0 = $('.byline b'); if(ub0) ub0.textContent = '3 وحدات'; if(changed) stage.classList.add('view'); return; }
    if(ST.view === 'sharia'){ renderSharia(stage); const ub1 = $('.byline b'); if(ub1) ub1.textContent = (window.shariaStat ? window.shariaStat().quizzes : 18) + ' كويزًا'; if(changed) stage.classList.add('view'); return; }
    if(ST.view === 'geo'){ if(window.renderGeo) renderGeo(stage); const ubg = $('.byline b'); if(ubg) ubg.textContent = '3 وحدات'; if(changed) stage.classList.add('view'); return; }
    if(ST.view === 'ar'){ if(window.renderArabic) renderArabic(stage); const uba = $('.byline b'); if(uba) uba.textContent = '3 أقسام'; if(changed) stage.classList.add('view'); return; }
    if(ST.view === 'philo'){ if(window.renderPhilosophy) renderPhilosophy(stage); const ubp = $('.byline b'); if(ubp) ubp.textContent = (window.phStat ? window.phStat().quizzes : 11) + ' كويزًا'; if(changed) stage.classList.add('view'); return; }
    const fn = curLang() ? ({ home:renderHome, review:renderReview, stats:renderStats, settings:renderSettings }[ST.view] || renderHome) : renderLangPicker;
    fn(stage);
  }
  const ub = $('.byline b'); if(ub){ const n = curLang() ? langUnitIds().length : Object.keys(UNITS).length; ub.textContent = n + (n === 1 ? ' وحدة' : ' وحدات'); }
  if(changed) stage.classList.add('view');
}
function renderMode(el){
  let m = ST.mode;
  if(MODES.find(x=>x.id===m).s && !setHasSentences(ST.set)){ m = ST.mode = 'flash'; }
  ({ menu:renderMenu, flash:renderFlash, list:renderList, match:renderMatch, drill:renderDrill, voice:renderVoice, quiz:renderQuiz, challenge:renderChallenge, sentences:renderSentences, 'sentences-hard':renderSentences }[m])(el);
}
function buildUnitBar(bar){
  const set = ST.set, terms = set.terms, mp = masteryPct(terms);
  const due = terms.filter(isDue).length, nw = terms.filter(isNew).length, wk = terms.filter(isWeak).length;
  bar.style.display = 'flex';
  bar.innerHTML = `
    <div class="unitBar-top">
      <span class="cur">${set.icon} <b>${esc(set.title)}</b> <span class="cur-ar">${esc(set.titleAr)}</span></span>
      <button type="button" id="backBtn">${ST.mode==='menu' ? '↩ الرئيسية' : '↩ كل الأوضاع'}</button>
    </div>
    <div class="bar" title="الإتقان"><i style="width:${mp}%"></i></div>
    <div class="unit-progress">
      <span>📈 متقن <b>${mp}%</b></span><span>🆕 جديدة <b>${nw}</b></span><span>⏰ مستحقة <b>${due}</b></span><span>🎯 ضعيفة <b>${wk}</b></span><span>📚 <b>${terms.length}</b></span>
    </div>`;
  $('#backBtn').onclick = ()=>{ if(ST.mode === 'menu') leaveSet(); else { ST.mode = 'menu'; render(); window.scrollTo({ top:0 }); } };
}
function buildTabs(tabs){
  if(ST.mode === 'menu'){ tabs.style.display = 'none'; tabs.innerHTML = ''; return; }
  const modes = MODES.filter(m=>!m.s || setHasSentences(ST.set));
  tabs.style.display = 'flex';
  tabs.innerHTML = modes.map(m=>`<button type="button" class="tab${ST.mode===m.id?' active':''}" data-mode="${m.id}">${m.label}</button>`).join('');
  on('.tab', e=>{ ST.mode = e.currentTarget.dataset.mode; render(); }, tabs);
}
