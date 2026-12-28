/* Jib El BAC — قائمة المصطلحات (glossary) */

// ============================================================
//  LIST (glossary) with filters
// ============================================================
let listFilter = 'all';
function renderList(el){
  const terms = ST.set.terms;
  if(!terms.length) return emptyMsg(el);
  el.innerHTML = `
    <div class="fc-progress">📋 ${ST.set.icon} ${esc(ST.set.titleAr)} — ${terms.length} مصطلح</div>
    <input type="text" class="drill-input" id="listSearch" autocomplete="off" placeholder="🔍 ابحث بالأجنبي أو العربي..." style="margin-bottom:12px;" aria-label="بحث">
    <div class="chip-row" id="listChips">
      ${[['all','الكل'],['weak','🎯 ضعيفة'],['new','🆕 جديدة'],['due','⏰ مستحقة'],['fav','⭐ مفضلة']].map(([k,l])=>`<button type="button" class="chip-btn${listFilter===k?' active':''}" data-f="${k}">${l}</button>`).join('')}
    </div>
    <div class="term-list" id="termList" style="max-height:520px"></div>`;
  const listEl = $('#termList');
  function draw(){
    const q = $('#listSearch').value.trim(), qn = frNorm(q);
    const rows = terms.filter(t=>{
      if(listFilter==='weak' && !isWeak(t)) return false;
      if(listFilter==='new' && !isNew(t)) return false;
      if(listFilter==='due' && !isDue(t)) return false;
      if(listFilter==='fav' && !isFav(t.key)) return false;
      return !q || frNorm(t.en).includes(qn) || t.ar.includes(q);
    });
    if(!rows.length){ listEl.innerHTML = `<div class="empty" style="padding:20px 0">ما فيه نتائج مطابقة</div>`; return; }
    listEl.innerHTML = rows.map((t,i)=>{
      const pos = getPOS(t), w = wp(t), bx = w ? w.box : 0;
      return `<div class="term-row"><span class="term-row-num">${i+1}</span><span class="box-dot b${bx}" title="الصندوق ${bx}"></span>
        <span class="term-row-en">${esc(t.en)}</span><span class="pos-badge ${pos.cls}">${pos.label}</span>
        <span class="term-row-ar">${esc(t.ar)}</span>${favBtn(t)}${speakBtn(t.en, t.lang)}</div>`;
    }).join('');
  }
  draw();
  $('#listSearch').addEventListener('input', draw);
  on('.chip-btn', e=>{ listFilter = e.currentTarget.dataset.f; $$('#listChips .chip-btn').forEach(b=>b.classList.toggle('active', b.dataset.f===listFilter)); draw(); }, el);
}
