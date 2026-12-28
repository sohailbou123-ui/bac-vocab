/* Jib El BAC — لعبة المطابقة (match) */

// ============================================================
//  MATCH (بطاقات مطابقة)
// ============================================================
function matchFill(S){
  const R = S.round, onAr = new Set(), onEn = new Set(), skipped = [];
  R.cards.forEach(c=>{ if(c){ const t = TERM_BY_KEY[c.key]; onAr.add(t.ar.trim()); onEn.add(t.en.toLowerCase()); } });
  while(R.free.length >= 2 && S.pos < S.list.length){
    const t = S.list[S.pos++], a = t.ar.trim(), e = t.en.toLowerCase();
    if(onAr.has(a) || onEn.has(e)){ skipped.push(t); continue; }
    onAr.add(a); onEn.add(e);
    const i = R.free.shift(), j = R.free.shift(), sd = Math.random() < .5 ? ['f','a'] : ['a','f'];
    R.cards[i] = { key:t.key, side:sd[0], done:false, fresh:true };
    R.cards[j] = { key:t.key, side:sd[1], done:false, fresh:true };
  }
  S.list.push(...skipped);
}
function renderMatch(el){
  const S = ST.match;
  if(!ST.set.terms.length) return emptyMsg(el);
  if(!S.round){
    S.list = smartOrder(ST.set.terms); S.pos = 0; S.score = 0; S.total = 0; S.matchedN = 0; S.total0 = ST.set.terms.length;
    S.round = { cards:Array(12).fill(null), free:[...Array(12).keys()], sel:null, moves:0, locked:false, missed:new Set(), bad:[] };
    matchFill(S);
  }
  const R = S.round;
  if(!R.cards.some(c=>c && !c.done) && S.pos >= S.list.length){
    return finishScreen(el, { label:'🃏 نتيجة المطابقة', score:S.score, total:S.total, bestKey:'match',
      extra:'<div class="sub">النتيجة = مطابقات صحيحة من أول محاولة</div>',
      buttons:[{ label:'🔄 إعادة', cls:'primary', fn:()=>{ ST.match = { list:smartOrder(ST.set.terms), pos:0, score:0, total:0, round:null }; render(); } }] });
  }
  el.innerHTML = `
    <div class="mode-head"><span class="fc-progress" style="margin:0">🃏 طابق الكلمة مع معناها · <b id="mRound"></b> / ${S.total0}</span><span class="fc-progress" style="margin:0">حركات: <b id="mMoves"></b></span></div>
    <div class="bar blue fc-progress-bar"><i id="mBar"></i></div>
    <div class="match-grid" id="mGrid"></div>
    <div class="small-note">اختر كلمة أجنبية ثم معناها العربي، وعند مطابقة كل البطاقات تظهر مجموعة جديدة</div>`;
  const grid = $('#mGrid');
  function paint(){
    grid.innerHTML = R.cards.map((c,i)=>{
      if(!c) return `<span class="match-card ghost" aria-hidden="true"></span>`;
      const t = TERM_BY_KEY[c.key];
      const cls = ['match-card', c.side, c.done ? 'vanish' : '', c.fresh ? 'fresh' : '', R.sel === i ? 'sel' : '', R.bad.includes(i) ? 'bad' : ''].filter(Boolean).join(' ');
      return `<button type="button" class="${cls}" data-i="${i}"${c.done ? ' disabled' : ''}>${c.side === 'f' ? esc(t.en) : esc(t.ar)}</button>`;
    }).join('');
    R.cards.forEach(c=>{ if(c) c.fresh = false; });
    $('#mRound').textContent = S.matchedN; $('#mMoves').textContent = R.moves;
    $('#mBar').style.width = Math.round(S.matchedN / S.total0 * 100) + '%';
  }
  paint();
  grid.addEventListener('click', e=>{
    const b = e.target.closest('.match-card'); if(!b || R.locked) return;
    const i = +b.dataset.i, c = R.cards[i];
    if(!c || c.done || R.sel === i) return;
    const t = TERM_BY_KEY[c.key];
    if(R.sel === null){ R.sel = i; paint(); return; }
    const ia = R.sel, a = R.cards[ia];
    if(a.side === c.side){ R.sel = i; paint(); return; }
    R.moves++;
    if(a.key === c.key){
      R.sel = null; a.done = c.done = true; R.locked = true; S.matchedN++; S.total++;
      if(!R.missed.has(c.key)){ S.score++; try{ answer(t, true, 'match'); }catch(err){ console.error(err); } }
      paint();
      setTimeout(()=>{
        if(ST.view !== 'study' || ST.mode !== 'match' || ST.match !== S) return;
        try{
          R.cards[ia] = null; R.cards[i] = null; R.free.push(ia, i);
          // لا نضيف كلمات جديدة إلا بعد مطابقة كل البطاقات الحالية (دفعة كاملة جديدة)
          if(R.cards.every(x=>!x)){ R.free = [...Array(12).keys()]; matchFill(S); }
        }catch(err){ console.error(err); }
        R.locked = false;
        if(!R.cards.some(x=>x && !x.done) && S.pos >= S.list.length){ showFloatingFeedback('✅ '+cheer(), 'good'); render(); } else paint();
      }, 430);
    } else {
      R.locked = true; R.bad = [ia, i];
      [a, c].forEach(x=>{ if(!R.missed.has(x.key)){ R.missed.add(x.key); try{ answer(TERM_BY_KEY[x.key], false, 'match'); }catch(err){ console.error(err); } } });
      paint();
      setTimeout(()=>{ R.bad = []; R.sel = null; R.locked = false; if(ST.view === 'study' && ST.mode === 'match' && ST.match === S) paint(); }, 600);
    }
  });
}
