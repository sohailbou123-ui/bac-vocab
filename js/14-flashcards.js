/* Jib El BAC — البطاقات (flashcards) */

// ============================================================
//  FLASHCARDS
// ============================================================
function renderFlash(el){
  const S = ST.flash, terms = S.list;
  if(!terms.length) return emptyMsg(el);
  if(S.i >= terms.length){
    const total = S.known.length + S.review.length;
    return finishScreen(el, {
      label:'📊 جلسة البطاقات', score:S.known.length, total, bestKey:'flash',
      bigText:`✅ ${S.known.length} / ${total}`,
      extra:`<div class="sub">معروفة: ${S.known.length} · للمراجعة: ${S.review.length}</div>`,
      buttons:[
        ...(S.review.length ? [{ label:'🔁 راجع الصعبة فقط', cls:'primary', fn:()=>{ ST.flash = { list:S.review.slice(), i:0, flipped:false, known:[], review:[] }; render(); } }] : []),
        { label:'🔄 إعادة الكل', fn:()=>{ ST.flash = { list:smartOrder(ST.set.terms), i:0, flipped:false, known:[], review:[] }; render(); } }
      ]
    });
  }
  const t = terms[S.i], L = LANGS[t.lang], dir = meta.settings.flashDir;
  const foreign = `<div class="label">${L.flag} ${L.name}</div><div class="term-en ${t.lang==='fr'?'fr':''}">${esc(t.en)}</div>`;
  const arabic = `<div class="label">ع ARABIC</div><div class="term-ar">${esc(t.ar)}</div>${t.easyEn ? `<div class="ex">${esc(t.easyEn)}<small>${esc(t.easyAr)}</small></div>` : ''}`;
  const frontHTML = dir === 'fa' ? foreign : arabic.replace(/<div class="ex">[\s\S]*<\/small><\/div>/,'');
  const backHTML = dir === 'fa' ? arabic : foreign;
  el.innerHTML = `
    <div class="mode-head"><span class="fc-progress" style="margin:0">📇 ${S.i+1} / ${terms.length} · معروفة: ${S.known.length} · للمراجعة: ${S.review.length}</span>
      <button type="button" class="dir-toggle" id="flashDir">${dir==='fa'?'🔄 أجنبي ← عربي':'🔄 عربي ← أجنبي'}</button></div>
    <div class="bar blue fc-progress-bar"><i style="width:${Math.round(S.i/terms.length*100)}%"></i></div>
    <div class="fc-audio">${speakBtn(t.en, t.lang, 'lg')} ${favBtn(t)} <span>استمع · أضف للمفضلة</span></div>
    <div class="flip-card ${S.flipped?'flipped':''}" id="flipCard" role="button" tabindex="0" aria-label="اقلب البطاقة">
      <div class="flip-inner">
        <div class="face front">${frontHTML}<div class="hint">👆 اضغط للقلب (Space)</div></div>
        <div class="face back">${backHTML}<div class="hint" style="font-size:11px;">← أعرفها  |  مراجعة →</div></div>
      </div>
    </div>
    <div class="fc-controls">
      <button type="button" class="btn good" id="fcKnown">✅ أعرفها</button>
      <button type="button" class="btn bad" id="fcReview">🔁 مراجعة</button>
    </div>`;
  const card = $('#flipCard');
  const flip = ()=>{ S.flipped = !S.flipped; card.classList.toggle('flipped', S.flipped); };
  card.addEventListener('click', flip);
  card.addEventListener('keydown', e=>{ if(e.key==='Enter'){ e.preventDefault(); flip(); } });
  $('#fcKnown').onclick = ()=>{ answer(t, true, 'flash'); S.known.push(t); S.i++; S.flipped = false; showFloatingFeedback('✅ أعرفها!', 'good'); render(); };
  $('#fcReview').onclick = ()=>{ answer(t, false, 'flash'); S.review.push(t); S.i++; S.flipped = false; showFloatingFeedback('🔁 للمراجعة', 'bad'); render(); };
  $('#flashDir').onclick = ()=>{ meta.settings.flashDir = dir==='fa' ? 'af' : 'fa'; saveMeta(); S.flipped = false; render(); };
}
