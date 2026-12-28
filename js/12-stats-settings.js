/* Jib El BAC — تقدّمي، الإعدادات، النسخ الاحتياطي */

// ============================================================
//  STATS + SETTINGS + BACKUP
// ============================================================
function renderStats(el){
  const g = globalStats(), pool = poolTerms(), streak = calcStreak();
  const days = []; const d0 = new Date();
  for(let i=13;i>=0;i--){ const d = new Date(d0); d.setDate(d0.getDate()-i); days.push({ k:dayKey(d), n:d.getDate(), v:meta.days[dayKey(d)] || {a:0,c:0}, today:i===0 }); }
  const max = Math.max(5, ...days.map(x=>x.v.a));
  const last14 = days.reduce((t,x)=>t+x.v.a, 0);
  const totalAns = Object.values(meta.days).reduce((t,x)=>t+(x.a||0), 0);
  let nNew = 0, nLearn = 0, nMast = 0;
  pool.forEach(t=>{ const w = wp(t); if(!w) nNew++; else if((w.box||1) >= 4) nMast++; else nLearn++; });
  const tot = pool.length || 1, pc = n=>Math.round(n/tot*100);
  const units = langBaseIds().map(id=>{
    const u = UNITS[id], mp = masteryPct(u.terms), seen = u.terms.filter(t=>!isNew(t)).length;
    let c = 0, w = 0; u.terms.forEach(t=>{ const q = wp(t); if(q){ c += q.correct||0; w += q.wrong||0; } });
    const acc = (c+w) ? Math.round(c/(c+w)*100)+'%' : '—';
    return `<button type="button" class="unit-row" data-u="${id}"><span class="ur-ico">${u.icon}</span><span class="ur-main"><b><bdi dir="ltr">${esc(u.title)}</bdi></b><span class="bar"><i style="width:${mp}%"></i></span><small>تدربت ${seen}/${u.terms.length} · الدقة ${acc} · ${mp}% متقن</small></span><span class="ur-go">←</span></button>`;
  }).join('');
  el.innerHTML = `
    ${storageOK ? '' : '<div class="notice">⚠️ المتصفح يمنع حفظ البيانات (وضع التصفح الخاص غالبًا).</div>'}
    <div class="page-head"><h2>📊 تقدّمي</h2><p>نظرة بسيطة على مستواك وتقدّمك</p></div>
    <div class="kpis">
      <div class="kpi"><span class="k-ico">🔥</span><b>${streak}</b><small>يوم متواصل</small></div>
      <div class="kpi"><span class="k-ico">⭐</span><b>${g.mastered}<i>/${g.total}</i></b><small>كلمة متقنة</small></div>
      <div class="kpi"><span class="k-ico">🎯</span><b>${g.acc===null?'—':g.acc+'%'}</b><small>نسبة الدقة</small></div>
      <div class="kpi"><span class="k-ico">✍️</span><b>${totalAns}</b><small>إجابة إجمالًا</small></div>
    </div>
    <section class="st-card">
      <div class="st-h"><h3>مستوى كلماتك</h3><span>${g.total} كلمة</span></div>
      <div class="stackbar"><i class="s-new" style="width:${pc(nNew)}%"></i><i class="s-learn" style="width:${pc(nLearn)}%"></i><i class="s-mast" style="width:${pc(nMast)}%"></i></div>
      <div class="s-legend"><span><i class="d-new"></i>جديدة <b>${nNew}</b></span><span><i class="d-learn"></i>قيد التعلّم <b>${nLearn}</b></span><span><i class="d-mast"></i>متقنة <b>${nMast}</b></span></div>
      <p class="st-note">الكلمة تصير «متقنة» بعد ثلاث إجابات صحيحة متتالية، وإذا غلطت فيها ترجع لقيد التعلّم.</p>
    </section>
    <section class="st-card">
      <div class="st-h"><h3>نشاطك</h3><span>آخر 14 يوم · ${last14} إجابة</span></div>
      <div class="chart">${days.map(x=>{
        const h = Math.round(x.v.a/max*100), ch = x.v.a ? Math.round(x.v.c/x.v.a*h) : 0;
        return `<div class="col${x.today?' today':''}" title="${x.k}: ${x.v.a} إجابة (${x.v.c} صحيحة)"><div class="stack" style="height:${h}px"><i class="c" style="height:${ch}px"></i><i class="w" style="height:${h-ch}px"></i></div><span>${x.n}</span></div>`; }).join('')}</div>
      <div class="legend"><span><i style="background:var(--good)"></i>صحيحة</span><span><i style="background:var(--pink)"></i>خاطئة</span></div>
    </section>
    <section class="st-card">
      <div class="st-h"><h3>وحداتك</h3><span>اضغط على وحدة لتتدرب</span></div>
      <div class="unit-rows">${units}</div>
    </section>
    ${g.weak ? `<button type="button" class="st-cta" id="stWeak">🎯 عندك ${g.weak} كلمة ضعيفة — تدرّب عليها الآن ←</button>` : ''}`;
  $$('.unit-row', el).forEach(b=>b.onclick = ()=>openSet(UNITS[b.dataset.u], 'menu'));
  const sw = $('#stWeak'); if(sw) sw.onclick = ()=>{ ST.rtab = 'weak'; go('review'); };
}

function renderSettings(el){
  const S = meta.settings, today = (meta.days && meta.days[dayKey()]) || {a:0,c:0};
  const goal = S.goal || 20, gp = Math.min(100, Math.round((today.a||0)/goal*100));
  const th = document.documentElement.getAttribute('data-theme') || 'bac';
  el.innerHTML = `
    <div class="sec-title">⚙️ الإعدادات <small>خصّص الموقع على كيفك</small></div>
    <div class="card set-hero"><div class="set-goal"><b>🎯 هدفك اليوم</b><span>${today.a||0} / ${goal} إجابة</span></div><div class="bar"><i style="width:${gp}%"></i></div><div class="set-note">${gp>=100?'🔥 حققت هدف اليوم، ما شاء الله!':'باقي '+Math.max(0,goal-(today.a||0))+' إجابة لتحقق هدفك'}</div></div>
    <div class="sec-title">🎨 المظهر</div>
    <div class="card">
      <div class="field"><span>الثيم</span><div class="seg" id="setTheme">${[['bac','🎓 BAC'],['carbon','🖤 الرجال Men'],['pink','🌸 Girls'],...(ahmedOK()?[['ahmed','🌿 أحمد Ahmed']]:[]),['0048','0048']].concat(silNow?[['sil','🌹 Sil']]:[]).map(([k,l])=>`<button type="button" data-t="${k}" class="${th===k?'on':''}">${l}</button>`).join('')}</div></div>
      <div class="field"><span>حجم الخط<small>للقراءة بشكل أريح</small></span><select data-set="zoom">${[[0.92,'صغير'],[1,'عادي'],[1.1,'كبير'],[1.2,'كبير جدًا']].map(v=>`<option value="${v[0]}"${String(S.zoom||1)===String(v[0])?' selected':''}>${v[1]}</option>`).join('')}</select></div>
      <div class="field"><span>الحركات والتأثيرات ✨<small>أوقفها لو جهازك بطيء</small></span><input type="checkbox" data-set="fx" ${S.fx===false?'':'checked'} aria-label="الحركات"></div>
      <div class="field"><span>عرض الصفحة الرئيسية ↔<small>${S.wide===false?'عادي (مع فراغات)':'كامل'} · غيّره أو أرجعه كما كان</small></span><button type="button" class="btn" id="setWide">↔ تغيير</button></div>
    </div>
    <div class="sec-title">🎯 التدريب</div>
    <div class="card">
      <div class="field"><span>هدفك اليومي<small>عدد الإجابات في اليوم</small></span><select data-set="goal">${[10,20,30,50,100].map(v=>`<option value="${v}"${goal===v?' selected':''}>${v}</option>`).join('')}</select></div>
      <div class="field"><span>اتجاه الكويز</span><select data-set="quizDir">${[['toForeign','عربي ← لغة أجنبية'],['toArabic','لغة أجنبية ← عربي']].map(v=>`<option value="${v[0]}"${S.quizDir===v[0]?' selected':''}>${v[1]}</option>`).join('')}</select></div>
      <div class="field"><span>وقت سؤال التحدي<small>بالثواني</small></span><select data-set="chalSeconds">${[3,4,6,8,10].map(v=>`<option value="${v}"${S.chalSeconds===v?' selected':''}>${v}</option>`).join('')}</select></div>
      <div class="field"><span>النطق الصوتي 🔊</span><input type="checkbox" data-set="sound" ${S.sound?'checked':''} aria-label="النطق الصوتي"></div>
    </div>
    <div class="sec-title">🚀 التطبيق والمشاركة</div>
    <div class="card"><div class="btn-row"><button type="button" class="btn sm primary" id="setShare">🔗 شارك الموقع مع أصحابك</button><button type="button" class="btn sm" id="setInstall">📲 ثبّت التطبيق</button></div></div>
    <div class="sec-title">💾 النسخ الاحتياطي <small>انقل تقدمك لجهاز آخر</small></div>
    <div class="card">
      <div style="font-family:Tajawal;font-size:12.5px;color:var(--ink-dim);line-height:1.8">تقدمك محفوظ في متصفح هذا الجهاز فقط. صدّره كملف أو كود لتنقله لهاتف أو متصفح آخر، أو لتحميه لو مسحت بيانات المتصفح.</div>
      <div class="btn-row">
        <button type="button" class="btn sm primary" id="expFile">⬇ تحميل ملف</button>
        <button type="button" class="btn sm" id="expCopy">📋 نسخ الكود</button>
        <button type="button" class="btn sm" id="impFileBtn">⬆ استيراد ملف</button>
        <input type="file" id="impFile" accept=".json,application/json" style="display:none">
      </div>
      <textarea class="paste" id="impText" placeholder="أو الصق كود النسخة الاحتياطية هنا..." aria-label="لصق كود الاستيراد"></textarea>
      <div class="btn-row"><button type="button" class="btn sm" id="impTextBtn">استيراد من الكود</button><button type="button" class="btn sm bad" id="resetAll">🗑 مسح كل التقدم</button></div>
    </div>
    <div class="sec-title">ℹ️ عن الموقع</div>
    <div class="card set-note" style="line-height:1.9">Jib El BAC | BAC 2027<br>من إعداد <b>Awaab Sohail</b> · بالتوفيق في الباك 🤲</div>`;
  $$('#setTheme [data-t]', el).forEach(b=>b.onclick=()=>{ requestTheme(b.dataset.t, k=>{ if((k==='ahmed'||k==='sil')&&b.dataset.t!==k) go('settings'); else $$('#setTheme [data-t]', el).forEach(x=>x.classList.toggle('on', x.dataset.t===k)); }); });
  $('#setShare').onclick = ()=>{ const f=document.querySelector('.fab'); if(f) f.click(); };
  $('#setInstall').onclick = ()=>{ const b=document.querySelector('#vtInstall'); if(b && b.style.display!=='none') b.click(); else showFloatingFeedback('افتح قائمة المتصفح ← «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية»','good'); };
  $$('[data-set]', el).forEach(inp=>inp.addEventListener('change', ()=>{
    const k = inp.dataset.set;
    meta.settings[k] = inp.type === 'checkbox' ? inp.checked : (isNaN(+inp.value) ? inp.value : +inp.value);
    if(k === 'daily') meta.dailySet = null; if(window.vtApply) vtApply();
    saveMeta(); showFloatingFeedback('✅ تم الحفظ', 'good');
  }));
  $('#expFile').onclick = ()=>{
    const blob = new Blob([exportPayload()], { type:'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'vocab-trainer-backup-'+dayKey()+'.json';
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(a.href), 1000);
  };
  $('#expCopy').onclick = async ()=>{
    const txt = exportPayload();
    try{ await navigator.clipboard.writeText(txt); showFloatingFeedback('📋 تم نسخ الكود', 'good'); }
    catch(err){ const ta = $('#impText'); ta.value = txt; ta.select(); showFloatingFeedback('انسخ الكود من الصندوق', 'good'); }
  };
  const doImport = text=>{
    const err = importPayload(text);
    if(err){ showFloatingFeedback('❌ '+err, 'bad'); return; }
    showFloatingFeedback('✅ تم استيراد التقدم', 'good'); render();
  };
  $('#impFileBtn').onclick = ()=>$('#impFile').click();
  $('#impFile').onchange = e=>{
    const f = e.target.files && e.target.files[0]; if(!f) return;
    const r = new FileReader(); r.onload = ()=>{ if(confirm('استبدال تقدمك الحالي بالنسخة المستوردة؟')) doImport(String(r.result)); }; r.readAsText(f);
  };
  $('#impTextBtn').onclick = ()=>{ const v = $('#impText').value.trim(); if(!v){ showFloatingFeedback('الصق الكود أولاً', 'bad'); return; } if(confirm('استبدال تقدمك الحالي بالنسخة المستوردة؟')) doImport(v); };
  $('#resetAll').onclick = ()=>{
    if(!confirm('مسح كل تقدمك وإحصائياتك؟ لا يمكن التراجع.')) return;
    if(!confirm('متأكد 100%؟')) return;
    try{ localStorage.removeItem(STORAGE_KEY); localStorage.removeItem(META_KEY); }catch(err){ /* تجاهل */ }
    progressData = {}; meta = {}; ensureMeta(); meta.migrated2 = true; saveMeta(); render();
  };
}
