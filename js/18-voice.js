/* Jib El BAC — وضع النطق (voice mode) */

// ============================================================
//  VOICE MODE (🎤 نطق) — التلميذ ينطق المصطلح والموقع يتحقق ويقيّم
// ============================================================
const VSR = window.SpeechRecognition || window.webkitSpeechRecognition;
function newVoiceState(terms){ return { list:smartOrder(terms || ST.set.terms), i:0, score:0, streak:0, locked:false, missed:false, hint:0, stars:[] }; }
function vLev(a, b){
  if(a === b) return 0;
  const m = a.length, n = b.length; if(!m) return n; if(!n) return m;
  let prev = Array.from({length:n+1}, (_,j)=>j);
  for(let i=1;i<=m;i++){
    const cur = [i];
    for(let j=1;j<=n;j++) cur[j] = Math.min(prev[j]+1, cur[j-1]+1, prev[j-1] + (a[i-1]===b[j-1] ? 0 : 1));
    prev = cur;
  }
  return prev[n];
}
function vClean(s){ return String(s).replace(/[.,!?;:"“”()¿¡…]/g,' ').replace(/\s+/g,' ').trim(); }
function vForms(lang, s){ const c = vClean(s); if(lang === 'fr'){ const n = frNorm(c); return [n, stripArticle(n)]; } return [norm(c)]; }
const _vOthers = {};
function vOthers(lang){
  if(!_vOthers[lang]){
    const m = new Map();
    (ALL_BY_LANG[lang]||[]).forEach(o=>{ vForms(lang, o.en).forEach(f=>{ if(!m.has(f)) m.set(f, new Set()); m.get(f).add(o.ar.trim()); }); });
    _vOthers[lang] = m;
  }
  return _vOthers[lang];
}
// يقارن ما سمعه المتصفح بالمصطلح (مع قبول فرق حرف واحد بسبب أخطاء التعرف مثل centred / centered)
function vSkel(s){
  let c = String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z]/g,'');
  c = c.replace(/ph/g,'f').replace(/ck/g,'k').replace(/c(?=[eiy])/g,'s').replace(/[cq]/g,'k').replace(/z/g,'s').replace(/x/g,'ks').replace(/y/g,'i').replace(/gh|h/g,'');
  return (c[0]||'') + c.slice(1).replace(/[aeiou]/g,'').replace(/(.)\1+/g,'$1');
}
function voiceJudge(t, alts){
  const acc = acceptedAnswers(t);
  for(const a of alts){ if(vForms(t.lang, a).some(f=>acc.has(f))) return { ok:true, near:false, heard:a }; }
  // قال الكلمة ضمن جملة (it's counterfeit / the dirt)
  for(const a of alts){ for(const f of vForms(t.lang, a)){ if(f.indexOf(' ') < 0) continue; const padded = ' '+f+' '; for(const x of acc){ if(x.length >= 4 && padded.indexOf(' '+x+' ') >= 0) return { ok:true, near:false, heard:a }; } } }
  const others = vOthers(t.lang), myAr = t.ar.trim(), accArr = [...acc];
  for(const a of alts){
    for(const f of vForms(t.lang, a)){
      if(f.length < 5) continue;
      const owners = others.get(f);
      if(owners && [...owners].some(x=>x !== myAr)) continue;   // هذه كلمة أخرى بالضبط، لا نقبلها
      if(t.lang !== 'fr'){ const sk = vSkel(f); if(sk.length >= 4) for(const x of accArr){ if(x.length < 5) continue; const sx = vSkel(x); if(sx === sk || (sk.length >= 6 && vLev(sx, sk) <= 1)) return { ok:true, near:true, heard:a }; } }   // نفس النطق تقريبًا (counter fit = counterfeit)
      for(const x of accArr){
        if(x.length < 5) continue;
        const lim = x.length >= 11 ? 2 : 1, fc = f.replace(/ /g,''), xc = x.replace(/ /g,'');
        if(Math.abs(xc.length - fc.length) <= lim && vLev(fc, xc) <= lim) return { ok:true, near:true, heard:a };
      }
    }
  }
  return { ok:false, near:false, heard:alts[0] || '' };
}
const V_ERR = {
  'not-allowed':'🔒 اسمح للموقع باستخدام الميكروفون من إعدادات المتصفح ثم حاول مجدداً',
  'service-not-allowed':'🔒 على الآيفون: فعّل «الإملاء» و«Siri» من الإعدادات ← عام ← لوحة المفاتيح، واسمح للموقع بالميكروفون',
  'no-speech':'😶 ما سمعتك، اقترب من الميكروفون واضغط مرة ثانية',
  'audio-capture':'🎙️ ما لقيت ميكروفون في جهازك',
  'network':'🌐 التعرف على الصوت يحتاج اتصال بالإنترنت',
  'language-not-supported':'⚠️ لغة التعرف غير مدعومة في متصفحك'
};
function renderVoice(el){
  const S = ST.voice, terms = S.list;
  if(!terms.length) return emptyMsg(el);
  if(S.i >= terms.length){
    const avg = S.stars.length ? S.stars.reduce((a,b)=>a+b,0)/S.stars.length : 0;
    return finishScreen(el, { label:'🎤 نتيجة النطق', score:S.score, total:terms.length, bestKey:'voice',
      extra:`<div class="sub">🗣️ متوسط وضوح نطقك: <b>${avg.toFixed(1)} / 3</b> ${'⭐'.repeat(Math.round(avg))}</div>`,
      buttons:[{ label:'🔄 إعادة', cls:'primary', fn:()=>{ ST.voice = newVoiceState(); render(); } }] });
  }
  if(!VSR){
    el.innerHTML = `<div class="card voice-warn"><div class="big-ico">🎤</div><h3>متصفحك ما يدعم التعرف على الصوت</h3>
      <p>افتح الموقع مباشرة من <b>Chrome</b> أو <b>Edge</b> أو <b>Safari</b> (ليس من داخل تطبيق تيليجرام أو إنستغرام)، ولا تستعمل Firefox لأنه لا يدعم هذه الميزة.</p>
      <button type="button" class="btn primary" id="vGoDrill">✍️ جرّب وضع الكتابة</button></div>`;
    $('#vGoDrill').onclick = ()=>{ ST.mode = 'drill'; render(); };
    return;
  }
  const t = terms[S.i];
  S.locked = false; S.missed = false; S.hint = 0;
  el.innerHTML = `
    <div class="drill-prompt"><div class="label">🎤 انطق المصطلح ${t.lang==='fr'?'بالفرنسية':'بالإنجليزية'}</div><div class="word">${esc(t.ar)}</div></div>
    <div class="hint-line" id="vHintLine" aria-live="polite"></div>
    <div class="voice-stage">
      <button type="button" class="mic-btn" id="micBtn" aria-label="ابدأ التسجيل">🎤</button>
      <div class="mic-state" id="micState" aria-live="polite">اضغط الميكروفون وانطق المصطلح بوضوح</div>
      <div class="heard empty" id="heard" dir="ltr">—</div>
    </div>
    <div class="drill-feedback" id="vFb"></div>
    <div class="drill-actions">
      <button type="button" class="btn primary" id="vNext" style="display:none">التالي ▶</button>
      <button type="button" class="btn" id="vHint">💡 تلميح</button>
      <button type="button" class="btn" id="vSkip">تخطي ⏭</button>
    </div>
    <div class="meta-bar"><span>SCORE: <b id="vScore">${S.score}</b></span><span>STREAK: <b id="vStreak">${S.streak}</b></span><span>${S.i+1} / ${terms.length}</span></div>`;
  const mic = $('#micBtn'), st = $('#micState'), heard = $('#heard'), fb = $('#vFb');
  const nextBtn = $('#vNext'), hintBtn = $('#vHint'), skipBtn = $('#vSkip');
  const next = ()=>{ S.i++; render(); };
  let rec = null;

  function judge(alts, conf){
    const res = voiceJudge(t, alts);
    heard.textContent = res.heard || '—';
    if(res.ok){
      S.locked = true; heard.className = 'heard ok';
      let stars = (!conf) ? 3 : conf >= .85 ? 3 : conf >= .6 ? 2 : 1;
      if(res.near) stars = Math.min(stars, 2);
      const label = ['', 'مقبول، حاول تنطقها أوضح', 'نطق جيد 👍', 'نطق ممتاز 🏆'][stars];
      if(!S.missed){
        answer(t, true, 'voice'); S.score++; S.streak++; S.stars.push(stars);
        fb.innerHTML = `✅ ${cheer()} ${speakBtn(t.en, t.lang)}<div class="stars">${'⭐'.repeat(stars)}</div><small>${label}${res.near ? ' · (قريب جداً من النطق الصحيح)' : ''}</small>`;
      } else {
        S.stars.push(1);
        fb.innerHTML = `✅ أحسنت، تذكّرتها! ${speakBtn(t.en, t.lang)}`;
      }
      st.textContent = '🎉 تم التحقق من نطقك';
      $('#vScore').textContent = S.score; $('#vStreak').textContent = S.streak;
      nextBtn.style.display = ''; hintBtn.style.display = 'none'; skipBtn.style.display = 'none';
      nextBtn.focus();
    } else {
      heard.className = 'heard bad';
      if(!S.missed){ S.missed = true; answer(t, false, 'voice', res.heard); S.streak = 0; $('#vStreak').textContent = 0; }
      fb.innerHTML = `❌ المطلوب: <span class="answer">${esc(t.en)}</span> ${speakBtn(t.en, t.lang)}<br><small>اسمع النطق الصحيح 🔊 ثم اضغط 🎤 وحاول مرة ثانية</small>`;
      st.textContent = 'ما طابق المصطلح، حاول مرة ثانية 💪';
    }
  }

  function start(){
    if(S.locked) return;
    try{ if('speechSynthesis' in window) window.speechSynthesis.cancel(); }catch(err){ /* تجاهل */ }
    let got = false, failed = false, done = false;
    rec = new VSR(); window._vtRec = rec;
    rec.lang = t.lang === 'fr' ? 'fr-FR' : 'en-US';
    rec.interimResults = true; rec.maxAlternatives = 10; rec.continuous = false;
    rec.onstart = ()=>{ mic.classList.add('listening'); mic.textContent = '⏹'; st.textContent = '🎧 أسمعك... انطق الآن'; heard.className = 'heard empty'; heard.textContent = '…'; };
    rec.onresult = e=>{
      if(done) return;
      const r = e.results[e.results.length-1];
      if(!r.isFinal){
        heard.className = 'heard'; heard.textContent = r[0].transcript;
        const ia = Array.from(r).map(x=>x.transcript).filter(Boolean);
        if(voiceJudge(t, ia).ok){ done = true; got = true; try{ rec.stop(); }catch(err){ /* تجاهل */ } judge(ia, r[0].confidence); }
        return;
      }
      done = true; got = true;
      const alts = Array.from(r).map(x=>x.transcript).filter(Boolean); const joined = Array.from(e.results).map(rr=>rr[0].transcript).join(' ').trim(); if(joined && !alts.includes(joined)) alts.push(joined);
      judge(alts, r[0].confidence);
    };
    rec.onerror = e=>{
      if(e.error === 'aborted') return;
      failed = true; st.textContent = V_ERR[e.error] || '⚠️ حدث خطأ في التعرف على الصوت، حاول مرة ثانية';
      heard.className = 'heard empty'; heard.textContent = '—';
    };
    rec.onend = ()=>{
      mic.classList.remove('listening'); mic.textContent = '🎤'; rec = null;
      if(!got && !failed && !S.locked){ st.textContent = '😶 ما سمعتك، اضغط الميكروفون وحاول مرة ثانية'; heard.className = 'heard empty'; heard.textContent = '—'; }
    };
    try{ rec.start(); }catch(err){ st.textContent = '⚠️ تعذّر تشغيل الميكروفون'; }
  }

  mic.onclick = ()=>{ if(S.locked){ next(); return; } if(rec){ try{ rec.stop(); }catch(err){ /* تجاهل */ } } else start(); };
  nextBtn.onclick = next;
  hintBtn.onclick = ()=>{ S.hint = Math.min(t.en.length, S.hint+1); $('#vHintLine').textContent = hintText(t, S.hint); };
  skipBtn.onclick = ()=>{ if(!S.missed){ answer(t, false, 'voice', ''); S.streak = 0; } S.stars.push(0); next(); };
}

function optionsFor(term){ return shuffle([term, ...pickDistractors(term, 3)]); }
function promptHTML(t, dir, cls, label){
  if(dir === 'toForeign') return `<div class="label">${label}</div><div class="word">${esc(t.ar)}</div>`;
  return `<div class="label">${label}</div><div class="word ${t.lang==='fr'?'fr':''}" style="direction:ltr">${esc(t.en)} ${speakBtn(t.en, t.lang)}</div>`;
}
function renderQuiz(el){
  const S = ST.quiz, terms = S.list;
  if(!terms.length) return emptyMsg(el);
  if(S.i >= terms.length){
    return finishScreen(el, { label:'🎯 نتيجة الكويز', score:S.score, total:terms.length, bestKey:'quiz',
      buttons:[{ label:'🔄 إعادة', cls:'primary', fn:()=>{ ST.quiz = { list:smartOrder(ST.set.terms), i:0, score:0, streak:0, locked:false }; render(); } }] });
  }
  const t = terms[S.i], dir = meta.settings.quizDir, opts = optionsFor(t);
  S.locked = false;
  el.innerHTML = `
    <div class="mode-head"><span class="fc-progress" style="margin:0">اختر 1–4 بالكيبورد</span><button type="button" class="dir-toggle" id="dirBtn">${dirLabel()}</button></div>
    <div class="quiz-prompt">${promptHTML(t, dir, '', '🎯 اختر الترجمة الصحيحة')}</div>
    <div class="quiz-options" id="quizOpts">
      ${opts.map(o=> dir==='toForeign'
        ? `<div class="quiz-opt" role="button" tabindex="0" data-k="${esc(o.key)}"><span>${esc(o.en)}</span>${speakBtn(o.en, o.lang)}</div>`
        : `<div class="quiz-opt ar" role="button" tabindex="0" data-k="${esc(o.key)}"><span>${esc(o.ar)}</span></div>`).join('')}
    </div>
    <div class="quiz-actions" id="quizActions"></div>
    <div class="meta-bar"><span>SCORE: <b id="qScore">${S.score}</b></span><span>STREAK: <b id="qStreak">${S.streak}</b></span><span>${S.i+1} / ${terms.length}</span></div>`;
  $('#dirBtn').onclick = ()=>{ meta.settings.quizDir = dir==='toForeign' ? 'toArabic' : 'toForeign'; saveMeta(); render(); };
  $$('.quiz-opt', el).forEach(opt=>{
    const pick = e=>{
      if(e && e.target.closest('.speak-btn')) return;
      if(S.locked) return;
      S.locked = true;
      const ok = opt.dataset.k === t.key;
      $$('.quiz-opt', el).forEach(o=>{ o.classList.add('locked'); if(o.dataset.k === t.key) o.classList.add('correct'); });
      if(ok){ answer(t, true, 'quiz'); S.score++; S.streak++; showFloatingFeedback('✅ '+cheer(), 'good'); }
      else {
        answer(t, false, 'quiz', dir==='toForeign' ? TERM_BY_KEY[opt.dataset.k].en : TERM_BY_KEY[opt.dataset.k].ar);
        opt.classList.add('wrong'); S.streak = 0;
        showFloatingFeedback('❌ الجواب: '+(dir==='toForeign' ? t.en : t.ar), 'bad');
      }
      $('#qScore').textContent = S.score; $('#qStreak').textContent = S.streak;
      const last = S.i+1 >= terms.length;
      $('#quizActions').innerHTML = `<button type="button" class="btn primary" id="quizNext">${last ? 'عرض النتيجة 📊' : 'التالي ▶'}</button>`;
      $('#quizNext').onclick = ()=>{ S.i++; render(); };
    };
    opt.addEventListener('click', pick);
    opt.addEventListener('keydown', e=>{ if(e.key==='Enter' || e.key===' '){ e.preventDefault(); pick(null); } });
  });
}
