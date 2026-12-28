/* Jib El BAC — تدريب الكتابة (writing drill) */

// ============================================================
//  WRITING DRILL
// ============================================================
function hintText(t, n){
  let shown = 0;
  return Array.from(t.en).map(ch=>{
    if(/[\s\-'’]/.test(ch)) return ch === ' ' ? '  ' : ch;
    if(shown < n){ shown++; return ch; }
    return '_';
  }).join(' ');
}
function renderDrill(el){
  const S = ST.drill, terms = S.list;
  if(!terms.length) return emptyMsg(el);
  if(S.i >= terms.length){
    return finishScreen(el, { label:'✍️ نتيجة الكتابة', score:S.score, total:terms.length, bestKey:'drill',
      buttons:[{ label:'🔄 إعادة', cls:'primary', fn:()=>{ ST.drill = { list:smartOrder(ST.set.terms), i:0, score:0, streak:0, locked:false, missed:false, hint:0 }; render(); } }] });
  }
  const t = terms[S.i], L = LANGS[t.lang];
  S.locked = false; S.missed = false; S.hint = 0;
  el.innerHTML = `
    <div class="drill-prompt"><div class="label">✍️ اكتب المصطلح ${t.lang==='fr'?'بالفرنسية':'بالإنجليزية'}</div><div class="word">${esc(t.ar)}</div></div>
    <div class="hint-line" id="hintLine" aria-live="polite"></div>
    <input type="text" class="drill-input" id="drillInput" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="${t.lang==='fr'?'écrivez ici...':'type here...'}" aria-label="الإجابة">
    <div class="drill-feedback" id="drillFeedback"></div>
    <div class="drill-actions">
      <button type="button" class="btn primary" id="drillCheck">تحقق ✅</button>
      <button type="button" class="btn" id="drillHint">💡 تلميح</button>
      <button type="button" class="btn" id="drillSkip">تخطي ⏭</button>
    </div>
    ${t.lang==='fr' ? '<div class="small-note">ℹ️ الأحرف المشدّدة (é è ç) والأداة (le / la / les) اختيارية</div>' : ''}
    <div class="meta-bar"><span>SCORE: <b id="dScore">${S.score}</b></span><span>STREAK: <b id="dStreak">${S.streak}</b></span><span>${S.i+1} / ${terms.length}</span></div>`;
  const input = $('#drillInput'), fb = $('#drillFeedback'), checkBtn = $('#drillCheck'), skipBtn = $('#drillSkip'), hintBtn = $('#drillHint');
  input.focus();
  const next = ()=>{ S.i++; render(); };
  function check(){
    if(S.locked){ next(); return; }
    const val = input.value.trim();
    if(!val){ fb.textContent = '✏️ اكتب الإجابة أولاً'; return; }
    if(isCorrectAnswer(t, val)){
      S.locked = true; input.classList.remove('wrong'); input.classList.add('correct','pop-fx');
      if(!S.missed){ answer(t, true, 'drill'); S.score++; S.streak++; fb.innerHTML = `✅ ${cheer()} ${speakBtn(t.en, t.lang)}${LAST_NEAR ? '<br><small>👌 قريب جدًا، الكتابة الصحيحة: <b>'+esc(LAST_NEAR)+'</b></small>' : ''}`; }
      else { fb.innerHTML = `✅ أحسنت، تذكّرها! ${speakBtn(t.en, t.lang)}`; }
      $('#dScore').textContent = S.score; $('#dStreak').textContent = S.streak;
      checkBtn.textContent = 'التالي ▶'; hintBtn.style.display = 'none'; skipBtn.style.display = 'none';
    } else {
      if(!S.missed){ S.missed = true; answer(t, false, 'drill', val); S.streak = 0; $('#dStreak').textContent = 0; }
      input.classList.add('wrong','shake-fx');
      const alts = [...acceptedAnswers(t)].filter(x=>x !== frNorm(t.en) && x !== norm(t.en) && x !== stripArticle(frNorm(t.en))).slice(0,3).join(' أو ');
      fb.innerHTML = `❌ الجواب الصحيح: <span class="answer">${esc(t.en)}</span> ${speakBtn(t.en, t.lang)} ${alts ? '· ('+esc(alts)+')' : ''}<br><small>اكتبه للمتابعة 👇</small>`;
      setTimeout(()=>{ input.classList.remove('wrong','shake-fx'); input.value = ''; input.focus(); }, 900);
    }
  }
  checkBtn.onclick = check;
  hintBtn.onclick = ()=>{ S.hint = Math.min(t.en.length, S.hint+1); $('#hintLine').textContent = hintText(t, S.hint); input.focus(); };
  skipBtn.onclick = ()=>{ if(!S.missed){ answer(t, false, 'drill', ''); S.streak = 0; } next(); };
  input.addEventListener('keydown', e=>{ if(e.key === 'Enter') check(); });
}

// ============================================================
//  QUIZ
// ============================================================
