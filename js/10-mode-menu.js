/* Jib El BAC — قائمة أوضاع التدريب داخل الوحدة */

// ============================================================
//  MODE MENU (أول ما تفتح وحدة: اختر طريقة التدريب)
// ============================================================
function renderMenu(el){
  const set = ST.set, best = (!set.virtual && progressData[set.id] && progressData[set.id].best) || {};
  const items = [
    ['flash','📚','بطاقات','تعلّم الكلمات واقلب البطاقة لترى المعنى','flash','ابدأ من هنا'],
    ['match','🃏','مطابقة','طابق كل كلمة مع معناها','match'],
    ['quiz','🎯','كويز','اختر الترجمة الصحيحة من 4 خيارات','quiz'],
    ['drill','✍️','كتابة','اكتب المصطلح من الذاكرة','drill'],
    ['voice','🎤','نطق','انطق المصطلح بصوتك ويتحقق منه الموقع ويقيّم نطقك','voice','جديد'],
    ['challenge','⚡','تحدي','أسئلة سريعة بوقت محدد','challenge'],
    ['list','📋','القائمة','كل المصطلحات مع بحث وتصفية','list'],
    ['sentences','📝','جُمل','اكتب جملة تستخدم فيها المصطلح','sentences'],
    ['sentences-hard','🔥','جُمل صعبة','جُمل أطول وأصعب','sentencesHard']
  ].filter(m=>!(MODES.find(x=>x.id===m[0]) || {}).s || setHasSentences(set));
  el.innerHTML = `
    <div class="menu-head"><div class="icon">${set.icon}</div><div><h2>${set.virtual ? esc(set.titleAr) : '<bdi dir="ltr">'+esc(set.title)+'</bdi>'}</h2><p>${set.virtual ? '' : esc(set.titleAr)+' · '}${set.terms.length} مصطلح · اختر طريقة التدريب</p>${set.note ? '<p class="hb-note" style="margin-top:8px">ℹ️ '+esc(set.note)+'</p>' : ''}</div></div>
    <div class="menu-grid">${items.map(([id,ico,name,desc,bk,tag])=>`
      <button type="button" class="menu-card${tag?' rec':''}" data-mode="${id}">
        <span class="mi">${ico}</span>
        <span class="mt"><b>${name}</b><small>${desc}</small></span>
        ${tag ? `<span class="chip yel">${tag}</span>` : (best[bk] !== undefined ? `<span class="chip good">أفضل: ${best[bk]}%</span>` : '')}
      </button>`).join('')}</div>`;
  on('.menu-card', e=>{ ST.mode = e.currentTarget.dataset.mode; if(!set.virtual){ meta.last = { id:set.id, mode:ST.mode }; saveMeta(); } render(); window.scrollTo({ top:0 }); }, el);
}
