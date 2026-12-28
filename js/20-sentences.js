/* Jib El BAC — تدريب الجمل (sentences) */

// ============================================================
//  SENTENCES (easy + challenge) — English units only
// ============================================================
function renderSentences(el){
  const terms = ST.set.terms, isHard = ST.mode === 'sentences-hard';
  const S = isHard ? ST.sentHard : ST.sent;
  if(!terms.length) return emptyMsg(el);
  if(S.i >= terms.length){
    return finishScreen(el, { label: isHard ? '🔥 نتيجة الجُمل الصعبة' : '📝 نتيجة الجُمل', score:S.score, total:terms.length, bestKey: isHard ? 'sentencesHard' : 'sentences',
      buttons:[{ label:'🔄 إعادة', cls:'primary', fn:()=>{ const n = { list:smartOrder(ST.set.terms), i:0, score:0, streak:0, locked:false, missed:false }; if(isHard) ST.sentHard = n; else ST.sent = n; render(); } }] });
  }
  const t = S.list[S.i];
  S.locked = false; S.missed = false;
  const sentenceEn = isHard ? t.challengeEn : t.easyEn, sentenceAr = isHard ? t.challengeAr : t.easyAr;
  el.innerHTML = `
    <div class="drill-prompt">
      <div class="label">${isHard ? '🔥 جملة صعبة' : '📝 جملة عادية'}</div>
      <div class="word" style="font-size:24px;color:var(--ink);">${esc(sentenceAr)}</div>
      <div style="font-size:13px;color:var(--ink-faint);margin-top:8px;font-family:'Tajawal',sans-serif;">💡 اكتب الجملة بالإنجليزي (بأسلوبك) واستخدم: <b style="color:var(--blue);font-family:'Plus Jakarta Sans','Tajawal',sans-serif;direction:ltr;unicode-bidi:isolate">${esc(t.en)}</b></div>
    </div>
    <textarea class="drill-input" id="sentInput" rows="3" style="resize:vertical;font-size:15px;direction:ltr;text-align:left;padding:12px;" placeholder="Write the sentence in English..." aria-label="الجملة"></textarea>
    <div class="drill-feedback" id="sentFeedback"></div>
    <div class="drill-actions"><button type="button" class="btn primary" id="sentCheck">تحقق ✅</button><button type="button" class="btn" id="sentSkip">تخطي ⏭</button></div>
    <div class="meta-bar"><span>SCORE: <b id="sScore">${S.score}</b></span><span>STREAK: <b id="sStreak">${S.streak}</b></span><span>${S.i+1} / ${terms.length}</span></div>`;
  const input = $('#sentInput'), fb = $('#sentFeedback'), checkBtn = $('#sentCheck'), skipBtn = $('#sentSkip');
  input.focus();
  const next = ()=>{ S.i++; render(); };
  skipBtn.onclick = ()=>{ if(!S.missed) answer(t, false, ST.mode, ''); S.streak = 0; next(); };
  const keywords = sentenceEn.toLowerCase().replace(/[.,!?;:"]/g,'').split(/\s+/).filter(w=>w.length>2 && !STOPWORDS.has(w));
  function checkSentence(){
    if(S.locked){ next(); return; }
    const val = input.value.trim();
    if(!val){ fb.textContent = '✏️ اكتب الجملة أولاً'; return; }
    const userWords = val.toLowerCase().replace(/[.,!?;:"]/g,'').split(/\s+/);
    const hasTarget = containsTerm(val, t);
    let matched = 0;
    keywords.forEach(kw=>{ if(userWords.some(w=>w===kw || (SYNONYMS[kw]||[]).some(s=>w===norm(s)))) matched++; });
    const pct = keywords.length ? Math.round(matched/keywords.length*100) : 100;
    if(hasTarget && pct >= 50){
      S.locked = true;
      if(!S.missed){ answer(t, true, ST.mode); S.score++; S.streak++; }
      fb.innerHTML = `✅ ${cheer()} (${pct}% تطابق) ${speakBtn(sentenceEn, 'en')}`;
      $('#sScore').textContent = S.score; $('#sStreak').textContent = S.streak;
      checkBtn.textContent = 'التالي ▶'; skipBtn.style.display = 'none';
    } else if(hasTarget && pct >= 30){
      S.locked = true;
      if(!S.missed){ answer(t, false, ST.mode, val); }
      S.streak = 0; $('#sStreak').textContent = 0;
      fb.innerHTML = `⚠️ شبه صحيح (${pct}%) — الجواب النموذجي:<br><span class="answer">${esc(sentenceEn)}</span> ${speakBtn(sentenceEn, 'en')}`;
      checkBtn.textContent = 'التالي ▶'; skipBtn.style.display = 'none';
    } else {
      if(!S.missed){ S.missed = true; answer(t, false, ST.mode, val); }
      S.streak = 0; $('#sStreak').textContent = 0;
      fb.innerHTML = (hasTarget ? '❌ الجواب النموذجي:' : `❌ المصطلح "${esc(t.en)}" غير موجود!`) + `<br><span class="answer">${esc(sentenceEn)}</span> ${speakBtn(sentenceEn, 'en')}`;
      input.classList.add('wrong','shake-fx');
      setTimeout(()=>{ input.classList.remove('wrong','shake-fx'); }, 900);
    }
  }
  checkBtn.onclick = checkSentence;
  input.addEventListener('keydown', e=>{ if(e.key === 'Enter' && !e.shiftKey){ e.preventDefault(); checkSentence(); } });
}
