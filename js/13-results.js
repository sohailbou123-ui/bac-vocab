/* Jib El BAC — شاشة النتائج والخيارات المشتّتة */

// ============================================================
//  SHARED: results screen + distractors
// ============================================================
function finishScreen(el, o){
  const pct = o.total ? Math.round(o.score/o.total*100) : 0;
  const prev = recordBest(ST.set, o.bestKey, pct);
  const mp = masteryPct(ST.set.terms);
  const msg = pct>=85 ? 'ممتاز! 🏆' : pct>=60 ? 'جيد 👍' : 'راجع البطاقات 🔄';
  const btns = (o.buttons||[]).concat([{ label:'🧭 كل الأوضاع', fn:()=>{ ST.mode = 'menu'; render(); window.scrollTo({ top:0 }); } }]);
  el.innerHTML = `
    <div class="results">
      <div class="label">${o.label}</div>
      <div class="big">${o.bigText || (o.score+' / '+o.total)}</div>
      <div class="sub">${pct}% — ${msg}${prev!==null?` · أفضل نتيجة سابقة: ${prev}%`:''}</div>
      <div class="sub">📈 إتقانك لهذه المجموعة: ${mp}%</div>
      ${o.extra||''}
      ${btns.map((b,i)=>`<div><button type="button" class="btn ${b.cls||''}" data-fin="${i}">${b.label}</button></div>`).join('')}
    </div>`;
  btns.forEach((b,i)=>{ $(`[data-fin="${i}"]`, el).onclick = b.fn; });
  if(pct >= 80) confetti();
}
function pickDistractors(term, n){
  const pool = ALL_BY_LANG[term.lang] || [];
  const bad = t => t.key===term.key || t.en.toLowerCase()===term.en.toLowerCase() || t.ar.trim()===term.ar.trim();
  const ok = pool.filter(t=>!bad(t));
  const same = shuffle(ok.filter(t=>t.src===term.src && t.cat===term.cat));
  const unit = shuffle(ok.filter(t=>t.src===term.src && t.cat!==term.cat));
  const rest = shuffle(ok.filter(t=>t.src!==term.src));
  const out = [], sEn = new Set([term.en.toLowerCase()]), sAr = new Set([term.ar.trim()]);
  for(const t of [...same, ...unit, ...rest]){
    if(out.length >= n) break;
    const e = t.en.toLowerCase(), a = t.ar.trim();
    if(sEn.has(e) || sAr.has(a)) continue;
    sEn.add(e); sAr.add(a); out.push(t);
  }
  return out;
}
function dirLabel(){ return meta.settings.quizDir === 'toForeign' ? '🔁 عربي ← أجنبي' : '🔁 أجنبي ← عربي'; }
function emptyMsg(el){ el.innerHTML = '<div class="empty">لا توجد مصطلحات</div>'; }
