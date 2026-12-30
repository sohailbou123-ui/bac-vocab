/* Jib El BAC — اختيار اللغة وروابط التواصل */

// ============================================================
//  LANGUAGE PICKER (أول شاشة)
// ============================================================
const CHANNEL = 'https://t.me/+GNztLmypO6Y0MWI0'; // قناة الموقع على تيليجرام
// روابط التواصل: أضف هنا أي حساب جديد (name / hint / url / color / svg)
const SOCIALS = [
  { name:'قناة الموقع', hint:'أفكار ودعم ومناقشة', url:CHANNEL, color:'#229ED9', svg:`<svg viewBox="0 0 240 240" fill="currentColor"><path d="M120 0C53.7 0 0 53.7 0 120s53.7 120 120 120 120-53.7 120-120S186.3 0 120 0zm55.6 82.1-19.6 92.5c-1.5 6.6-5.4 8.2-10.9 5.1l-30.2-22.3-14.6 14c-1.6 1.6-3 3-6.1 3l2.2-30.9 56.3-50.9c2.4-2.2-.5-3.4-3.8-1.2l-69.6 43.9-30-9.4c-6.5-2-6.6-6.5 1.4-9.6l117.4-45.3c5.4-2 10.1 1.3 8.4 9.1z"/></svg>` },
  { name:'تيليجرام', hint:'تواصل معي مباشرة', url:'https://t.me/slam3likm', color:'#229ED9', svg:`<svg viewBox="0 0 240 240" fill="currentColor"><path d="M120 0C53.7 0 0 53.7 0 120s53.7 120 120 120 120-53.7 120-120S186.3 0 120 0zm55.6 82.1-19.6 92.5c-1.5 6.6-5.4 8.2-10.9 5.1l-30.2-22.3-14.6 14c-1.6 1.6-3 3-6.1 3l2.2-30.9 56.3-50.9c2.4-2.2-.5-3.4-3.8-1.2l-69.6 43.9-30-9.4c-6.5-2-6.6-6.5 1.4-9.6l117.4-45.3c5.4-2 10.1 1.3 8.4 9.1z"/></svg>` }
];
function socialRow(){
  return `<div class="social-row"><div class="social-title">📣 تواصل معنا</div><div class="social-btns">${SOCIALS.map(x=>`<a class="social-btn" style="--sc:${x.color}" href="${esc(x.url)}" target="_blank" rel="noopener"><span class="si">${x.svg}</span><span class="st"><b>${esc(x.name)}</b><small>${esc(x.hint)}</small></span></a>`).join('')}</div></div>`;
}
function soonSubjects(){
  const L=[];
  if(!L.length) return '';
  return `<div class="hb-sec"><b>⏳ مواد قادمة قريبًا</b><small>نشتغل عليها</small></div>
  <div class="soon-grid">${L.map(x=>`<button type="button" class="soon-card" style="--ac:${x[2]}" data-soon="${esc(x[1])}" aria-label="${esc(x[1])} — قريبًا"><span class="si">${x[0]}</span><b>${esc(x[1])}</b><em>قريبًا</em></button>`).join('')}</div>`;
}
document.addEventListener('click',e=>{
  const c=e.target.closest&&e.target.closest('.soon-card'); if(!c) return;
  const nm=c.dataset.soon||'هذه المادة';
  try{ showFloatingFeedback('⏳ '+nm+' قادمة قريبًا إن شاء الله — نشتغل عليها','good'); }catch(err){}
});
function channelCard(){
  return `<a class="ch-card" href="${CHANNEL}" target="_blank" rel="noopener">
    <span class="ch-ic">${SOCIALS[0].svg}</span>
    <span class="ch-tx"><b>قناتنا على تيليجرام</b><small>أفكارك ونقاشك ودعمك</small><bdi dir="ltr">${CHANNEL.replace('https://','')}</bdi></span>
    <span class="ch-go">انضمّ</span></a>`;
}
function feedbackCard(){
  return `<a class="fb-card" href="https://t.me/slam3likm" target="_blank" rel="noopener">
    <span class="fb-ic">💡</span>
    <span class="fb-tx"><b>شاركنا انتقاداتك وأفكارك</b><small>عندك اقتراح أو ملاحظة أو مادة تحب نضيفها؟ قلّنا على تيليجرام</small></span>
    <span class="fb-go">✈️ تيليجرام</span></a>`;
}
function renderLangPicker(el){
  const info = {
    en:{ title:'English', sub:'الإنجليزية', desc:'الأخلاق في العمل، السلامة، الفلك، المشاعر، الحضارات', units:['business','safety','astronomy','feelings','civ'] },
    fr:{ title:'Français', sub:'الفرنسية', desc:'Projet 01 — النص التاريخي', units:['french'] }
  };
  const shariaStat = window.shariaStat ? window.shariaStat() : {quizzes:0,total:0,known:0,pct:0};
  const geoStat = window.__GEO ? window.__GEO.stat() : {t:0,d:0,m:0,maps:0,pct:0};
  const arStat = window.arStat ? window.arStat() : {total:0,known:0,pct:0};
  const phStat = window.phStat ? window.phStat() : {total:0,known:0,pct:0};
  el.innerHTML = `
    <div class="sec-title" style="justify-content:center;font-size:19px;margin-top:6px">📚 اختر المادة <small>تقدر تغيّرها بأي وقت</small></div>
    <div class="landing-grid lang-grid">
      ${['en','fr'].map(l=>{
        const terms = ALL_BY_LANG[l], mp = masteryPct(terms), seen = terms.filter(t=>!isNew(t)).length;
        return `<div class="unit-card" role="button" tabindex="0" data-lang="${l}">
          <div class="icon">${flagHTML(l, 60)}</div><div class="name">${info[l].title}</div><div class="sub">${info[l].sub}</div>
          <div class="desc">${info[l].desc}</div><div class="count">${terms.length} مصطلح · ${info[l].units.length} ${info[l].units.length>1?'وحدات':'وحدة'}</div>
          <div class="bar"><i style="width:${mp}%"></i></div><div class="mini">📈 ${mp}% متقن · ${seen}/${terms.length} تدربت</div>
        </div>`; }).join('')}
      <div class="unit-card" role="button" tabindex="0" id="openHistory" aria-label="التاريخ">
        <div class="icon" style="font-size:54px;line-height:60px">📜</div><div class="name">التاريخ</div><div class="sub">مادة جديدة</div>
        <div class="desc">تواريخ البكالوريا ★ مع ألعاب حفظ وترتيب زمني</div><div class="count">${(window.__HT?window.__HT.E.length:0)} تاريخًا · 3 وحدات</div>
        <div class="bar"><i style="width:${window.__HT?Math.round(window.__HT.E.filter(e=>window.__HT.lv(e.id)>=2).length/window.__HT.E.length*100):0}%"></i></div><div class="mini">📈 تواريخ الوحدات الثلاث + الشخصيات والمصطلحات</div>
      </div>
      <div class="unit-card" role="button" tabindex="0" id="openGeo" aria-label="الجغرافيا">
        <div class="icon" style="font-size:54px;line-height:60px">🌍</div><div class="name">الجغرافيا</div><div class="sub">مادة جديدة</div>
        <div class="desc">مصطلحات وتواريخ وخرائط تفاعلية للوحدات الثلاث</div><div class="count">${geoStat.t} مصطلح · ${geoStat.d} تاريخ · ${geoStat.maps} خريطة</div>
        <div class="bar"><i style="width:${geoStat.pct}%"></i></div><div class="mini">📈 ${geoStat.pct}% متقن · ${geoStat.known} معلومة محفوظة</div>
      </div>
      <div class="unit-card" role="button" tabindex="0" id="openSharia" aria-label="الشريعة">
        <div class="icon" style="font-size:54px;line-height:60px">🕌</div><div class="name">الشريعة</div><div class="sub">مادة جديدة</div>
        <div class="desc">أسئلة العلوم الإسلامية — كويز لكل درس واختبار شامل</div><div class="count">${shariaStat.quizzes} كويز · ${shariaStat.total} سؤالًا</div>
        <div class="bar"><i style="width:${shariaStat.pct}%"></i></div><div class="mini">📈 ${shariaStat.pct}% متقن · ${shariaStat.known}/${shariaStat.total} سؤال</div>
      </div>
      <div class="unit-card" role="button" tabindex="0" id="openArabic" aria-label="اللغة العربية">
        <div class="icon" style="font-size:54px;line-height:60px">📖</div><div class="name">اللغة العربية</div><div class="sub">مادة جديدة</div>
        <div class="desc">صور بيانية ومحسّنات وأسئلة على مقاطع</div><div class="count">${arStat.total} سؤالًا تطبيقيًا</div>
        <div class="bar"><i style="width:${arStat.pct}%"></i></div><div class="mini">📈 ${arStat.pct}% متقن · ${arStat.known}/${arStat.total} سؤال</div>
      </div>
      <div class="unit-card" role="button" tabindex="0" id="openPhilo" aria-label="الفلسفة">
        <div class="icon" style="font-size:54px;line-height:60px">🧠</div><div class="name">الفلسفة</div><div class="sub">مادة جديدة</div>
        <div class="desc">المقاربات والمحاور: قيمة الفلسفة، الرياضيات، العلوم، الحرية</div><div class="count">${phStat.total} سؤالًا تطبيقيًا · 11 كويزًا</div>
        <div class="bar"><i style="width:${phStat.pct}%"></i></div><div class="mini">📈 ${phStat.pct}% متقن · ${phStat.known}/${phStat.total} سؤال</div>
      </div>
    </div>
    ${soonSubjects()}
    ${feedbackCard()}`;
  const hb=$('#openHistory', el); if(hb){ hb.addEventListener('click', ()=>openHistory()); hb.addEventListener('keydown', e=>{ if(e.key==='Enter' || e.key===' '){ e.preventDefault(); openHistory(); } }); }
  const sb=$('#openSharia', el); if(sb){ sb.addEventListener('click', ()=>openSharia()); sb.addEventListener('keydown', e=>{ if(e.key==='Enter' || e.key===' '){ e.preventDefault(); openSharia(); } }); }
  const ab=$('#openArabic', el); if(ab){ const open=()=>{ if(window.openArabic) openArabic(); }; ab.addEventListener('click', open); ab.addEventListener('keydown', e=>{ if(e.key==='Enter' || e.key===' '){ e.preventDefault(); open(); } }); }
  const pb=$('#openPhilo', el); if(pb){ const open=()=>{ if(window.openPhilo) openPhilo(); }; pb.addEventListener('click', open); pb.addEventListener('keydown', e=>{ if(e.key==='Enter' || e.key===' '){ e.preventDefault(); open(); } }); }
  const gb=$('#openGeo', el); if(gb){ const open=()=>{ if(window.openGeo) openGeo(); }; gb.addEventListener('click', open); gb.addEventListener('keydown', e=>{ if(e.key==='Enter' || e.key===' '){ e.preventDefault(); open(); } }); }
  $$('.unit-card[data-lang]', el).forEach(c=>{
    const pick = ()=>{ meta.settings.lang = c.dataset.lang; meta.dailySet = null; saveMeta(); go('home'); };
    c.addEventListener('click', pick);
    c.addEventListener('keydown', e=>{ if(e.key==='Enter' || e.key===' '){ e.preventDefault(); pick(); } });
  });
}
