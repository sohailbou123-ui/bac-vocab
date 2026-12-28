/* Jib El BAC — التحدي الموقوت (challenge) */

// ============================================================
//  CHALLENGE (timed)
// ============================================================
function renderChallenge(el){
  const S = ST.chal, terms = S.list;
  if(!terms.length) return emptyMsg(el);
  if(S.i >= terms.length){
    const pct = terms.length ? Math.round(S.score/terms.length*100) : 0;
    return finishScreen(el, { label:'⚡ نتيجة التحدي', score:S.score, total:terms.length, bestKey:'challenge',
      extra:`<div class="badge">${pct>=80?'🏆 خبير!':pct>=50?'🥈 جيد':'🔄 حاول مرة أخرى'}</div>`,
      buttons:[{ label:'🔄 إعادة', cls:'primary', fn:()=>{ ST.chal = { list:smartOrder(ST.set.terms), i:0, score:0, locked:false, left:0 }; render(); } }] });
  }
  const t = terms[S.i], dir = meta.settings.quizDir, opts = optionsFor(t);
  const totalMs = (meta.settings.chalSeconds || 4) * 1000;
  S.locked = false; S.left = totalMs;
  el.innerHTML = `
    <div class="chal-topbar"><span>⚡ CHALLENGE · ${meta.settings.chalSeconds}s</span><span>SCORE: <b>${S.score}</b> / ${S.i}</span></div>
    <div class="chal-timer-track"><div class="chal-timer-fill" id="chalFill"></div></div>
    <div class="chal-prompt">${promptHTML(t, dir, '', '⏱ اختر بسرعة!').replace('class="word"','class="word"')}</div>
    <div class="chal-options" id="chalOpts">
      ${opts.map(o=>`<div class="chal-opt${dir==='toArabic'?' ar':''}" role="button" tabindex="0" data-k="${esc(o.key)}">${esc(dir==='toForeign' ? o.en : o.ar)}</div>`).join('')}
    </div>
    <div class="chal-timeout-msg" id="chalMsg"></div>
    <div class="meta-bar"><span>${dirLabel().replace('🔁','')}</span><span>${S.i+1} / ${terms.length}</span></div>`;
  const fill = $('#chalFill');
  function lock(chosenKey){
    if(S.locked) return;
    S.locked = true; stopTimers();
    $$('.chal-opt', el).forEach(o=>{ o.classList.add('locked'); if(o.dataset.k === t.key) o.classList.add('correct'); });
    if(chosenKey === t.key){ answer(t, true, 'challenge'); S.score++; showFloatingFeedback('✅ '+cheer(), 'good'); }
    else if(chosenKey === null){ answer(t, false, 'challenge', ''); $('#chalMsg').textContent = '⏱ انتهى الوقت!'; showFloatingFeedback('⏱ انتهى الوقت!', 'bad'); }
    else {
      answer(t, false, 'challenge', dir==='toForeign' ? TERM_BY_KEY[chosenKey].en : TERM_BY_KEY[chosenKey].ar);
      const w = $(`.chal-opt[data-k="${CSS.escape(chosenKey)}"]`, el); if(w) w.classList.add('wrong');
      showFloatingFeedback('❌ الجواب: '+(dir==='toForeign' ? t.en : t.ar), 'bad');
    }
    setTimeout(()=>{ if(ST.view==='study' && ST.mode==='challenge'){ S.i++; render(); } }, 700);
  }
  chalTimer = setInterval(()=>{
    S.left -= 50;
    const pct = Math.max(0, S.left/totalMs*100);
    fill.style.width = pct+'%';
    if(pct < 30) fill.classList.add('urgent');
    if(S.left <= 0) lock(null);
  }, 50);
  $$('.chal-opt', el).forEach(o=>{
    o.addEventListener('click', ()=>lock(o.dataset.k));
    o.addEventListener('keydown', e=>{ if(e.key==='Enter' || e.key===' '){ e.preventDefault(); lock(o.dataset.k); } });
  });
}
