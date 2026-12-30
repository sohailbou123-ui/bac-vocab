/* Jib El BAC — الواجهة الرئيسية (welcome) */

// ============================================================
//  WELCOME (الواجهة الرئيسية — أول ما يدخل الطالب)
// ============================================================
function jibSections(){ return typeof socialRow==='function'?socialRow():''; }
function renderWelcome(el){
  const H=window.__HT||null, L=curLang();
  const shariaStat = window.shariaStat ? window.shariaStat() : {quizzes:0,total:0,known:0,pct:0};
  const arStat = window.arStat ? window.arStat() : {total:0,known:0,pct:0};
  const phStat = window.phStat ? window.phStat() : {total:0,known:0,pct:0};
  const GS = window.__GEO ? window.__GEO.stat() : null;
  const nEn=ALL_BY_LANG.en.length, nFr=ALL_BY_LANG.fr.length;
  const nHist=H?H.E.length:0, nPeo=H?H.PE.length:0, nTer=H?H.TE.length:0;
  const mp=l=>masteryPct(ALL_BY_LANG[l]);
  const hp=H?Math.round(((H.E.filter(e=>H.lv(e.id)>=2).length)+(H.PE.filter(x=>meta.histp&&meta.histp.lv&&meta.histp.lv[x.id]>=2).length)+(H.TE.filter(x=>meta.histt&&meta.histt.lv&&meta.histt.lv[x.id]>=2).length))/Math.max(1,nHist+nPeo+nTer)*100):0;
  const streak=calcStreak();
  const parts=[mp('en'),mp('fr'),hp]; if(GS) parts.push(GS.pct);
  const allP=Math.round(parts.reduce((a,b)=>a+b,0)/parts.length);
  const lvl = allP>=85 ? ['💎','المستوى الماسي'] : allP>=60 ? ['⭐','المستوى الذهبي'] : allP>=40 ? ['🥈','المستوى الفضي'] : allP>=20 ? ['🥉','المستوى البرونزي'] : ['🌱','المستوى المبتدئ'];
  const tools=[['🃏','بطاقات'],['📝','كويز'],['✍️','كتابة'],['📖','مطالعة'],['🏆','تحدي']];
  const langCard=(l,title,tt,pct,ids)=>`<div class="hb-unit hb-sub" style="--ac:${l==='en'?'#3a5ef7':'#e8465b'}" role="button" tabindex="0" data-lang="${l}" aria-label="${title}">
      <span class="go" aria-hidden="true">‹</span>
      <div class="ic">${flagHTML(l,46)}</div>
      <div class="nm">${title}</div>
      <div class="tt">${tt}</div>
      <div class="hb-bar"><i style="width:${pct}%"></i></div>
      <div class="pc">${pct}%</div>
      <div class="hb-jump">${ids.map(id=>'<button type="button" data-unit="'+id+'" data-l="'+l+'">'+UNITS[id].icon+' '+UNITS[id].title+'</button>').join('')}</div>
    </div>`;
  el.innerHTML=`
  <div class="hb-home">
  <section class="hb-banner">
    <div class="hb-in">
      <h2>مرحبا بك في <span class="en">Jib El BAC</span></h2>
      <svg class="hb-swoosh" viewBox="0 0 150 10" aria-hidden="true"><path d="M2 7 C 40 1, 95 1, 148 6" fill="none" stroke="#b9975b" stroke-width="2.4" stroke-linecap="round"/></svg>
      <p>طريقك نحو التفوق في البكالوريا!</p>
      <p class="hb-lead">منصة تجمع لك أدوات متنوعة للمراجعة بطريقة ممتعة وتفاعلية</p>
      <div class="hb-btns">
        <button type="button" class="hb-cta" id="wlStart">▶ ابدأ المراجعة</button>
        ${L?'<button type="button" class="hb-cta ghost" id="wlCont">↩ تابع '+(L==='fr'?'Français':'English')+'</button>':''}
      </div>
    </div>
  </section>
  ${channelCard()}
  <div class="hb-sec" id="wlSubjects"><b>📚 اختر مادتك</b><small>تقدر تبدّلها بأي وقت</small></div>
  <div class="hb-units hb-subjects">
    ${langCard('en','English',`5 وحدات · ${nEn} مصطلح`,mp('en'),['business','safety','astronomy','feelings','civ'])}
    ${langCard('fr','Français',`وحدة واحدة · ${nFr} مصطلح`,mp('fr'),['french'])}
    <div class="hb-unit hb-sub hist" style="--ac:#d9a62e" role="button" tabindex="0" id="wlHist" aria-label="التاريخ">
      <span class="go" aria-hidden="true">‹</span>
      <span class="hb-new">جديد ✨</span>
      <div class="ic">📜</div>
      <div class="nm">التاريخ</div>
      <div class="tt">${nHist+nPeo+nTer} معلومة · 3 أقسام</div>
      <div class="hb-bar"><i style="width:${hp}%"></i></div>
      <div class="pc">${hp}%</div>
      <div class="hb-jump"><button type="button" data-k="dates">📅 التواريخ</button><button type="button" data-k="people">👤 الشخصيات</button><button type="button" data-k="terms">📖 المصطلحات</button></div>
    </div>
    <div class="hb-unit hb-sub geo" style="--ac:#16a085" role="button" tabindex="0" id="wlGeo" aria-label="الجغرافيا">
      <span class="go" aria-hidden="true">‹</span>
      <span class="hb-new">جديد ✨</span>
      <div class="ic">🌍</div>
      <div class="nm">الجغرافيا</div>
      <div class="tt">${GS?GS.t+GS.d+GS.m+' معلومة · '+GS.maps+' خرائط':'قادمة قريبًا'}</div>
      <div class="hb-bar"><i style="width:${GS?GS.pct:0}%"></i></div>
      <div class="pc">${GS?GS.pct:0}%</div>
      <div class="hb-jump"><button type="button" data-k="dates">📅 التواريخ</button><button type="button" data-k="terms">📖 المصطلحات</button><button type="button" data-k="maps">🗺️ الخرائط</button></div>
    </div>
    <div class="hb-unit hb-sub" style="--ac:#1f9d6b" role="button" tabindex="0" id="wlSharia" aria-label="الشريعة">
      <span class="go" aria-hidden="true">‹</span>
      <span class="hb-new">جديد ✨</span>
      <div class="ic">🕌</div>
      <div class="nm">الشريعة</div>
      <div class="tt">${shariaStat.quizzes} كويز · ${shariaStat.total} سؤالًا</div>
      <div class="hb-bar"><i style="width:${shariaStat.pct}%"></i></div>
      <div class="pc">${shariaStat.pct}%</div>
      <div class="hb-jump"><button type="button" data-k="app">🧩 وضعيات</button><button type="button" data-k="quiz">🏆 اختبار شامل</button><button type="button" data-k="wrong">❌ أخطائي</button></div>
    </div>
    <div class="hb-unit hb-sub ar-unit" style="--ac:#8e5bd6" role="button" tabindex="0" id="wlAr" aria-label="اللغة العربية">
      <span class="go" aria-hidden="true">‹</span>
      <span class="hb-new">جديد ✨</span>
      <div class="ic">📖</div>
      <div class="nm">اللغة العربية</div>
      <div class="tt">${arStat.total} سؤالًا تطبيقيًا</div>
      <div class="hb-bar"><i style="width:${arStat.pct}%"></i></div>
      <div class="pc">${arStat.pct}%</div>
      <div class="hb-jump"><button type="button" data-k="img">🎨 صور بيانية</button><button type="button" data-k="bad">✨ محسّنات</button><button type="button" data-k="txt">📜 مقاطع</button></div>
    </div>
    <div class="hb-unit hb-sub ph-unit" style="--ac:#4f46e5" role="button" tabindex="0" id="wlPhilo" aria-label="الفلسفة">
      <span class="go" aria-hidden="true">‹</span>
      <span class="hb-new">جديد ✨</span>
      <div class="ic">🧠</div>
      <div class="nm">الفلسفة</div>
      <div class="tt">${phStat.quizzes} كويزًا · ${phStat.total} سؤالًا</div>
      <div class="hb-bar"><i style="width:${phStat.pct}%"></i></div>
      <div class="pc">${phStat.pct}%</div>
      <div class="hb-jump"><button type="button" data-k="val">🧭 قيمة الفلسفة</button><button type="button" data-k="sci">🔬 العلوم</button><button type="button" data-k="hum">🧠 الإنسان</button></div>
    </div>
  </div>
  ${soonSubjects()}
  <div class="wl-tools">${tools.map(t=>'<span><i>'+t[0]+'</i>'+t[1]+'</span>').join('')}</div>
  <div class="hb-sec"><b>🧭 كيف تشتغل؟</b><small>ثلاث خطوات بسيطة</small></div>
  <div class="wl-steps">
    <div><i>1</i><b>اختر المادة</b><span>إنجليزي، فرنسي، تاريخ، جغرافيا، شريعة، عربية أو فلسفة</span></div>
    <div><i>2</i><b>تدرّب باللعب</b><span>بطاقات، كويز، مطابقة وتحديات</span></div>
    <div><i>3</i><b>تابع تقدّمك</b><span>يحفظ الموقع أخطاءك ويراجعها لك</span></div>
  </div>
  <div class="wl-more">
  ${(meta.profile&&meta.profile.done)?'':`<section class="pf-cta" id="wlProf" role="button" tabindex="0" aria-label="خصّص بروفايلك">
    <span class="pfc-av pf-av" id="pfcAv"></span>
    <div class="pfc-tx"><b>🎨 خصّص بروفايلك وصورتك</b><span>أضف صورتك، غيّر اسمك ولون خلفيتك واختر إطارك — كلها متاحة لك، اضغط وجرّب!</span></div>
    <span class="pfc-btn">✏️ خصّص الآن</span>
  </section>`}
  <div class="wl-widerow"><button type="button" class="pfc-wide" id="wlWide" title="تبديل عرض الصفحة"></button></div>
  </div>
  ${feedbackCard()}
  ${jibSections()}
  </div>`;
  try{ const a=window.__pfAv(), e=$('#pfcAv',el); e.style.background=a.bg; e.innerHTML=a.html; }catch(err){}
  const wp=$('#wlProf',el); if(wp){ const op=()=>{ if(window.openProfile) window.openProfile(); }; wp.addEventListener('click',op); wp.addEventListener('keydown',e=>{ if(e.target===wp&&(e.key==='Enter'||e.key===' ')){ e.preventDefault(); op(); } }); }
  const ww=$('#wlWide',el); if(ww){ ww.textContent='↔ عرض الصفحة: '+(meta.settings.wide===false?'عادي':'كامل'); ww.addEventListener('click',e=>{ e.stopPropagation(); if(window.openWidth) window.openWidth(); }); }
  $('#wlStart',el).onclick=()=>{ const t=$('#wlSubjects',el); if(t) t.scrollIntoView({behavior:'smooth',block:'start'}); };
  const c=$('#wlCont',el); if(c) c.onclick=()=>go('home');
  const act=(n,f)=>{ n.addEventListener('click',f); n.addEventListener('keydown',e=>{ if(e.target!==n) return; if(e.key==='Enter'||e.key===' '){ e.preventDefault(); f(); } }); };
  const hb=$('#wlHist',el);
  if(hb){ act(hb,()=>openHistory()); $$('.hb-jump button',hb).forEach(x=>x.addEventListener('click',e=>{ e.stopPropagation(); openHistoryAt(x.dataset.k); })); }
  const sb=$('#wlSharia',el);
  if(sb){ act(sb,()=>openSharia()); $$('.hb-jump button',sb).forEach(x=>x.addEventListener('click',e=>{ e.stopPropagation(); openShariaAt(x.dataset.k); })); }
  const gb=$('#wlGeo',el);
  if(gb){ act(gb,()=>{ if(window.openGeo) openGeo(); }); $$('.hb-jump button',gb).forEach(x=>x.addEventListener('click',e=>{ e.stopPropagation(); if(window.openGeoAt) openGeoAt(x.dataset.k); })); }
  const ab=$('#wlAr',el);
  if(ab){ act(ab,()=>{ if(window.openArabic) openArabic(); }); $$('.hb-jump button',ab).forEach(x=>x.addEventListener('click',e=>{ e.stopPropagation(); if(window.openArabicAt) openArabicAt(x.dataset.k); })); }
  const phb=$('#wlPhilo',el);
  if(phb){ act(phb,()=>{ if(window.openPhilo) openPhilo(); }); $$('.hb-jump button',phb).forEach(x=>x.addEventListener('click',e=>{ e.stopPropagation(); if(window.openPhiloAt) openPhiloAt(x.dataset.k); })); }
  $$('.hb-sub[data-lang] .hb-jump button',el).forEach(x=>x.addEventListener('click',e=>{ e.stopPropagation(); meta.settings.lang=x.dataset.l; meta.dailySet=null; saveMeta(); go('home'); try{ openSet(UNITS[x.dataset.unit],'menu'); }catch(err){} }));
  $$('.hb-sub[data-lang]',el).forEach(n=>act(n,()=>{ meta.settings.lang=n.dataset.lang; meta.dailySet=null; saveMeta(); go('home'); }));
}
