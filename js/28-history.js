/* Jib El BAC — قسم التاريخ: التواريخ والشخصيات والمصطلحات */

/* ============================================================
   📜 قسم التاريخ (مستقل عن مصطلحات الإنجليزية/الفرنسية)
   لإضافة تواريخ جديدة: أضف أسطرًا في آخر HIST_RAW بالشكل  yyyy-mm-dd|الحدث|u1|s
   (u1/u2/u3 = الوحدة، والحرف الأخير اتركه كما هو). لا تغيّر ترتيب الأسطر القديمة حتى لا يضيع تقدّم الطلاب.
   ============================================================ */
(function(){
const HIST_RAW = `1945-02-04/11|مؤتمر يالطا بين الو.م.أ والاتحاد السوفياتي وبريطانيا|u1|s
1945-07-17/08-02|مؤتمر بوتسدام (بريطانيا - السوفيات - الو.م.أ) أقر تقسيم ألمانيا|u1|s
1945-08-06/09|تفجير قنبلتي هيروشيما وناكازاكي باليابان|u1|s
1945-10-24|تأسيس هيئة الأمم المتحدة|u1|s
1947-03-12|الإعلان عن مبدأ هاري ترومان|u1|s
1947-06-05|الإعلان عن مشروع جورج مارشال|u1|s
1947-09-22|الإعلان عن مبدأ جدانوف|u1|s
1947-10-06|إنشاء مكتب الكومنفورم|u1|s
1948-06-03|اجتماع لندن وتأسيس حكومة رأسمالية في بون الألمانية|u1|d
1948-06-23|حصار السوفيات لبرلين|u1|d
1948-06-25|انطلاق الجسر الجوي إلى برلين لرفع الحصار عنها|u1|d
1949-01-25|تأسيس منظمة الكوميكون|u1|s
1949-04-04|تأسيس حلف الشمال الأطلسي (الناتو)|u1|s
1949-05-23|تأسيس ألمانيا الغربية (جمهورية ألمانيا الاتحادية) الرأسمالية عاصمتها بون|u1|d
1949-05-12|رفع الحصار عن برلين|u1|d
1949-10-01|نجاح الثورة الشيوعية الصينية|u1|d
1949-10-07|تأسيس ألمانيا الديمقراطية الشرقية الشيوعية عاصمتها برلين الشرقية|u1|d
1950-06-25|اندلاع الحرب الكورية بغزو القسم الشمالي للجنوب|u1|d
1951-09-01|تأسيس حلف الأنزوس|u1|d
1953-03-05|وفاة الزعيم السوفياتي ستالين|u1|s
1953-07-27|نهاية الحرب الكورية (اتفاقية الهدنة)|u1|d
1954-09-08|تأسيس حلف جنوب شرق آسيا (السياتو)|u1|s
1955-02-24|تأسيس حلف بغداد|u1|s
1955-04-18/24|مؤتمر باندونغ|u1|s
1955-05-05|دخول معاهدات باريس حيز التنفيذ واستعادة ألمانيا الغربية سيادتها|u1|d
1955-05-14|تأسيس حلف وارسو|u1|s
1956-02-14|تبني خروتشوف سياسة التعايش السلمي|u1|d
1956-04-17|حل مكتب الكومنفورم|u1|s
1956-10-29|العدوان الثلاثي على مصر|u1|s
1956-11-05|تهديد السوفيات باستعمال السلاح النووي ضد دول العدوان الثلاث|u1|d
1957-01-05|الإعلان عن مشروع أيزنهاور|u1|s
1959-09-15/18|زيارة خروتشوف إلى واشنطن|u1|d
1961-08-13|بناء جدار برلين|u1|s
1961-09-01/06|تأسيس حركة عدم الانحياز ببلغراد (يوغسلافيا)|u1|s
1962-02-07|فرض الحصار الاقتصادي الأمريكي على كوبا|u1|d
1962-10-22|فرض الحصار العسكري الأمريكي على كوبا|u1|d
1962-10-28|قرار سحب السوفيات للصواريخ من كوبا ونهاية الأزمة الكوبية|u1|d
1963-06-20|إنشاء الخط الهاتفي الأحمر|u1|s
1972-05-26|توقيع اتفاقية سالت الأولى للحد من الأسلحة الإستراتيجية|u1|s
1973-09-05/09|المؤتمر الرابع لحركة عدم الانحياز بالجزائر|u1|s
1979-06-18|توقيع اتفاقية سالت الثانية بفيينا|u1|s
1979-12-27|تدخل السوفيات عسكريا في أفغانستان|u1|s
1989-11-09|تحطيم جدار برلين|u1|s
1989-12-03/04|مؤتمر مالطا بين غورباتشوف وجورج بوش والإعلان عن زوال القطبية الثنائية|u1|s
1990-10-03|توحيد الألمانيتين|u1|s
1990-11-19/21|مؤتمر باريس وإعلان نهاية الحرب الباردة رسميا|u1|s
1991-06-28|حل منظمة الكوميكون|u1|s
1991-07-01|حل حلف وارسو|u1|s
1991-08-29|تعليق نشاط الحزب الشيوعي السوفياتي|u1|d
1991-12-21|مؤتمر ألما آتا وزوال الاتحاد السوفياتي وظهور الجمهوريات المستقلة|u1|s
1991-12-25|استقالة غورباتشوف من رئاسة الاتحاد السوفياتي|u1|s
1936-06-07|المؤتمر الإسلامي|u2|d
1943-02-10|بيان الشعب الجزائري|u2|s
1945-05-08|مظاهرات ومجازر ضد الجزائريين في سطيف وقالمة وخراطة|u2|s
1946-03-16|إعادة بناء الحركة الوطنية|u2|d
1947-02-15/16|إنشاء المنظمة الخاصة|u2|s
1947-09-20|القانون الخاص (دستور الجزائر)|u2|s
1954-03-23|إنشاء اللجنة الثورية للوحدة والعمل|u2|s
1954-06-23|اجتماع مجموعة 22 التاريخية|u2|s
1954-10-10|اجتماع لجنة الستة الأول|u2|s
1954-10-23|اجتماع لجنة الستة الثاني (اجتماع الحسم)|u2|s
1955-02-05|سقوط حكومة مانديس فرانس|u2|d
1955-02-15|تعيين جاك سوستال حاكما عاما للجزائر|u2|d
1955-04-03|إعلان حالة الطوارئ|u2|d
1955-08-20|هجومات الشمال القسنطيني|u2|s
1956-02-24|تأسيس الاتحاد العام للعمال الجزائريين|u2|s
1956-04-22|حل الاتحاد الديمقراطي للبيان الجزائري والتحاق فرحات عباس بالثورة|u2|d
1956-05-19|إضراب الطلبة الجزائريين والتحاقهم بالثورة|u2|s
1956-08-20|انعقاد مؤتمر الصومام|u2|s
1956-10-22|اختطاف طائرة قادة الوفد الخارجي للثورة بالمغرب|u2|s
1957-01-28/02-04|إضراب الثمانية أيام|u2|s
1958-02-08|قصف ساقية سيدي يوسف (تونس)|u2|s
1958-05-13|تمرد جنرالات فرنسا في الجزائر|u2|s
1958-06-01|تولي ديغول رئاسة الحكومة الفرنسية (تأسيس الجمهورية الخامسة)|u2|d
1958-09-19|تأسيس الحكومة الجزائرية المؤقتة|u2|s
1958-10-03|الإعلان عن مشروع قسنطينة|u2|s
1958-10-23|الإعلان عن مشروع سلم الشجعان (الأبطال)|u2|s
1960-12-11|مظاهرات الشعب الجزائري بالمدن الكبرى|u2|s
1961-05-20|مفاوضات إيفيان الأولى|u2|d
1961-10-17|مظاهرات الجزائريين في المهجر (فرنسا)|u2|s
1962-03-18|توقيع اتفاقيات إيفيان الثانية|u2|s
1962-03-19|وقف إطلاق النار|u2|s
1962-05-27/06-04|انعقاد مؤتمر طرابلس|u2|s
1962-07-01|استفتاء تقرير المصير|u2|s
1962-07-05|الاستقلال الرسمي للجزائر|u2|s
1962-08-16|انضمام الجزائر إلى جامعة الدول العربية|u2|s
1962-10-08|انضمام الجزائر إلى هيئة الأمم المتحدة|u2|s
1965-06-19|التصحيح الثوري وعزل بن بلة|u2|s
1971-02-24|تأميم المحروقات|u2|s
1978-12-27|وفاة الرئيس هواري بومدين|u2|s
1988-10-05|مظاهرات الشعب الجزائري ضد الأوضاع الاجتماعية والسياسية|u2|d
1989-02-23|دستور الجزائر الجديد وإقرار التعددية الحزبية|u2|d
1992-01-11|استقالة الرئيس الشاذلي بن جديد|u2|d
1917-11-02|صدور وعد بلفور|u3|d
1931-12-11|إنشاء منظمة الكومنولث|u3|s
1947-08-15|استقلال الهند|u3|s
1947-11-29|مشروع التقسيم الأممي لفلسطين (القرار 181)|u3|s
1948-05-14|إنهاء الانتداب البريطاني على فلسطين|u3|d
1948-05-15|الإعلان عن قيام دولة الاحتلال الإسرائيلي|u3|d
1948-05-15|الحرب العربية الإسرائيلية الأولى|u3|d
1952-07-23|الثورة المصرية|u3|s
1954-03-13/05-07|معركة ديان بيان فو بالهند الصينية|u3|s
1954-07-20|مؤتمر جنيف الخاص بالهند الصينية|u3|s
1956-07-26|تأميم قناة السويس|u3|s
1959-01-08|الإطاحة بنظام الجنرال باتيستا وفجر الثورة الكوبية|u3|d
1965-01-01|انطلاقة الثورة الفلسطينية المعاصرة بقيادة حركة فتح (حركة التحرير الوطني الفلسطيني)|u3|s
1967-06-05|الحرب العربية الإسرائيلية الثانية|u3|d
1970-03-20|تأسيس المنظمة الفرانكفونية|u3|s
1973-10-06|الحرب العربية الإسرائيلية الثالثة|u3|d
1973-10-21|إصدار القرار الأممي رقم 338|u3|d
1978-09-17|توقيع معاهدة كامب ديفيد|u3|d
1987-12-08|اندلاع الانتفاضة الأولى (حرب الحجارة)|u3|d
1988-11-15|الإعلان عن قيام دولة فلسطين في الجزائر|u3|s
1991-10-30|مؤتمر مدريد للسلام حول فلسطين|u3|d
1993-09-13|توقيع اتفاقية الحكم الذاتي (غزة - أريحا)|u3|d`;
const MON=['جانفي','فيفري','مارس','أفريل','ماي','جوان','جويلية','أوت','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const UNIT={u1:{n:'الوحدة 1',s:'الحرب الباردة',ic:'🌍'},u2:{n:'الوحدة 2',s:'الثورة الجزائرية',ic:'⭐'},u3:{n:'الوحدة 3',s:'فلسطين والعالم الثالث',ic:'🕊️'}};
// أقسام قادمة: غيّر soon إلى false عند إضافة محتواها
const SECTIONS=[
  {id:'people',ic:'👤',t:'الشخصيات',d:'من هو؟ وما دوره؟ مع بطاقات وألعاب',soon:false},
  {id:'terms', ic:'📖',t:'المصطلحات',d:'مصطلحات الوحدات الثلاث',soon:true},
  {id:'maps',  ic:'🗺️',t:'الخرائط',d:'خرائط الكتاب التفاعلية',soon:true}
];
const P2=n=>String(n).padStart(2,'0');
const E=HIST_RAW.trim().split('\n').map((l,i)=>{
  const [d,t,u,f]=l.split('|'); const [a,b]=d.split('/'); const [Y,M,D]=a.split('-').map(Number); let lab;
  if(!b) lab=P2(D)+' '+MON[M-1]+' '+Y;
  else if(b.length===2) lab=P2(D)+' - '+b+' '+MON[M-1]+' '+Y;
  else { const p=b.split('-').map(Number); lab=P2(D)+' '+MON[M-1]+' - '+P2(p[1])+' '+MON[p[0]-1]+' '+Y; }
  return {id:'h'+i,t,u,bac:f==='s',y:Y,k:a,lab};
});
const BY={}; E.forEach(e=>BY[e.id]=e);
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const hx=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function H(){
  if(!meta.hist||typeof meta.hist!=='object') meta.hist={};
  const h=meta.hist;
  if(!h.lv||typeof h.lv!=='object') h.lv={};
  if(!Array.isArray(h.wrong)) h.wrong=[];
  if(!h.best||typeof h.best!=='object') h.best={};
  if(!h.f||typeof h.f!=='object') h.f={u:'all',bac:false,wrong:false};
  return h;
}
const lv=id=>H().lv[id]||0;
function mark(e,ok){
  const h=H(); h.lv[e.id]=ok?Math.min(3,lv(e.id)+1):0;
  const w=h.wrong.indexOf(e.id);
  if(ok&&w>-1&&h.lv[e.id]>=2) h.wrong.splice(w,1);
  if(!ok&&w===-1) h.wrong.push(e.id);
  try{ bumpDay(ok); }catch(err){ saveMeta(); }
  saveMeta();
}
function pool(){const h=H(),f=h.f;return E.filter(e=>(f.u==='all'||e.u===f.u)&&(!f.wrong||h.wrong.includes(e.id)));}
function weakFirst(arr,n){return arr.map(e=>[lv(e.id)+Math.random()*1.6,e]).sort((a,b)=>a[0]-b[0]).slice(0,n).map(x=>x[1]);}
function toast(t,ty){ try{ showFloatingFeedback(t,ty||'bad'); }catch(e){} }

const HT={s:'home',timer:null};
function clearT(){ if(HT.timer){clearInterval(HT.timer);HT.timer=null;} }
function put(html){ HT.el.innerHTML='<div class="ht">'+html+'</div>'; }
const unitTag=e=>'<span class="ht-u">'+UNIT[e.u].ic+' '+UNIT[e.u].n+'</span>';
const dots=e=>'<span class="ht-dots" title="مستوى الحفظ">'+[1,2,3].map(n=>'<i class="'+(lv(e.id)>=n?'on':'')+'"></i>').join('')+'</span>';
const topbar=(title,extra)=>'<div class="ht-top"><button type="button" class="ht-back" data-act="home">↩ التاريخ</button><b>'+title+'</b><span>'+(extra||'')+'</span></div>';

window.__htState=function(){ return HT.s; };
window.openHistory=function(){ HT.s='choose'; clearT(); ST.view='hist'; render(); window.scrollTo({top:0}); };
window.openHistoryAt=function(k){ openHistory(); try{ ({dates:vHome,people:vPHome,terms:vTHome})[k](); }catch(e){} };
window.renderHistory=function(stage){
  HT.el=stage; stage.onclick=onClick; stage.onkeydown=onKey; stage.oninput=onInput; draw();
};
function draw(){ ({thome:vTHome,tcards:vTCards,tquiz:vTQuiz,ttf:vTTF,tmatch:vTMatch,tspeed:vTSpeed,tlet:vTLet,tlist:vTList,choose:vChoose,home:vHome,cards:vCards,quiz:vQuiz,order:vOrder,speed:vSpeed,match:vMatch,year:vYear,line:vLine,phome:vPHome,pcards:vPCards,pquiz:vPQuiz,pmatch:vPMatch,ptf:vPTF,plist:vPList}[HT.s]||vHome)(); }

/* ---------- اختيار القسم: تواريخ / شخصيات / مصطلحات ---------- */
function vChoose(){
  HT.s='choose'; clearT();
  const dk=E.filter(e=>lv(e.id)>=2).length, pk=PE.filter(x=>plv(x.id)>=2).length, tk=TE.filter(x=>tlv(x.id)>=2).length;
  const pc=(k,n)=>n?Math.round(k/n*100):0;
  const dP=pc(dk,E.length), pP=pc(pk,PE.length), tP=pc(tk,TE.length);
  const all=pc(dk+pk+tk,E.length+PE.length+TE.length);
  const streak=(typeof calcStreak==='function')?calcStreak():0;
  const lvl = all>=85 ? ['💎','المستوى الماسي'] : all>=60 ? ['⭐','المستوى الذهبي'] : all>=40 ? ['🥈','المستوى الفضي'] : all>=20 ? ['🥉','المستوى البرونزي'] : ['🌱','المستوى المبتدئ'];
  const card=(act,v,ic,nm,tt,p,soon)=>`<div class="hb-unit hb-hcard${soon?' soon':''}" role="button" tabindex="0" data-act="${act}"${v?' data-v="'+v+'"':''} aria-label="${nm}">
      <span class="go" aria-hidden="true">‹</span>
      <div class="ic" aria-hidden="true">${ic}</div>
      <div class="nm">${nm}</div>
      <div class="tt">${tt}</div>
      <div class="hb-bar"><i style="width:${soon?0:p}%"></i></div>
      <div class="pc">${soon?'قريبًا ✨':p+'%'}</div>
    </div>`;
  put(`<div class="ht-top"><button type="button" class="ht-back" data-act="back">↩ اختيار المادة</button><b>📜 التاريخ</b><span></span></div>
  <div class="hb-home">
  <section class="hb-banner">
    <div class="hb-in">
      <h2>📜 مادة <span class="en">التاريخ</span></h2>
      <svg class="hb-swoosh" viewBox="0 0 150 10" aria-hidden="true"><path d="M2 7 C 40 1, 95 1, 148 6" fill="none" stroke="#b9975b" stroke-width="2.4" stroke-linecap="round"/></svg>
      <p>تواريخ، شخصيات ومصطلحات البكالوريا!</p>
      <p class="hb-lead">ألعاب حفظ وترتيب زمني للوحدات الثلاث</p>
      <div class="hb-btns"><button type="button" class="hb-cta" data-act="dates">▶ ابدأ بالتواريخ</button></div>
    </div>
  </section>
  <section class="hb-stats" aria-label="تقدمك">
    <div class="hb-st"><span class="ico"><span class="${streak?'flame':''}">🔥</span></span><div class="tx"><span class="lb">أيام متتالية</span><span class="vl">${streak}</span></div></div>
    <div class="hb-st pg"><div class="tx"><span class="lb">نسبة التقدم</span><div class="row"><div class="hb-bar"><i style="width:${all}%"></i></div><b>${all}%</b></div></div></div>
    <div class="hb-st lv"><span class="ico">🏆</span><div class="tx"><span class="lb">مستواك الحالي</span><span class="vl">${lvl[1]} ${lvl[0]}</span></div></div>
  </section>
  <div class="hb-sec"><b>📖 أقسام المادة</b><small>اختر القسم الذي تريد مراجعته</small></div>
  <div class="hb-units hb-hist">
    ${card('dates','', '📅','التواريخ',E.length+' تاريخًا · تعرف '+dk,dP)}
    ${card('pgo','phome','👤','الشخصيات',PE.length+' شخصية · تعرف '+pk,pP)}
    ${card('msoon','','🗺️','الخرائط','خرائط الكتاب التفاعلية',0,true)}
    ${card('tgo','thome','📖','المصطلحات',TE.length+' مصطلحًا · تعرف '+tk,tP)}
  </div>
  </div>`);
}
/* ---------- الصفحة الرئيسية ---------- */
const GAMES=[
  {id:'cards',ic:'🃏',t:'بطاقات',d:'اقلب البطاقة: حدث ↔ تاريخ',min:1},
  {id:'quiz', ic:'❓',t:'اختبار',d:'كل التواريخ: متى؟ وماذا حدث؟',min:4},
  {id:'year', ic:'⌨️',t:'اكتب السنة',d:'تتذكّر السنة وتكتبها',min:1},
  {id:'order',ic:'⏳',t:'رتّب زمنيًا',d:'رتّب 4 أحداث من الأقدم للأحدث',min:4},
  {id:'speed',ic:'⚡',t:'أسبق أم أحدث؟',d:'تحدي 60 ثانية',min:2},
  {id:'match',ic:'🔗',t:'مطابقة',d:'اربط كل حدث بتاريخه',min:3},
  {id:'line', ic:'📅',t:'الخط الزمني',d:'تصفّح كل التواريخ مرتبة، مع إخفاء للمراجعة',min:1}
];
function vHome(){
  HT.s='home'; clearT();
  const h=H(),f=h.f,P=pool(),known=E.filter(e=>lv(e.id)>=2).length,pct=Math.round(known/E.length*100);
  const chip=(act,v,l,on)=>'<button type="button" class="ht-chip'+(on?' on':'')+'" data-act="'+act+'" data-v="'+v+'" aria-pressed="'+on+'">'+l+'</button>';
  put(`<div class="ht-top"><button type="button" class="ht-back" data-act="choose">↩ التاريخ</button><b>📅 التواريخ</b><span></span></div>
  <section class="ht-hero"><div class="ht-ring" style="--p:${pct}"><span>${pct}%</span></div>
    <div><h2>تواريخ البكالوريا</h2><p>${E.length} تاريخًا من الوحدات الثلاث. تعرف <b>${known}</b> منها.</p></div></section>
  <div class="ht-filters" role="group" aria-label="تصفية">
    ${chip('fu','all','الكل ('+E.length+')',f.u==='all')}${['u1','u2','u3'].map(u=>chip('fu',u,UNIT[u].ic+' '+UNIT[u].n+' ('+E.filter(e=>e.u===u).length+')',f.u===u)).join('')}
    ${chip('fw','1','🎯 أخطائي ('+h.wrong.length+')',!!f.wrong)}
  </div>
  <p class="ht-note">التصفية تنطبق على كل الأوضاع. المطابقة الحالية: <b>${P.length}</b> تاريخًا.</p>
  <div class="ht-games">${GAMES.map(g=>'<button type="button" class="ht-game" data-act="go" data-v="'+g.id+'"'+(P.length<g.min?' disabled':'')+'><span class="ic">'+g.ic+'</span><b>'+g.t+'</b><small>'+(P.length<g.min?'اختر تصفية أوسع':g.d)+'</small></button>').join('')}</div>`);
}

/* ---------- بطاقات ---------- */
function vCards(first){
  HT.s='cards'; clearT();
  if(first||!HT.c){ const P=pool(); if(!P.length){toast('لا توجد تواريخ ضمن التصفية');return vHome();}
    HT.c={deck:[...shuf(P.filter(e=>lv(e.id)<2)),...shuf(P.filter(e=>lv(e.id)>=2))],i:0,flip:false,rev:false}; }
  const c=HT.c,e=c.deck[c.i];
  const front=c.rev?'<div class="ht-date">'+e.lab+'</div>':'<div class="ht-ev">'+hx(e.t)+'</div>';
  const back =c.rev?'<div class="ht-ev">'+hx(e.t)+'</div>':'<div class="ht-date">'+e.lab+'</div>';
  put(topbar('بطاقات',(c.i+1)+' / '+c.deck.length)+`
  <div class="ht-tools"><button type="button" class="ht-mini" data-act="crev">${c.rev?'↔ الحدث أولًا':'↔ التاريخ أولًا'}</button><button type="button" class="ht-mini" data-act="cshuf">🔀 اخلط</button></div>
  <div class="ht-fc${c.flip?' flip':''}" data-act="cflip" tabindex="0" role="button" aria-label="اقلب البطاقة">
    <div class="meta">${unitTag(e)}${dots(e)}</div>
    <div class="body">${c.flip?back:front}</div>
    <div class="hint">${c.flip?'':'اضغط لعرض الإجابة'}</div></div>
  <div class="ht-two"><button type="button" class="ht-btn no" data-act="cno">لم أحفظه</button><button type="button" class="ht-btn yes" data-act="cyes">عرفته</button></div>
  <div class="ht-tools"><button type="button" class="ht-mini" data-act="cprev">السابقة</button><button type="button" class="ht-mini" data-act="cnext">التالية</button></div>`);
}
function cNext(){ const c=HT.c; c.i=(c.i+1)%c.deck.length; c.flip=false; vCards(); }

/* ---------- اختبار ---------- */
function dateOpts(e){
  const o=shuf(E.filter(x=>x.lab!==e.lab)).sort((a,b)=>Math.abs(a.y-e.y)-Math.abs(b.y-e.y)+(Math.random()-.5)*3);
  const seen=new Set([e.lab]),out=[e];
  for(const x of o){ if(seen.has(x.lab))continue; seen.add(x.lab); out.push(x); if(out.length===4)break; }
  return shuf(out);
}
function evOpts(e){
  const o=shuf(E.filter(x=>x.id!==e.id&&x.lab!==e.lab)).sort((a,b)=>(a.u===e.u?0:1)-(b.u===e.u?0:1));
  return shuf([e,...o.slice(0,3)]);
}
function vQuiz(first){
  HT.s='quiz'; clearT();
  if(first||!HT.q){ const P=pool(); if(P.length<4){toast('يلزم 4 تواريخ على الأقل');return vHome();}
    HT.q={items:weakFirst(P,P.length).map(e=>{const k=Math.random()<.6?'when':'what';return{e,k,o:k==='when'?dateOpts(e):evOpts(e)}}),i:0,score:0,miss:[],lock:false}; }
  const q=HT.q;
  if(q.i>=q.items.length) return quizEnd();
  const it=q.items[q.i],e=it.e,w=it.k==='when';
  put(topbar('اختبار',(q.i+1)+' / '+q.items.length)+`<div class="ht-prog"><i style="width:${q.i/q.items.length*100}%"></i></div>
  <div class="ht-q"><small>${w?'متى حدث هذا؟':'ماذا حدث في هذا التاريخ؟'}</small><div class="${w?'ht-ev':'ht-date'}">${w?hx(e.t):e.lab}</div></div>
  <div class="ht-opts">${it.o.map(o=>'<button type="button" class="ht-opt" data-act="qa" data-v="'+o.id+'">'+(w?o.lab:hx(o.t))+'</button>').join('')}</div>`);
}
function quizAnswer(b){
  const q=HT.q; if(q.lock)return; q.lock=true;
  const it=q.items[q.i],e=it.e,ok=b.dataset.v===e.id;
  HT.el.querySelectorAll('.ht-opt').forEach(x=>{x.disabled=true;if(x.dataset.v===e.id)x.classList.add('good');});
  if(!ok) b.classList.add('bad');
  mark(e,ok); if(ok)q.score++; else q.miss.push(e);
  setTimeout(()=>{ if(ST.view!=='hist'||HT.s!=='quiz'||HT.q!==q)return; q.i++; q.lock=false; vQuiz(); }, ok?650:1600);
}
function quizEnd(){
  const q=HT.q,n=q.items.length;
  if(q.score===n) try{confetti();}catch(e){}
  put(topbar('النتيجة')+`<div class="ht-res"><div class="big">${q.score}<small>/${n}</small></div><p>${q.score===n?'جولة كاملة بلا خطأ 👏':q.score>=n*.7?'نتيجة قوية':'راجع الأخطاء وأعد المحاولة'}</p>
  ${q.miss.length?'<ul>'+q.miss.map(e=>'<li><span>'+hx(e.t)+'</span><b>'+e.lab+'</b></li>').join('')+'</ul>':''}
  <div class="ht-two"><button type="button" class="ht-btn yes" data-act="go" data-v="quiz">جولة جديدة</button><button type="button" class="ht-btn" data-act="home">الرئيسية</button></div></div>`);
}

/* ---------- اكتب السنة ---------- */
const toLatin=s=>String(s).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d));
function vYear(first){
  HT.s='year'; clearT();
  if(first||!HT.y){ const P=pool(); if(!P.length){toast('لا توجد تواريخ ضمن التصفية');return vHome();}
    HT.y={items:weakFirst(P,P.length),i:0,score:0,miss:[],done:false}; }
  const y=HT.y; if(y.i>=y.items.length) return yearEnd();
  const e=y.items[y.i];
  put(topbar('اكتب السنة',(y.i+1)+' / '+y.items.length)+`<div class="ht-prog"><i style="width:${y.i/y.items.length*100}%"></i></div>
  <div class="ht-q"><small>في أي سنة حدث هذا؟</small><div class="ht-ev">${hx(e.t)}</div><div class="meta" style="justify-content:center;margin-top:10px">${unitTag(e)}</div></div>
  <form class="ht-yr" data-act="ysubmit" onsubmit="return false"><input id="htYr" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="مثال: 1954" aria-label="السنة"${y.done?' disabled':''}><button type="button" class="ht-btn yes" data-act="ysubmit">${y.done?'التالي':'تحقق'}</button></form>
  <div id="htYrMsg" class="ht-msg" aria-live="polite"></div>`);
  setTimeout(()=>{const i=$('#htYr');if(i&&!y.done)i.focus();},50);
}
function yearSubmit(){
  const y=HT.y,e=y.items[y.i];
  if(y.done){ y.done=false; y.i++; return vYear(); }
  const inp=$('#htYr'); const v=parseInt(toLatin(inp.value).replace(/\D/g,''),10);
  if(!v){ inp.focus(); return; }
  const ok=v===e.y; y.done=true; mark(e,ok);
  if(ok) y.score++; else y.miss.push(e);
  inp.disabled=true;
  const msg=$('#htYrMsg'); msg.className='ht-msg '+(ok?'good':'bad');
  msg.innerHTML=(ok?'✅ صحيح: ':'❌ الصحيح: ')+'<b>'+e.lab+'</b>';
  $('.ht-yr .ht-btn').textContent='التالي';
  $('.ht-yr .ht-btn').focus();
}
function yearEnd(){
  const y=HT.y,n=y.items.length; if(y.score===n) try{confetti();}catch(e){}
  put(topbar('النتيجة')+`<div class="ht-res"><div class="big">${y.score}<small>/${n}</small></div>
  ${y.miss.length?'<ul>'+y.miss.map(e=>'<li><span>'+hx(e.t)+'</span><b>'+e.lab+'</b></li>').join('')+'</ul>':'<p>كل السنوات صحيحة 👏</p>'}
  <div class="ht-two"><button type="button" class="ht-btn yes" data-act="go" data-v="year">جولة جديدة</button><button type="button" class="ht-btn" data-act="home">الرئيسية</button></div></div>`);
}

/* ---------- رتّب زمنيًا ---------- */
function newPuzzle(P){
  for(let t=0;t<30;t++){
    const s=weakFirst(shuf(P),Math.min(P.length,12)); const pick=[],ks=new Set();
    for(const e of shuf(s)){ if(ks.has(e.k))continue; ks.add(e.k); pick.push(e); if(pick.length===4)break; }
    if(pick.length===4) return pick;
  }
  return null;
}
function vOrder(first){
  HT.s='order'; clearT();
  if(first||!HT.o){ const P=pool(); if(P.length<4){toast('يلزم 4 تواريخ على الأقل');return vHome();}
    const puz=[]; for(let i=0;i<6;i++){const p=newPuzzle(P); if(p)puz.push(p);} if(!puz.length){toast('لا تكفي تواريخ مختلفة');return vHome();}
    HT.o={puz,i:0,score:0,sel:[],shown:null,checked:false}; }
  const o=HT.o; if(o.i>=o.puz.length) return orderEnd();
  const p=o.shown||(o.shown=shuf(o.puz[o.i]));
  const right=[...o.puz[o.i]].sort((a,b)=>a.k<b.k?-1:a.k>b.k?1:0);
  put(topbar('رتّب زمنيًا',(o.i+1)+' / '+o.puz.length)+`<div class="ht-prog"><i style="width:${o.i/o.puz.length*100}%"></i></div>
  <p class="ht-note" style="text-align:center">اضغط الأحداث من الأقدم إلى الأحدث</p>
  <div class="ht-opts">${p.map(e=>{const pos=o.sel.indexOf(e.id);const rp=right.indexOf(e);
    const cls=o.checked?(pos===rp?' good':' bad'):(pos>-1?' sel':'');
    return '<button type="button" class="ht-opt ord'+cls+'" data-act="oclick" data-v="'+e.id+'"'+(o.checked?' disabled':'')+'><span class="no">'+(pos>-1?pos+1:'')+'</span><span>'+hx(e.t)+(o.checked?'<small class="ht-dd">'+e.lab+'</small>':'')+'</span></button>';}).join('')}</div>
  <div class="ht-two">${o.checked?'<button type="button" class="ht-btn yes" data-act="onext" style="grid-column:1/-1">التالي</button>':'<button type="button" class="ht-btn" data-act="oundo"'+(o.sel.length?'':' disabled')+'>تراجع</button><button type="button" class="ht-btn" data-act="oreset"'+(o.sel.length?'':' disabled')+'>مسح</button>'}</div>`);
}
function orderClick(id){
  const o=HT.o; if(o.checked||o.sel.includes(id))return;
  o.sel.push(id);
  if(o.sel.length===o.puz[o.i].length){
    const right=[...o.puz[o.i]].sort((a,b)=>a.k<b.k?-1:a.k>b.k?1:0).map(e=>e.id);
    const all=o.sel.every((x,i)=>x===right[i]); o.checked=true;
    o.puz[o.i].forEach(e=>mark(e,o.sel.indexOf(e.id)===right.indexOf(e.id)));
    if(all)o.score++;
  }
  vOrder();
}
function orderEnd(){
  const o=HT.o,n=o.puz.length; if(o.score===n) try{confetti();}catch(e){}
  put(topbar('النتيجة')+`<div class="ht-res"><div class="big">${o.score}<small>/${n}</small></div><p>ترتيب صحيح كاملًا في ${o.score} من ${n} جولات</p>
  <div class="ht-two"><button type="button" class="ht-btn yes" data-act="go" data-v="order">جولة جديدة</button><button type="button" class="ht-btn" data-act="home">الرئيسية</button></div></div>`);
}

/* ---------- أسبق أم أحدث ---------- */
function newPair(P){
  for(let t=0;t<40;t++){ const a=P[Math.floor(Math.random()*P.length)],b=P[Math.floor(Math.random()*P.length)]; if(a.k!==b.k) return [a,b]; }
  return null;
}
function vSpeed(first){
  HT.s='speed';
  if(first||!HT.sp){ clearT(); const P=pool(); if(P.length<2){toast('يلزم تاريخان على الأقل');return vHome();}
    HT.sp={t:60,score:0,streak:0,best:0,pair:newPair(P),over:false,lock:false};
    HT.timer=setInterval(()=>{
      if(ST.view!=='hist'||HT.s!=='speed'||!HT.sp){clearT();return;}
      HT.sp.t--; const el=$('#htT'); if(el)el.textContent=HT.sp.t;
      if(HT.sp.t<=0){clearT();HT.sp.over=true;vSpeed();}
    },1000); }
  const s=HT.sp;
  if(s.over||!s.pair){
    const h=H(),prev=h.best.speed||0,rec=s.score>prev; if(rec){h.best.speed=s.score;saveMeta();}
    return put(topbar('النتيجة')+`<div class="ht-res"><div class="big">${s.score}</div><p>إجابة صحيحة في 60 ثانية · أطول سلسلة ${s.best}</p><p>${rec?'🏆 رقم قياسي جديد!':'أفضل نتيجة لك: '+Math.max(prev,s.score)}</p>
    <div class="ht-two"><button type="button" class="ht-btn yes" data-act="go" data-v="speed">العب مجددًا</button><button type="button" class="ht-btn" data-act="home">الرئيسية</button></div></div>`);
  }
  const [a,b]=s.pair;
  put(topbar('أسبق أم أحدث؟','')+`<div class="ht-sp"><span class="t">⏱ <b id="htT">${s.t}</b></span><span>✅ ${s.score}</span><span>🔥 ${s.streak}</span></div>
  <p class="ht-note" style="text-align:center">أي الحدثين وقع أولًا؟ اضغط الأسبق</p>
  <div class="ht-opts"><button type="button" class="ht-opt big" data-act="sp" data-v="0">${hx(a.t)}</button><div class="ht-vs">أم</div><button type="button" class="ht-opt big" data-act="sp" data-v="1">${hx(b.t)}</button></div>`);
}
function speedPick(b){
  const s=HT.sp; if(s.lock||s.over)return; s.lock=true;
  const [x,y]=s.pair,first=x.k<y.k?0:1,pick=+b.dataset.v,ok=pick===first;
  b.classList.add(ok?'good':'bad');
  const w=HT.el.querySelectorAll('.ht-opt'); if(!ok&&w[first])w[first].classList.add('good');
  mark(ok?(first===0?x:y):(first===0?x:y),ok);
  if(ok){s.score++;s.streak++;if(s.streak>s.best)s.best=s.streak;}else s.streak=0;
  setTimeout(()=>{ if(HT.sp!==s||s.over||HT.s!=='speed')return; s.lock=false; s.pair=newPair(pool()); vSpeed(); }, ok?350:1100);
}

/* ---------- مطابقة ---------- */
function vMatch(first){
  HT.s='match';
  if(first||!HT.m){ clearT(); const P=pool(),seen=new Set(),pick=[];
    for(const e of shuf(P)){ if(seen.has(e.lab))continue; seen.add(e.lab); pick.push(e); if(pick.length===6)break; }
    if(pick.length<3){toast('يلزم 3 تواريخ مختلفة على الأقل');return vHome();}
    HT.m={pick,L:shuf(pick),R:shuf(pick),sel:null,done:new Set(),wrong:0,t0:Date.now(),over:false};
    HT.timer=setInterval(()=>{ if(ST.view!=='hist'||HT.s!=='match'||!HT.m||HT.m.over){clearT();return;} const c=$('#htClock');if(c)c.textContent=((Date.now()-HT.m.t0)/1000).toFixed(1); },100); }
  const m=HT.m;
  if(m.over){
    const h=H(),t=m.time,prev=h.best.match,rec=!prev||t<prev; if(rec){h.best.match=t;saveMeta();}
    return put(topbar('النتيجة')+`<div class="ht-res"><div class="big">${t.toFixed(1)}<small> ث</small></div><p>${m.wrong?'أخطأت '+m.wrong+' مرة':'بلا أي خطأ 👏'}</p><p>${rec?'🏆 أسرع وقت لك!':'أسرع وقت: '+prev.toFixed(1)+' ث'}</p>
    <div class="ht-two"><button type="button" class="ht-btn yes" data-act="go" data-v="match">لعبة جديدة</button><button type="button" class="ht-btn" data-act="home">الرئيسية</button></div></div>`);
  }
  put(topbar('مطابقة','⏱ <b id="htClock">'+((Date.now()-m.t0)/1000).toFixed(1)+'</b>')+`<p class="ht-note" style="text-align:center">اضغط الحدث ثم تاريخه</p>
  <div class="ht-mg"><div>${m.L.map(e=>'<button type="button" class="ht-tile ev'+(m.done.has(e.id)?' done':'')+(m.sel&&m.sel.s==='L'&&m.sel.id===e.id?' sel':'')+'" data-act="mt" data-s="L" data-v="'+e.id+'">'+hx(e.t)+'</button>').join('')}</div>
  <div>${m.R.map(e=>'<button type="button" class="ht-tile dt'+(m.done.has(e.id)?' done':'')+(m.sel&&m.sel.s==='R'&&m.sel.id===e.id?' sel':'')+'" data-act="mt" data-s="R" data-v="'+e.id+'">'+e.lab+'</button>').join('')}</div></div>`);
}
function matchTap(b){
  const m=HT.m,s=b.dataset.s,id=b.dataset.v; if(m.done.has(id)||m.over)return;
  if(!m.sel||m.sel.s===s){ m.sel={s,id}; return vMatch(); }
  const a=m.sel; m.sel=null;
  if(a.id===id){ m.done.add(id); mark(BY[id],true);
    if(m.done.size===m.pick.length){ m.over=true; m.time=(Date.now()-m.t0)/1000; clearT(); try{confetti();}catch(e){} }
    return vMatch(); }
  m.wrong++; mark(BY[a.s==='L'?a.id:id],false);
  const all=HT.el.querySelectorAll('.ht-tile'); all.forEach(t=>{ if(t===b||(t.dataset.s===a.s&&t.dataset.v===a.id)) t.classList.add('shake'); });
  setTimeout(()=>{ if(HT.s==='match'&&HT.m===m) vMatch(); }, 450);
}

/* ---------- الخط الزمني ---------- */
function vLine(){
  HT.s='line'; clearT(); const L=HT.l||(HT.l={cover:'none',rev:new Set()});
  const P=pool().sort((a,b)=>a.k<b.k?-1:a.k>b.k?1:0);
  const ch=(v,l)=>'<button type="button" class="ht-chip'+(L.cover===v?' on':'')+'" data-act="lcov" data-v="'+v+'">'+l+'</button>';
  let last='';
  const rows=P.map(e=>{
    const yr=e.y!==last?'<div class="ht-year">'+e.y+'</div>':''; last=e.y;
    const hideD=L.cover==='dates'&&!L.rev.has(e.id), hideE=L.cover==='events'&&!L.rev.has(e.id);
    return yr+'<div class="ht-row" data-act="lrev" data-v="'+e.id+'"><div class="d">'+(hideD?'<span class="mask">اضغط للإظهار</span>':e.lab)+'</div><div class="e">'+(hideE?'<span class="mask">اضغط للإظهار</span>':hx(e.t))+'</div><div class="m">'+dots(e)+'</div></div>';
  }).join('');
  put(topbar('الخط الزمني',P.length+' تاريخ')+`<div class="ht-filters">${ch('none','عرض الكل')}${ch('dates','🙈 أخفِ التواريخ')}${ch('events','🙈 أخفِ الأحداث')}</div>
  <p class="ht-note">غيّر التصفية من صفحة التواريخ.</p>
  <div class="ht-line">${rows||'<div class="empty">لا توجد تواريخ ضمن التصفية</div>'}</div>`);
}

/* ---------- 📖 المصطلحات ---------- */
/* لإضافة مصطلح: سطر في آخر TRAW بالشكل  المصطلح|u1|التعريف  (لا تغيّر ترتيب القديم) */
const TRAW=`الحرب العالمية الثانية|u1|صراع عالمي (1939-1945) بين دول المحور ودول الحلفاء، انتهى بانتصار الحلفاء.
دول المحور|u1|الحلف العسكري الذي ضم ألمانيا وإيطاليا واليابان في الحرب العالمية الثانية.
دول الحلفاء|u1|الحلف المضاد للمحور، ضم بريطانيا وفرنسا والاتحاد السوفياتي والولايات المتحدة.
الفاشية|u1|نظام سياسي متطرف يقوم على الديكتاتورية والقومية والتوسع، ظهر في إيطاليا مع موسوليني.
النازية|u1|إيديولوجيا عنصرية متطرفة حكمت ألمانيا بقيادة هتلر.
الليبرالية|u1|مذهب يقوم على الحرية الفردية الاقتصادية والسياسية وتقليص تدخل الدولة.
الرأسمالية|u1|نظام اقتصادي قائم على الملكية الخاصة لوسائل الإنتاج والمنافسة الحرة وتحقيق الربح.
الاشتراكية|u1|نظام اقتصادي اجتماعي يقوم على الملكية العامة لوسائل الإنتاج وتدخل الدولة لتحقيق العدالة.
الشيوعية|u1|فكر يدعو إلى مجتمع بلا طبقات تُملك فيه وسائل الإنتاج جماعيًا.
الاتحاد السوفياتي|u1|دولة شيوعية فدرالية في شرق أوروبا وشمال آسيا، قامت سنة 1922 وانهارت سنة 1991.
الإيديولوجيا|u1|مجموعة أفكار ومعتقدات سياسية واقتصادية تحكم رؤية جماعة أو دولة للعالم.
العالم الثالث|u1|مصطلح أطلقه ألفريد صوفي على الدول حديثة الاستقلال التي تعاني التخلف الاقتصادي.
الإمبريالية|u1|سياسة توسع دولة قوية بالسيطرة على شعوب وأراضي أخرى واستغلال ثرواتها.
الاستعمار التقليدي|u1|احتلال عسكري مباشر لأراضي الغير والسيطرة على ثرواتها وشعوبها.
الحرب الباردة|u1|صراع غير مباشر بلا مواجهة عسكرية مباشرة بين المعسكرين الغربي والشرقي بعد 1945.
الكتلة الغربية|u1|المعسكر الرأسمالي بقيادة الولايات المتحدة، ويتبنى الليبرالية.
الكتلة الشرقية|u1|المعسكر الاشتراكي بقيادة الاتحاد السوفياتي، ويتبنى النظام الشيوعي.
الستار الحديدي|u1|عبارة أطلقها تشرشل سنة 1946 لوصف الحاجز الذي عزل أوروبا الشرقية الشيوعية عن الغربية.
سياسة الاحتواء|u1|نهج أمريكي لمحاصرة المد الشيوعي ومنع انتشاره.
مبدأ ترومان|u1|إعلان أمريكي سنة 1947 بدعم اليونان وتركيا لمواجهة الخطر الشيوعي.
مشروع مارشال|u1|مساعدات اقتصادية أمريكية لإعادة إعمار أوروبا الغربية ومنع تمدد الشيوعية.
مبدأ جدانوف|u1|إعلان سوفياتي سنة 1947 يقسم العالم إلى معسكرين متصارعين.
الكومنفورم|u1|مكتب الإعلام الشيوعي، أُنشئ سنة 1947 لتنسيق نشاط الأحزاب الشيوعية.
الكوميكون|u1|منظمة التعاون الاقتصادي في المعسكر الشرقي، أُنشئت سنة 1949.
الحلف الأطلسي|u1|حلف عسكري غربي (الناتو) تأسس سنة 1949 بقيادة الولايات المتحدة.
حلف وارسو|u1|حلف عسكري شرقي بقيادة السوفيات تأسس سنة 1955 ردًا على الناتو.
حلف بغداد|u1|حلف غربي في الشرق الأوسط تأسس سنة 1955 لمحاصرة الاتحاد السوفياتي.
سياسة الأحلاف|u1|بناء تكتلات عسكرية وسياسية متقابلة بين المعسكرين.
التعايش السلمي|u1|مبدأ طرحه خرتشوف يدعو إلى بقاء المعسكرين جنبًا إلى جنب وتجنب المواجهة المسلحة.
الانفراج الدولي|u1|مرحلة تراجع فيها التوتر بين المعسكرين، وفيها وُقّعت اتفاقيات سالت.
حركة عدم الانحياز|u1|تكتل دول رفضت الانضمام إلى أي من المعسكرين، تأسست ببلغراد سنة 1961.
مؤتمر باندونغ|u1|اجتماع آسيوي أفريقي سنة 1955 أرسى مبادئ التضامن ورفض الاستعمار والأحلاف.
أزمة الصواريخ الكوبية|u1|مواجهة سنة 1962 بين القوتين العظميين بعد نصب السوفيات أسلحة نووية في جزيرة قرب السواحل الأمريكية، وكادت تشعل حربًا نووية.
جدار برلين|u1|حاجز أقامته ألمانيا الشرقية سنة 1961 بين شطري عاصمتها، وسقط سنة 1989.
البيريسترويكا|u1|سياسة إعادة بناء النظام السوفياتي اقتصاديًا وسياسيًا قادها غورباتشوف.
الغلاسنوست|u1|سياسة الشفافية والانفتاح التي أعلنها غورباتشوف.
القطبية الثنائية|u1|نظام دولي تتقاسم فيه قوتان عظميان النفوذ، هما الولايات المتحدة والسوفيات.
الأحادية القطبية|u1|نظام دولي تهيمن عليه قوة واحدة هي الولايات المتحدة بعد سنة 1991.
النظام الدولي الجديد|u1|عبارة أعلنها بوش الأب بعد حرب الخليج تعني زعامة أمريكا للعالم.
حق الفيتو|u1|حق الدول الخمس دائمة العضوية في مجلس الأمن في إبطال أي قرار.
هيئة الأمم المتحدة|u1|منظمة دولية أُسست سنة 1945 لحفظ السلم والأمن الدوليين.
المنظمة الخاصة|u2|تنظيم سري شبه عسكري أسسها حزب الشعب سنة 1947 للتحضير للكفاح المسلح.
اللجنة الثورية للوحدة والعمل|u2|هيئة تأسست في مارس 1954 لتوحيد الحركة الوطنية والتحضير للثورة.
مجموعة 22|u2|مجموعة من 22 مناضلًا اجتمعوا في جوان 1954 وقرروا تفجير الثورة المسلحة.
جبهة التحرير الوطني|u2|التنظيم السياسي الذي قاد الثورة المسلحة منذ أول نوفمبر 1954.
جيش التحرير الوطني|u2|الجناح العسكري للتنظيم السياسي الذي فجّر الثورة سنة 1954.
مؤتمر الصومام|u2|اجتماع 20 أوت 1956 الذي نظّم الثورة سياسيًا وعسكريًا.
مؤتمر طرابلس|u2|اجتماع سنة 1962 الذي أقر برنامجًا لبناء الدولة الجزائرية المستقلة.
الحكومة الجزائرية المؤقتة|u2|هيئة تنفيذية تأسست في 19 سبتمبر 1958 لتمثل الثورة سياسيًا ودبلوماسيًا.
الاتحاد العام للعمال الجزائريين|u2|نقابة تأسست في 24 فيفري 1956 لتعبئة العمال لدعم الثورة.
مشروع سوستال|u2|خطة إصلاحية فرنسية سنة 1955 هدفه دمج الجزائريين وعزلهم عن الثورة.
مشروع قسنطينة|u2|خطة اقتصادية واجتماعية فرنسية سنة 1958 لعزل الشعب عن الثورة.
خطّا شال وموريس|u2|حواجز كهربائية ملغمة على الحدود لمنع وصول السلاح إلى الثورة.
المحتشدات|u2|معسكرات تجميع قسري للسكان لعزلهم عن جيش التحرير ومراقبتهم.
القرصنة الجوية|u2|اختطاف فرنسا طائرة قادة الوفد الخارجي للثورة في 22 أكتوبر 1956.
اتفاقيات إيفيان|u2|وثائق التسوية الموقّعة يوم 18 مارس 1962 التي أنهت الحرب وفتحت طريق الاستقلال.
منظمة الجيش السري|u2|تنظيم إرهابي فرنسي استعماري حاول إفشال استقلال الجزائر.
الأقدام السوداء|u2|الأوروبيون المستوطنون في الجزائر خلال الفترة الاستعمارية.
التأميمات|u2|نقل ملكية ثروات وشركات إلى الدولة، ومنها تأميم المحروقات سنة 1971.
الاستعمار الجديد|u3|هيمنة اقتصادية وسياسية غير مباشرة على الدول المستقلة بعد رحيل الاحتلال العسكري.
التبعية|u3|ارتباط اقتصاد الدول النامية وسياستها بالدول المتقدمة.
الحدود الموروثة|u3|خطوط فاصلة رسمها الاستعمار بين الدول، وأصبحت سببًا في نزاعات بعد الاستقلال.
الحروب الأهلية|u3|نزاعات مسلحة داخل الدولة الواحدة بين مكوناتها.
الكومنولث|u3|منظمة تضم بريطانيا ومستعمراتها السابقة، أُنشئت سنة 1931.
الحكم الذاتي|u3|تسيير منطقة شؤونها الداخلية مع بقائها تابعة للدولة المركزية.
الانتفاضة|u3|ثورة شعبية فلسطينية ضد الاحتلال الإسرائيلي، اندلعت سنة 1987.
معاهدات السلام|u3|اتفاقيات تُوقّع بين العرب وإسرائيل، مثل معاهدة كامب ديفيد.
المنظمات الصهيونية|u3|تنظيمات يهودية سعت لإقامة دولة لليهود في فلسطين.`;
const TE=TRAW.trim().split('\n').map((l,i)=>{const a=l.split('|');return{id:'t'+i,n:a[0],u:a[1],d:a[2]};});
const TBY={}; TE.forEach(x=>TBY[x.id]=x);
function HTm(){
  if(!meta.histt||typeof meta.histt!=='object') meta.histt={};
  const h=meta.histt;
  if(!h.lv||typeof h.lv!=='object') h.lv={};
  if(!Array.isArray(h.wrong)) h.wrong=[];
  if(!h.best||typeof h.best!=='object') h.best={};
  if(!h.f||typeof h.f!=='object') h.f={u:'all',wrong:false};
  return h;
}
const tlv=id=>HTm().lv[id]||0;
function tmark(x,ok){
  const h=HTm(); h.lv[x.id]=ok?Math.min(3,tlv(x.id)+1):0;
  const w=h.wrong.indexOf(x.id);
  if(ok&&w>-1&&h.lv[x.id]>=2) h.wrong.splice(w,1);
  if(!ok&&w===-1) h.wrong.push(x.id);
  try{ bumpDay(ok); }catch(err){ saveMeta(); }
  saveMeta();
}
function tpool(){const h=HTm(),f=h.f;return TE.filter(x=>(f.u==='all'||x.u===f.u)&&(!f.wrong||h.wrong.includes(x.id)));}
function tweak(arr,n){return arr.map(x=>[tlv(x.id)+Math.random()*1.6,x]).sort((a,b)=>a[0]-b[0]).slice(0,n).map(x=>x[1]);}
const tdots=x=>'<span class="ht-dots" title="مستوى الحفظ">'+[1,2,3].map(n=>'<i class="'+(tlv(x.id)>=n?'on':'')+'"></i>').join('')+'</span>';
const tunit=x=>'<span class="ht-u">'+UNIT[x.u].ic+' '+UNIT[x.u].n+'</span>';
const ttop=(title,extra)=>'<div class="ht-top"><button type="button" class="ht-back" data-act="thome">↩ المصطلحات</button><b>'+title+'</b><span>'+(extra||'')+'</span></div>';
const TCL=[[0,1,2,3,4],[5,6,7,8,10],[11,12,13,59,60],[9,14,15,16,17],[18,19,20,21,22,23],[24,25,26,27],[28,29,34,35],[30,31],[32,33],[36,37,38],[39,40],[41,42,43,44,45],[46,47,48,49],[50,51,52,53,54],[55,56,57],[64,65,66,67],[61,62,63]];
const TG={}; TCL.forEach((c,k)=>c.forEach(i=>{ if(TE[i]) TG[TE[i].id]='c'+k; }));
const TFAM={c0:'ideo',c1:'ideo',c2:'col',c15:'col',c16:'col',c3:'cw',c4:'cw',c5:'cw',c6:'cw',c7:'cw',c8:'cw',c9:'cw',c10:'cw',c11:'dz',c12:'dz',c13:'dz',c14:'dz'};
function tNear(x,n){ return pickSimilar(x,TE,n,y=>TG[y.id],y=>TFAM[TG[y.id]]); }
const TGAMES=[
  {id:'cards',  ic:'🃏',t:'بطاقات',d:'المصطلح ↔ تعريفه',min:1},
  {id:'quiz',   ic:'❓',t:'ما المصطلح؟',d:'يظهر التعريف، اختر المصطلح',min:4},
  {id:'mean',   ic:'💡',t:'ما معناه؟',d:'يظهر المصطلح، اختر تعريفه',min:4},
  {id:'tf',     ic:'⚖️',t:'صح أم خطأ',d:'هل هذا تعريف هذا المصطلح؟',min:4},
  {id:'match',  ic:'🔗',t:'مطابقة',d:'اربط كل مصطلح بتعريفه بالسرعة',min:3},
  {id:'speed',  ic:'⚡',t:'تحدي 60 ثانية',d:'كم تعريفًا تصحّح في دقيقة؟',min:4},
  {id:'letters',ic:'🔤',t:'رتّب الحروف',d:'ركّب المصطلح من حروف مبعثرة',min:3},
  {id:'list',   ic:'📚',t:'القائمة',d:'ابحث واقرأ كل التعريفات',min:1}
];
function tGo(v){
  if(v==='thome') return vTHome();
  ({cards:()=>vTCards(true),quiz:()=>vTQuiz(true,'who'),mean:()=>vTQuiz(true,'mean'),tf:()=>vTTF(true),match:()=>vTMatch(true),speed:()=>vTSpeed(true),letters:()=>vTLet(true),list:()=>vTList()})[v]();
  window.scrollTo({top:0});
}
function vTHome(){
  HT.s='thome'; clearT();
  const h=HTm(),f=h.f,P=tpool(),known=TE.filter(x=>tlv(x.id)>=2).length,pct=Math.round(known/TE.length*100);
  const chip=(act,v,l,on)=>'<button type="button" class="ht-chip'+(on?' on':'')+'" data-act="'+act+'" data-v="'+v+'" aria-pressed="'+on+'">'+l+'</button>';
  put(`<div class="ht-top"><button type="button" class="ht-back" data-act="choose">↩ التاريخ</button><b>📖 المصطلحات</b><span></span></div>
  <section class="ht-hero"><div class="ht-ring" style="--p:${pct}"><span>${pct}%</span></div>
    <div><h2>مصطلحات البكالوريا</h2><p>${TE.length} مصطلحًا من الوحدات الثلاث. تعرف <b>${known}</b> منها.${h.best.speed?' أفضل تحدٍّ: <b>'+h.best.speed+'</b>.':''}</p></div></section>
  <div class="ht-filters" role="group" aria-label="تصفية">
    ${chip('tfu','all','الكل ('+TE.length+')',f.u==='all')}${['u1','u2','u3'].map(u=>chip('tfu',u,UNIT[u].ic+' '+UNIT[u].n+' ('+TE.filter(x=>x.u===u).length+')',f.u===u)).join('')}
    ${chip('tfw','1','🎯 أخطائي ('+h.wrong.length+')',!!f.wrong)}
  </div>
  <p class="ht-note">التصفية تنطبق على كل الألعاب. الحالية: <b>${P.length}</b> مصطلحًا.</p>
  <div class="ht-games">${TGAMES.map(g=>'<button type="button" class="ht-game" data-act="tgo" data-v="'+g.id+'"'+(P.length<g.min?' disabled':'')+'><span class="ic">'+g.ic+'</span><b>'+g.t+'</b><small>'+(P.length<g.min?'اختر تصفية أوسع':g.d)+'</small></button>').join('')}</div>`);
}
/* بطاقات */
function vTCards(first){
  HT.s='tcards'; clearT();
  if(first||!HT.tc){ const P=tpool(); if(!P.length){toast('لا توجد مصطلحات ضمن التصفية');return vTHome();}
    HT.tc={deck:[...shuf(P.filter(x=>tlv(x.id)<2)),...shuf(P.filter(x=>tlv(x.id)>=2))],i:0,flip:false,rev:false}; }
  const c=HT.tc,x=c.deck[c.i];
  const nameSide='<div class="ht-ev">'+hx(x.n)+'</div>', descSide='<div class="ht-txt"><b>'+hx(x.n)+'</b><p>'+hx(x.d)+'</p></div>';
  const front=c.rev?descSide:nameSide, back=c.rev?nameSide:descSide;
  put(ttop('بطاقات',(c.i+1)+' / '+c.deck.length)+`
  <div class="ht-tools"><button type="button" class="ht-mini" data-act="tcrev">${c.rev?'↔ المصطلح أولًا':'↔ التعريف أولًا'}</button><button type="button" class="ht-mini" data-act="tcshuf">🔀 اخلط</button></div>
  <div class="ht-fc${c.flip?' flip':''}" data-act="tcflip" tabindex="0" role="button" aria-label="اقلب البطاقة">
    <div class="meta">${tunit(x)}${tdots(x)}</div><div class="body">${c.flip?back:front}</div>
    <div class="hint">${c.flip?'':'اضغط لعرض الإجابة'}</div></div>
  <div class="ht-two"><button type="button" class="ht-btn no" data-act="tcno">لم أحفظه</button><button type="button" class="ht-btn yes" data-act="tcyes">عرفته</button></div>
  <div class="ht-tools"><button type="button" class="ht-mini" data-act="tcprev">السابقة</button><button type="button" class="ht-mini" data-act="tcnext">التالية</button></div>`);
}
function tcNext(){ const c=HT.tc; c.i=(c.i+1)%c.deck.length; c.flip=false; vTCards(); }
/* اختبار (ما المصطلح؟ / ما معناه؟) */
function vTQuiz(first,kind){
  HT.s='tquiz'; clearT();
  if(first||!HT.tq){ const P=tpool(); if(P.length<4){toast('يلزم 4 مصطلحات على الأقل');return vTHome();}
    HT.tq={kind,items:tweak(P,P.length).map(x=>({x,o:shuf([x,...tNear(x,3)])})),i:0,score:0,miss:[],lock:false}; }
  const q=HT.tq; if(q.i>=q.items.length) return tQuizEnd();
  const it=q.items[q.i],x=it.x,w=q.kind==='who';
  put(ttop(w?'ما المصطلح؟':'ما معناه؟',(q.i+1)+' / '+q.items.length)+`<div class="ht-prog"><i style="width:${q.i/q.items.length*100}%"></i></div>
  <div class="ht-q"><small>${w?'أي مصطلح يدل عليه هذا التعريف؟':'ما تعريف هذا المصطلح؟'}</small>${w?'<div class="ht-clue">'+hx(maskName(x.d,x.n))+'</div>':'<div class="ht-ev">'+hx(x.n)+'</div>'}</div>
  <div class="ht-opts">${it.o.map(o=>'<button type="button" class="ht-opt" data-act="tqa" data-v="'+o.id+'"'+(w?'':' style="font-size:14.5px"')+'>'+hx(w?o.n:maskName(o.d,x.n))+'</button>').join('')}</div>`);
}
function tQuizAnswer(b){
  const q=HT.tq; if(q.lock)return; q.lock=true;
  const it=q.items[q.i],x=it.x,ok=b.dataset.v===x.id;
  HT.el.querySelectorAll('.ht-opt').forEach(e=>{e.disabled=true;if(e.dataset.v===x.id)e.classList.add('good');});
  if(!ok) b.classList.add('bad');
  tmark(x,ok); if(ok)q.score++; else q.miss.push(x);
  setTimeout(()=>{ if(ST.view!=='hist'||HT.s!=='tquiz'||HT.tq!==q)return; q.i++; q.lock=false; vTQuiz(); }, ok?700:2000);
}
function tQuizEnd(){
  const q=HT.tq,n=q.items.length; if(q.score===n) try{confetti();}catch(e){}
  put(ttop('النتيجة')+`<div class="ht-res"><div class="big">${q.score}<small>/${n}</small></div><p>${q.score===n?'جولة كاملة بلا خطأ 👏':q.score>=n*.7?'نتيجة قوية':'راجع الأخطاء وأعد المحاولة'}</p>
  ${q.miss.length?'<ul>'+q.miss.map(x=>'<li><b>'+hx(x.n)+'</b><span>'+hx(x.d)+'</span></li>').join('')+'</ul>':''}
  <div class="ht-two"><button type="button" class="ht-btn yes" data-act="tgo" data-v="${q.kind==='who'?'quiz':'mean'}">جولة جديدة</button><button type="button" class="ht-btn" data-act="thome">المصطلحات</button></div></div>`);
}
/* صح أم خطأ */
function vTTF(first){
  HT.s='ttf'; clearT();
  if(first||!HT.tt){ const P=tpool(); if(P.length<4){toast('يلزم 4 مصطلحات على الأقل');return vTHome();}
    HT.tt={items:tweak(P,P.length).map(x=>{ let y=x,truth=Math.random()<.5; if(!truth){ const c=tNear(x,1)[0]; if(c) y=c; else truth=true; } return {x,y,truth}; }),i:0,score:0,miss:[],lock:false}; }
  const t=HT.tt; if(t.i>=t.items.length) return tTFEnd();
  const it=t.items[t.i];
  put(ttop('صح أم خطأ',(t.i+1)+' / '+t.items.length)+`<div class="ht-prog"><i style="width:${t.i/t.items.length*100}%"></i></div>
  <div class="ht-q"><small>هل هذا التعريف صحيح لهذا المصطلح؟</small><div class="ht-ev">${hx(it.x.n)}</div><div class="ht-clue" style="margin-top:12px;text-align:center">${hx(maskName(it.y.d,it.x.n))}</div></div>
  <div class="ht-two"><button type="button" class="ht-btn yes" data-act="ttfa" data-v="1">صح ✓</button><button type="button" class="ht-btn no" data-act="ttfa" data-v="0">خطأ ✗</button></div><div id="htTf" class="ht-msg" aria-live="polite"></div>`);
}
function tTFAnswer(b){
  const t=HT.tt; if(t.lock)return; t.lock=true;
  const it=t.items[t.i],ok=(b.dataset.v==='1')===it.truth;
  tmark(it.x,ok); if(ok)t.score++; else t.miss.push(it);
  HT.el.querySelectorAll('.ht-btn').forEach(e=>e.disabled=true);
  const m=$('#htTf'); m.className='ht-msg '+(ok?'good':'bad');
  m.innerHTML=(ok?'✅ صحيح. ':'❌ غير صحيح. ')+(it.truth?'هذا هو تعريفه فعلًا.':'التعريف الصحيح: <b>'+hx(it.x.d)+'</b>');
  setTimeout(()=>{ if(ST.view!=='hist'||HT.s!=='ttf'||HT.tt!==t)return; t.i++; t.lock=false; vTTF(); }, ok?900:2600);
}
function tTFEnd(){
  const t=HT.tt,n=t.items.length; if(t.score===n) try{confetti();}catch(e){}
  put(ttop('النتيجة')+`<div class="ht-res"><div class="big">${t.score}<small>/${n}</small></div>
  ${t.miss.length?'<ul>'+t.miss.map(it=>'<li><b>'+hx(it.x.n)+'</b><span>'+hx(it.x.d)+'</span></li>').join('')+'</ul>':'<p>كل الإجابات صحيحة 👏</p>'}
  <div class="ht-two"><button type="button" class="ht-btn yes" data-act="tgo" data-v="tf">جولة جديدة</button><button type="button" class="ht-btn" data-act="thome">المصطلحات</button></div></div>`);
}
/* مطابقة */
function vTMatch(first){
  HT.s='tmatch';
  if(first||!HT.tm){ clearT(); const P=tpool(),seen=new Set(),pick=[];
    for(const x of shuf(P)){ if(seen.has(x.d))continue; seen.add(x.d); pick.push(x); if(pick.length===6)break; }
    if(pick.length<3){toast('يلزم 3 مصطلحات على الأقل');return vTHome();}
    HT.tm={pick,L:shuf(pick),R:shuf(pick),sel:null,done:new Set(),wrong:0,t0:Date.now(),over:false};
    HT.timer=setInterval(()=>{ if(ST.view!=='hist'||HT.s!=='tmatch'||!HT.tm||HT.tm.over){clearT();return;} const c=$('#htClock');if(c)c.textContent=((Date.now()-HT.tm.t0)/1000).toFixed(1); },100); }
  const m=HT.tm;
  if(m.over){
    const h=HTm(),t=m.time,prev=h.best.match,rec=!prev||t<prev; if(rec){h.best.match=t;saveMeta();}
    return put(ttop('النتيجة')+`<div class="ht-res"><div class="big">${t.toFixed(1)}<small> ث</small></div><p>${m.wrong?'أخطأت '+m.wrong+' مرة':'بلا أي خطأ 👏'}</p><p>${rec?'🏆 أسرع وقت لك!':'أسرع وقت: '+prev.toFixed(1)+' ث'}</p>
    <div class="ht-two"><button type="button" class="ht-btn yes" data-act="tgo" data-v="match">لعبة جديدة</button><button type="button" class="ht-btn" data-act="thome">المصطلحات</button></div></div>`);
  }
  put(ttop('مطابقة','⏱ <b id="htClock">'+((Date.now()-m.t0)/1000).toFixed(1)+'</b>')+`<p class="ht-note" style="text-align:center">اضغط المصطلح ثم تعريفه</p>
  <div class="ht-mg"><div>${m.L.map(x=>'<button type="button" class="ht-tile dt'+(m.done.has(x.id)?' done':'')+(m.sel&&m.sel.s==='L'&&m.sel.id===x.id?' sel':'')+'" data-act="tmt" data-s="L" data-v="'+x.id+'">'+hx(x.n)+'</button>').join('')}</div>
  <div>${m.R.map(x=>'<button type="button" class="ht-tile ev sm'+(m.done.has(x.id)?' done':'')+(m.sel&&m.sel.s==='R'&&m.sel.id===x.id?' sel':'')+'" data-act="tmt" data-s="R" data-v="'+x.id+'">'+hx(x.d)+'</button>').join('')}</div></div>`);
}
function tMatchTap(b){
  const m=HT.tm,s=b.dataset.s,id=b.dataset.v; if(m.done.has(id)||m.over)return;
  if(!m.sel||m.sel.s===s){ m.sel={s,id}; return vTMatch(); }
  const a=m.sel; m.sel=null;
  if(a.id===id){ m.done.add(id); tmark(TBY[id],true);
    if(m.done.size===m.pick.length){ m.over=true; m.time=(Date.now()-m.t0)/1000; clearT(); try{confetti();}catch(e){} }
    return vTMatch(); }
  m.wrong++; tmark(TBY[a.s==='L'?a.id:id],false);
  HT.el.querySelectorAll('.ht-tile').forEach(t=>{ if(t===b||(t.dataset.s===a.s&&t.dataset.v===a.id)) t.classList.add('shake'); });
  setTimeout(()=>{ if(HT.s==='tmatch'&&HT.tm===m) vTMatch(); }, 450);
}
/* تحدي 60 ثانية */
function tNewQ(){ const s=HT.ts,x=s.P[Math.floor(Math.random()*s.P.length)]; let y=x,truth=Math.random()<.5; if(!truth){ const c=tNear(x,1)[0]; if(c) y=c; else truth=true; } s.q={x,y,truth}; }
function vTSpeed(first){
  HT.s='tspeed';
  if(first||!HT.ts){ clearT(); const P=tpool(); if(P.length<4){toast('يلزم 4 مصطلحات على الأقل');return vTHome();}
    HT.ts={P,score:0,streak:0,t0:Date.now(),over:false,q:null}; tNewQ();
    HT.timer=setInterval(()=>{ const s=HT.ts; if(ST.view!=='hist'||HT.s!=='tspeed'||!s||s.over){clearT();return;}
      const left=Math.max(0,60-(Date.now()-s.t0)/1000), c=$('#htClock'); if(c)c.textContent=Math.ceil(left);
      if(left<=0){ s.over=true; clearT(); tSpeedEnd(); } },200); }
  const s=HT.ts; if(s.over) return tSpeedEnd();
  const q=s.q, left=Math.max(0,Math.ceil(60-(Date.now()-s.t0)/1000));
  put(ttop('تحدي 60 ثانية','⏱ <b id="htClock">'+left+'</b>')+`<div class="ht-sp"><span>✅ ${s.score}</span><span>🔥 ${s.streak}</span></div>
  <div class="ht-q"><small>هل التعريف صحيح لهذا المصطلح؟</small><div class="ht-ev">${hx(q.x.n)}</div><div class="ht-clue" style="margin-top:12px;text-align:center">${hx(maskName(q.y.d,q.x.n))}</div></div>
  <div class="ht-two"><button type="button" class="ht-btn yes" data-act="tsa" data-v="1">صح ✓</button><button type="button" class="ht-btn no" data-act="tsa" data-v="0">خطأ ✗</button></div>`);
}
function tSpeedAns(b){
  const s=HT.ts; if(!s||s.over)return;
  const ok=(b.dataset.v==='1')===s.q.truth; tmark(s.q.x,ok);
  if(ok){ s.score++; s.streak++; } else s.streak=0;
  tNewQ(); vTSpeed();
}
function tSpeedEnd(){
  const s=HT.ts,h=HTm(),prev=h.best.speed||0,rec=s.score>prev; if(rec){ h.best.speed=s.score; saveMeta(); }
  if(s.score>=10) try{confetti();}catch(e){}
  put(ttop('النتيجة')+`<div class="ht-res"><div class="big">${s.score}</div><p>إجابة صحيحة خلال 60 ثانية</p><p>${rec?'🏆 رقم قياسي جديد!':'أفضل نتيجة: '+prev}</p>
  <div class="ht-two"><button type="button" class="ht-btn yes" data-act="tgo" data-v="speed">تحدٍّ جديد</button><button type="button" class="ht-btn" data-act="thome">المصطلحات</button></div></div>`);
}
/* رتّب الحروف */
function tLetPool(){ return tpool().filter(x=>/^[ء-ي]{4,9}$/.test(x.n)); }
function vTLet(first){
  HT.s='tlet'; clearT();
  if(first||!HT.tl){ const P=tLetPool(); if(P.length<3){toast('لا توجد مصطلحات من كلمة واحدة كافية ضمن التصفية');return vTHome();}
    HT.tl={items:tweak(P,8).map(x=>{ const ch=[...x.n]; let sc,tries=0; do{ sc=shuf(ch.map((c,i)=>({c,i}))); tries++; }while(sc.map(z=>z.c).join('')===x.n&&tries<9); return {x,sc}; }),i:0,score:0,miss:[],ans:[],lock:false,hint:false}; }
  const g=HT.tl; if(g.i>=g.items.length) return tLetEnd();
  const it=g.items[g.i];
  put(ttop('رتّب الحروف',(g.i+1)+' / '+g.items.length)+`<div class="ht-prog"><i style="width:${g.i/g.items.length*100}%"></i></div>
  <div class="ht-q"><small>رتّب الحروف لتكوّن المصطلح الذي يطابق هذا التعريف</small><div class="ht-clue">${hx(it.x.d)}</div></div>
  <div class="ht-slots" aria-live="polite">${g.ans.length?hx(g.ans.map(k=>it.sc[k].c).join('')):'<i>اضغط الحروف بالترتيب</i>'}</div>
  <div class="ht-letters">${it.sc.map((z,k)=>'<button type="button" class="ht-let'+(g.ans.includes(k)?' used':'')+'" data-act="tlk" data-v="'+k+'"'+((g.ans.includes(k)||g.lock)?' disabled':'')+'>'+hx(z.c)+'</button>').join('')}</div>
  <div class="ht-tools"><button type="button" class="ht-mini" data-act="tlclr">↺ مسح</button><button type="button" class="ht-mini" data-act="tlhint">💡 تلميح</button><button type="button" class="ht-mini" data-act="tlskip">تخطي ⏭</button></div><div id="htTl" class="ht-msg" aria-live="polite"></div>`);
}
function tLetCheck(){
  const g=HT.tl,it=g.items[g.i]; if(g.ans.length<it.sc.length) return vTLet();
  const ok=g.ans.map(k=>it.sc[k].c).join('')===it.x.n; g.lock=true;
  tmark(it.x,ok&&!g.hint); if(ok) g.score++; else g.miss.push(it.x);
  vTLet(); const m=$('#htTl'); if(m){ m.className='ht-msg '+(ok?'good':'bad'); m.innerHTML=ok?'✅ أحسنت!':'❌ المصطلح الصحيح: <b>'+hx(it.x.n)+'</b>'; }
  setTimeout(()=>{ if(ST.view!=='hist'||HT.s!=='tlet'||HT.tl!==g)return; g.i++; g.ans=[]; g.lock=false; g.hint=false; vTLet(); }, ok?800:2000);
}
function tLetKey(b){ const g=HT.tl; if(g.lock)return; g.ans.push(+b.dataset.v); tLetCheck(); }
function tLetHint(){
  const g=HT.tl; if(g.lock)return; const it=g.items[g.i], w=[...it.x.n]; let a=g.ans.slice(),p=0;
  while(p<a.length&&it.sc[a[p]].c===w[p]) p++; a=a.slice(0,p);
  const k=it.sc.findIndex((z,idx)=>z.c===w[p]&&!a.includes(idx)); if(k>-1) a.push(k);
  g.ans=a; g.hint=true; tLetCheck();
}
function tLetEnd(){
  const g=HT.tl,n=g.items.length; if(g.score===n) try{confetti();}catch(e){}
  put(ttop('النتيجة')+`<div class="ht-res"><div class="big">${g.score}<small>/${n}</small></div>
  ${g.miss.length?'<ul>'+g.miss.map(x=>'<li><b>'+hx(x.n)+'</b><span>'+hx(x.d)+'</span></li>').join('')+'</ul>':'<p>أحسنت، كلها صحيحة 👏</p>'}
  <div class="ht-two"><button type="button" class="ht-btn yes" data-act="tgo" data-v="letters">جولة جديدة</button><button type="button" class="ht-btn" data-act="thome">المصطلحات</button></div></div>`);
}
/* القائمة */
function vTList(){
  HT.s='tlist'; clearT();
  const P=tpool(); let last='';
  const rows=P.map(x=>{
    const g=x.u!==last?'<div class="ht-year" style="direction:rtl;text-align:start">'+UNIT[x.u].ic+' '+UNIT[x.u].n+' · '+UNIT[x.u].s+'</div>':''; last=x.u;
    return g+'<div class="ht-prow" data-act="plrow" data-q="'+hx(pnm(x.n+' '+x.d))+'"><div class="top"><b>'+hx(x.n)+'</b>'+tdots(x)+'</div><div class="s" style="color:var(--ink)">'+hx(x.d)+'</div></div>';
  }).join('');
  put(ttop('القائمة',P.length+' مصطلحًا')+`<input class="ht-search" id="htTq" type="search" placeholder="ابحث عن مصطلح أو تعريف" aria-label="بحث"><div class="ht-line">${rows||'<div class="empty">لا توجد مصطلحات ضمن التصفية</div>'}</div>`);
}

/* ---------- الأحداث ---------- */
function onClick(e){
  const b=e.target.closest('[data-act]'); if(!b||!HT.el.contains(b)||b.disabled)return;
  const a=b.dataset.act,v=b.dataset.v,h=H();
  switch(a){
    case 'back': clearT(); go('welcome'); break;
    case 'choose': HT.c=HT.q=HT.o=HT.sp=HT.m=HT.y=HT.pc=HT.pq=HT.pm=HT.pt=null; vChoose(); break;
    case 'dates': vHome(); break;
    case 'soon': toast('📖 المصطلحات قادمة قريبًا إن شاء الله'); break;
    case 'home': HT.c=HT.q=HT.o=HT.sp=HT.m=HT.y=HT.pc=HT.pq=HT.pm=HT.pt=null; vHome(); break;
    case 'pgo': pGo(v); break;
    case 'msoon': toast('🗺️ الخرائط قادمة قريبًا إن شاء الله'); break;
    case 'tgo': tGo(v); break;
    case 'thome': HT.tc=HT.tq=HT.tm=HT.tt=HT.ts=HT.tl=null; vTHome(); break;
    case 'tfu': HTm().f.u=v; saveMeta(); vTHome(); break;
    case 'tfw': HTm().f.wrong=!HTm().f.wrong; saveMeta(); vTHome(); break;
    case 'tcflip': HT.tc.flip=!HT.tc.flip; vTCards(); break;
    case 'tcrev': HT.tc.rev=!HT.tc.rev; HT.tc.flip=false; vTCards(); break;
    case 'tcshuf': HT.tc.deck=shuf(HT.tc.deck); HT.tc.i=0; HT.tc.flip=false; vTCards(); break;
    case 'tcyes': tmark(HT.tc.deck[HT.tc.i],true); { const q0=HT.tc.deck[HT.tc.i]; if(tlv(q0.id)<2){HTm().lv[q0.id]=2;saveMeta();} } tcNext(); break;
    case 'tcno': tmark(HT.tc.deck[HT.tc.i],false); tcNext(); break;
    case 'tcnext': tcNext(); break;
    case 'tcprev': HT.tc.i=(HT.tc.i-1+HT.tc.deck.length)%HT.tc.deck.length; HT.tc.flip=false; vTCards(); break;
    case 'tqa': tQuizAnswer(b); break;
    case 'ttfa': tTFAnswer(b); break;
    case 'tmt': tMatchTap(b); break;
    case 'tsa': tSpeedAns(b); break;
    case 'tlk': tLetKey(b); break;
    case 'tlclr': if(HT.tl&&!HT.tl.lock){ HT.tl.ans=[]; vTLet(); } break;
    case 'tlhint': tLetHint(); break;
    case 'tlskip': { const g=HT.tl; if(g&&!g.lock){ const it=g.items[g.i]; tmark(it.x,false); g.miss.push(it.x); g.i++; g.ans=[]; g.hint=false; vTLet(); } } break;
    case 'phome': HT.pc=HT.pq=HT.pm=HT.pt=null; vPHome(); break;
    case 'pfu': HP().f.u=v; saveMeta(); vPHome(); break;
    case 'pfw': HP().f.wrong=!HP().f.wrong; saveMeta(); vPHome(); break;
    case 'pcflip': HT.pc.flip=!HT.pc.flip; vPCards(); break;
    case 'pcrev': HT.pc.rev=!HT.pc.rev; HT.pc.flip=false; vPCards(); break;
    case 'pcshuf': HT.pc.deck=shuf(HT.pc.deck); HT.pc.i=0; HT.pc.flip=false; vPCards(); break;
    case 'pcyes': pmark(HT.pc.deck[HT.pc.i],true); { const q0=HT.pc.deck[HT.pc.i]; if(plv(q0.id)<2){HP().lv[q0.id]=2;saveMeta();} } pcNext(); break;
    case 'pcno': pmark(HT.pc.deck[HT.pc.i],false); pcNext(); break;
    case 'pcnext': pcNext(); break;
    case 'pcprev': HT.pc.i=(HT.pc.i-1+HT.pc.deck.length)%HT.pc.deck.length; HT.pc.flip=false; vPCards(); break;
    case 'pqa': pQuizAnswer(b); break;
    case 'pmt': pMatchTap(b); break;
    case 'ptfa': pTFAnswer(b); break;
    case 'plrow': b.classList.toggle('open'); break;
    case 'fu': h.f.u=v; saveMeta(); vHome(); break;
    case 'fw': h.f.wrong=!h.f.wrong; saveMeta(); vHome(); break;
    case 'go': ({cards:()=>vCards(true),quiz:()=>vQuiz(true),year:()=>vYear(true),order:()=>vOrder(true),speed:()=>vSpeed(true),match:()=>vMatch(true),line:()=>vLine()})[v](); window.scrollTo({top:0}); break;
    case 'cflip': HT.c.flip=!HT.c.flip; vCards(); break;
    case 'crev': HT.c.rev=!HT.c.rev; HT.c.flip=false; vCards(); break;
    case 'cshuf': HT.c.deck=shuf(HT.c.deck); HT.c.i=0; HT.c.flip=false; vCards(); break;
    case 'cyes': mark(HT.c.deck[HT.c.i],true); { const e0=HT.c.deck[HT.c.i]; if(lv(e0.id)<2){H().lv[e0.id]=2;saveMeta();} } cNext(); break;
    case 'cno': mark(HT.c.deck[HT.c.i],false); cNext(); break;
    case 'cnext': cNext(); break;
    case 'cprev': HT.c.i=(HT.c.i-1+HT.c.deck.length)%HT.c.deck.length; HT.c.flip=false; vCards(); break;
    case 'qa': quizAnswer(b); break;
    case 'ysubmit': yearSubmit(); break;
    case 'oclick': orderClick(v); break;
    case 'oundo': HT.o.sel.pop(); vOrder(); break;
    case 'oreset': HT.o.sel=[]; vOrder(); break;
    case 'onext': HT.o.i++; HT.o.sel=[]; HT.o.shown=null; HT.o.checked=false; vOrder(); break;
    case 'sp': speedPick(b); break;
    case 'mt': matchTap(b); break;
    case 'lcov': HT.l.cover=v; HT.l.rev=new Set(); vLine(); break;
    case 'lrev': if(HT.l.cover!=='none'){ HT.l.rev.has(v)?HT.l.rev.delete(v):HT.l.rev.add(v); vLine(); } break;
  }
}
function onKey(e){
  if((e.key==='Enter'||e.key===' ')&&e.target.classList&&e.target.classList.contains('hb-hcard')){ e.preventDefault(); e.target.click(); return; }
  if(HT.s==='year'&&e.key==='Enter'&&e.target.id==='htYr'){ e.preventDefault(); yearSubmit(); }
  else if(HT.s==='year'&&e.key==='Enter'&&HT.y&&HT.y.done){ e.preventDefault(); yearSubmit(); }
  else if(HT.s==='cards'&&(e.key===' '||e.key==='Enter')&&e.target.closest&&e.target.closest('.ht-fc')){ e.preventDefault(); HT.c.flip=!HT.c.flip; vCards(); }
}

/* ---------- 👤 الشخصيات ---------- */
/* لإضافة شخصية جديدة: سطر في آخر PRAW بالشكل  الاسم|u1|وصف قصير|النص الكامل  (لا تغيّر ترتيب القديم) */
const PRAW=`أدولف هتلر|u1|حاكم ألمانيا النازية 1933-1945 وزعيم الحزب النازي|حاكم ألمانيا النازية، ولد في الإمبراطورية النمساوية المجرية، وكان زعيم ومؤسس حزب العمال الألماني الاشتراكي (الحزب النازي) حكم ألمانيا 1933-1945، وأدت توسعاته في أوروبا إلى اندلاع الحرب العالمية الثانية.
بنيتو موسوليني|u1|حاكم إيطاليا الفاشية 1922-1943 ومن مؤسسي الحركة الفاشية|حاكم إيطاليا 1922-1943، شغل منصب رئيس الوزراء من 1922 إلى 1943 ثم ترأس الجمهورية الاجتماعية الإيطالية (سالو) 1943-1945، ومن مؤسسي الحركة الفاشية الإيطالية وزعمائها، ومن الشخصيات البارزة في الحرب العالمية الثانية.
جورج مارشال|u1|وزير خارجية أمريكي صاحب مشروع مارشال 1947|جنرال ثم وزير خارجية الولايات المتحدة، اقترن اسمه بمشروع اقتصادي لإعادة إعمار أوروبا بعد الحرب العالمية الثانية «مشروع مارشال» جوان 1947، ويعتبر رمزًا من رموز الحرب الباردة.
فرانكلين روزفلت|u1|رئيس أمريكي خلال الحرب العالمية الثانية فاز بأربع انتخابات رئاسية وحلّ أزمة 1929|رئيس الولايات المتحدة الأمريكية خلال الحرب العالمية الثانية (1939-1945) ديمقراطي، الرئيس الوحيد الذي فاز بأربع انتخابات رئاسية (ثلاث عهدات كاملة وأخرى لم يكملها)، كان له الفضل في حل أزمة 1929.
هاري ترومان|u1|رئيس أمريكي 1945-1953 صاحب مبدأ ترومان وقرار القنبلة الذرية|رئيس الولايات المتحدة الأمريكية 1945-1953 ديمقراطي، رمز من رموز الحرب الباردة، صاحب قرار تفجير القنبلة الذرية ضد اليابان ويعتبر من مؤيدي الحركة الصهيونية، صاحب مبدأ ترومان 1947 تميز بتعصبه وتشدده للمعسكر الرأسمالي.
أيزنهاور|u1|رئيس أمريكي 1953-1961 أنهى الحرب الكورية وصاحب مشروع أيزنهاور|سياسي وعسكري أمريكي، قائد الحلف الأطلسي سنة 1949، رئيس الولايات المتحدة الأمريكية 1953-1961 جمهوري، أنهى الحرب الكورية 1953، شهدت فترته أزمة السويس 1956، صاحب المشروع الذي يحمل اسمه.
جون كينيدي|u1|رئيس أمريكي 1961-1963 واجه أزمة الصواريخ في كوبا واغتيل|رئيس الولايات المتحدة الأمريكية 1961-1963 ديمقراطي، رفض القواعد العسكرية السوفياتية في كوبا (أزمة الصواريخ) استعد لمواجهة السوفيات، اغتيل سنة 1963.
ريتشارد نيكسون|u1|رئيس أمريكي 1969-1974 وقّع سالت 1 وعرفت فترته فضيحة ووترغيت|رئيس الولايات المتحدة الأمريكية بين 1969-1974 جمهوري، شهدت فترة حكمه انتهاء حرب الفيتنام وتوقيف تصدير النفط العربي 1973، وقع معاهدة سالت 1 مع السوفيات، وعرفت فترته فضيحة ووترغيت وتقديم استقالته.
جيمي كارتر|u1|رئيس أمريكي 1977-1981 وقّع سالت 2 وشهد أزمة أفغانستان|رئيس الولايات المتحدة الأمريكية 1977-1981 ديمقراطي، وقع اتفاقية سالت الثانية مع السوفيات، شهدت فترته أزمة أفغانستان 1979.
رونالد ريغن|u1|رئيس أمريكي 1981-1989 صاحب مشروع حرب النجوم|رئيس الولايات المتحدة الأمريكية 1981-1989 جمهوري، تميز بالتشدد تجاه الاتحاد السوفياتي وانتهج سياسة متشددة اتجاهه، صاحب مشروع حرب النجوم.
جورج بوش الأب|u1|رئيس أمريكي 1989-1993 أعلن النظام العالمي الجديد|رئيس الولايات المتحدة الأمريكية بين 1989-1993، وقع مع غورباتشوف الزعيم السوفياتي اتفاقيات التعاون وأعلن عن نهاية الحرب الباردة، أعلن عن النظام العالمي الجديد، وقاد التحالف الدولي الذي حرّر الكويت من الاحتلال العراقي سنة 1991.
ونستن تشرشل|u1|رئيس وزراء بريطانيا وصاحب مصطلح الستار الحديدي|رئيس وزراء بريطانيا لفترتين 1940-1945 ثم 1951-1955، ساهم في صمود بلاده أمام ألمانيا النازية خلال الحرب العالمية الثانية، وهو صاحب مصطلح الستار الحديدي للدلالة على انقسام أوروبا إلى معسكرين.
جوزيف ستالين|u1|زعيم سوفياتي 1924-1953 جعل الاتحاد السوفياتي القوة الثانية عالميًا|زعيم سوفياتي 1924-1953 جعل من الاتحاد السوفياتي القوة الثانية عالميا بعد الحرب العالمية الثانية، تميزت فترة حكمه بالفردية والتشدد في نظر الغرب، واجه المخططات الأمريكية بمخططات مضادة، وساهم جيشه في تحرير أوروبا الشرقية من النازية.
أندري جدانوف|u1|سوفياتي صاحب أطروحة الكتلتين ومن مؤسسي الكومنفورم|سياسي سوفياتي صاحب أطروحة الكتلتين (الكتلة الشرقية - الكتلة الغربية)، ومن الذين ساهموا في التشدد الإيديولوجي في الفترة 1945-1953، صاحب مشروع جدانوف، ومن مؤسسي مكتب الكومنفورم 1947.
نيكيتا خرتشوف|u1|زعيم سوفياتي صاحب مبادرة التعايش السلمي وأزمة كوبا|رجل سياسي سوفياتي، أحد قيادة التروبكا، عين رئيسا للوزراء عام 1958، صاحب مبادرة التعايش السلمي، أول زعيم سوفياتي يزور الو.م.أ رسميا، حدثت في عهده عدة أزمات أخطرها أزمة الصواريخ في كوبا 1962.
مالينكوف|u1|رئيس وزراء سوفياتي بعد وفاة ستالين|سياسي سوفياتي، رئيس الوزراء عقب وفاة ستالين، ورئيس الحزب الشيوعي السوفياتي، أجبره المكتب السياسي على التخلي عن منصب رئاسة الحزب الشيوعي، خسر منصبه بحلول عام 1955 لصالح خرتشوف، وبعد تنظيم انقلاب فاشل ضد خرتشوف عام 1957 نفي إلى كازاخستان.
بولغانين|u1|رئيس مجلس وزراء سوفياتي ومؤيد لإصلاحات خرتشوف|سياسي ورجل دولة سوفياتي، رئيس مجلس وزراء الاتحاد السوفياتي، شغل منصب وزير الدفاع بعد وفاة ستالين 1953، كان حليفا للأمين العام للحزب الشيوعي السوفياتي خرتشوف، ويعتبر من مؤيدي إصلاحات خرتشوف.
بريجنيف|u1|زعيم سوفياتي 1964-1982 وقّع سالت 1 و2 وأزمة براغ 1968|زعيم السوفيات 1964-1982، خلف خرتشوف سنة 1964 عرفت فترته الكثير من الأزمات (أزمة براغ 1968) وقع معاهدة سالت 1 و2 وتم احتلال أفغانستان في عهده سنة 1979.
ميخائيل غورباتشوف|u1|آخر زعيم سوفياتي صاحب البروسترويكا والغلاسنوست|آخر زعيم للاتحاد السوفياتي 1985-1991 يعرف بمهندس الإصلاحات (البروسترويكا الغلاسنوست) كان وراء إنهاء صراع الحرب الباردة مع المعسكر الرأسمالي سنة 1989، حضر مؤتمري باريس ومالطا مع بوش.
صدام حسين|u1|رئيس العراق 1979-2003 شهدت فترته حرب الخليج|الرئيس الرابع للعراق 1979-2003، الأمين العام لحزب البعث العربي الاشتراكي، والقائد الأعلى للقوات المسلحة العراقية، شهدت فترته حرب الخليج، والغزو الأمريكي للعراق 2003.
جمال عبد الناصر|u1|رئيس مصر 1954-1970 مؤمّم قناة السويس 1956|من مؤسسي منظمة الضباط الأحرار، تزعم الثورة في مصر، رئيس الجمهورية المصرية 1954-1970 مؤمّم قناة السويس 1956، من مؤسسي حركة عدم الانحياز 1961 والشخصيات البارزة في العالم الثالث ومدعمي حركات التحرر.
المهاتما غاندي|u1|زعيم هندي ومهندس فلسفة اللاعنف|أحد كبار القادة السياسيين في القرن العشرين، ساهم في تحرير الهند، مهندس فلسفة اللاعنف، اغتيل بعد استقلال الهند، ويعتبر من زعماء حركة التحرر الوطني والعالم الثالث.
جوزيف بروز تيتو|u1|قائد يوغسلافيا 1945-1980 ومن مؤسسي حركة عدم الانحياز|ثوري عسكري ورجل دولة يوغسلافي، قائد المقاومة ضد النازية، انفصل بيوغسلافيا عن الكتلة الشرقية بعد خلافه مع ستالين 1948، رئيس وزراء يوغسلافيا 1945-1963 ثم رئيسها 1953-1980، من مؤسسي حركة عدم الانحياز 1961.
جواهر لال نهرو|u1|رئيس وزراء الهند 1947-1964 ومن مؤسسي حركة عدم الانحياز|زعيم سياسي هندي، أحد زعماء حركة الاستقلال في الهند، رئيس وزراء الهند 1947-1964 من مؤسسي حركة عدم الانحياز 1961 ومدعمي حركات التحرر في العالم.
شي غيفارا|u1|ثوري أرجنتيني شارك في الثورة الكوبية واغتيل ببوليفيا|أرجنتيني الأصل من مناضلي الحركات الثورية في أمريكا اللاتينية، قاد الثورة الكوبية إلى جانب كاسترو شارك في ثورات عدة بأمريكا الجنوبية وإفريقيا، حارب الرأسمالية الاحتكارية والإمبريالية، واغتيل ببوليفيا.
هوشي منه|u1|قائد الحركة التحررية الفيتنامية ومؤسس الحزب الشيوعي الفيتنامي|سياسي فيتنامي، قائد الحركة التحررية في الهند الصينية ضد الاستعمار الفرنسي ثم الأمريكي، مؤسس الحزب الشيوعي الفيتنامي 1930، وأسس جمهورية فيتنام الشمالية بعد الاستقلال.
أحمد سوكارنو|u1|أول رئيس لأندونيسيا المستقلة ورئيس مؤتمر باندونغ 1955|سياسي أندونيسي، أحد زعماء حركة الاستقلال في بلاده، أول رئيس لأندونيسيا المستقلة، ترأس مؤتمر باندونغ 1955، من أبرز مؤسسي حركة عدم الانحياز 1961 وشخصيات العالم الثالث.
فيدال كاسترو|u1|زعيم الثورة الكوبية ورئيس كوبا منذ 1959|زعيم ثوري كوبي أطاح بنظام باتيستا العميل، أصبح رئيسا لكوبا سنة 1959، واجه الهيمنة الأمريكية بكوبا وشهدت فترته أزمة الصواريخ 1962، تخلى عن السلطة لأسباب صحية.
محمد علي جناح|u1|أول حاكم عام لباكستان بعد الاستقلال 1947-1948|قائد سياسي مسلم، ناضل في إطار الرابطة الإسلامية لتحرير شبه القارة الهندية من الوجود البريطاني، وقاد المطالبة بدولة مستقلة للمسلمين، فأصبح أول حاكم عام لباكستان بعد الاستقلال 1947 حتى وفاته 1948.
محمد البشير الإبراهيمي|u2|رئيس جمعية العلماء بعد ابن باديس|من أعلام الفكر والأدب والإصلاح في الجزائر عضو جمعية العلماء ونائب في رئاسة الجمعية ثم ترأس الجمعية بعد وفاة ابن باديس، توفي سنة 1965، حارب الطرقية والبدع والخرافات وساهم في إصلاح المجتمع الجزائري.
أحمد زبانة|u2|أول شهيد أُعدم في صفوف الثورة|من مناضلي الحركة الوطنية، التحق بصفوف الكشافة الجزائرية، كلّفه العربي بن مهيدي بتدريب المناضلين، وشارك في العمليات الأولى للثورة بالغرب الجزائري، ويعتبر أول شهيد في صفوف الثورة بعد إعدامه.
محمد بلوزداد|u2|أول رئيس للمنظمة الخاصة 1947|1924-1952 مناضل حزب الشعب، أحد قادة حركة الانتصار، أول رئيس للمنظمة الخاصة 1947، توفي جانفي 1952.
مصالي الحاج|u2|أمين عام نجم شمال أفريقيا ومؤسس الحركة الوطنية الجزائرية|(1898-1974) مناضل سياسي، تزعم التيار الاستقلالي، أمين عام نجم شمال أفريقيا ثم حزب الشعب الجزائري 1937، وحركة الانتصار للحريات الديمقراطية، هناك تضارب حول موقفه من الثورة، أسس الحركة الوطنية الجزائرية.
فرحات عباس|u2|أول رئيس للحكومة الجزائرية المؤقتة وصاحب بيان فيفري 1943|1899-1985 أول رئيس للحكومة الجزائرية المؤقتة اشتهر ببيان فيفري 1943، تزعم التيار الإدماجي بعد الحرب العالمية الأولى، تغير مساره بعد أحداث 8 ماي، انضم للثورة سنة 1956، ترأس المجلس الوطني التأسيسي للجزائر سنة 1962.
بن يوسف بن خدة|u2|ثاني رئيس للحكومة المؤقتة 1960-1962 وأعلن وقف إطلاق النار|عضو بحزب الشعب، قيادي في حركة انتصار الحريات الديمقراطية، أمين عام اللجنة المركزية، ثاني رئيس للحكومة الجزائرية المؤقتة 1960-1962، أعلن عن وقف إطلاق النار، أحد الشخصيات البارزة في مؤتمر طرابلس 1962.
حسين آيت أحمد|u2|عضو الوفد الخارجي بالقاهرة وأحد المخطوفين في حادثة الطائرة 1956|انضم إلى صفوف حزب الشعب ثم عضوا في اللجنة المركزية لحركة الانتصار للحريات الديمقراطية، وعضو بارز في المنظمة الخاصة، يعتبر من أعضاء الوفد الخارجي بالقاهرة، وأحد المختطفين بالمغرب (القرصنة الجوية).
محمد بوضياف|u2|منسق مجموعة الستة ورئيس الدولة الجزائرية 1992|مناضل حزب الشعب، وحركة الانتصار للحريات الديمقراطية عضو المنظمة الخاصة ومجموعة 22 منسق مجموعة الستة عضو بارز في قيادة الثورة، كان ضمن المختطفين في الطائرة 1956، رئيس الدولة الجزائرية 1992، اغتيل في نفس السنة.
محمد خيضر|u2|من الوفد الخارجي بالقاهرة ومن المخطوفين في حادثة الطائرة 1956|عضو نجم شمال أفريقيا ثم حزب الشعب مندوبا لحركة الانتصار للحريات الديمقراطية بالقاهرة ثم أحد عناصر المنظمة الخاصة، وأحد أعضاء الوفد الخارجي أثناء الثورة الجزائرية، كان من بين المختطفين في حادثة الطائرة 1956.
أحمد بن بلة|u2|أول رئيس للدولة الجزائرية المستقلة 1962-1965|سياسي وثوري ورجل دولة جزائري، ناضل في صفوف حزب الشعب الجزائري، قيادي في المنظمة الخاصة، عضو اللجنة الثورية للوحدة والعمل وأحد مفجري الثورة التحريرية، من أعضاء الوفد الخارجي بالقاهرة، تم اعتقاله في عملية القرصنة الجوية الشهيرة 1956، أول رئيس للدولة الجزائرية المستقلة ما بين 1962-1965.
مصطفى بن بولعيد|u2|قائد منطقة الأوراس واستشهد 1956|1917-1956 ثوري جزائري، مناضل في حزب الشعب وحركة الانتصار للحريات الديمقراطية، عضو المنظمة الخاصة ومجموعة 22، عضو لجنة 6 ومن أبرز مفجري الثورة، قائد منطقة الأوراس، استشهد سنة 1956.
رابح بيطاط|u2|قائد المنطقة الرابعة وأحد مفجري الثورة|سياسي جزائري، مناضل في حزب الشعب والمنظمة الخاصة، عضو اللجنة الثورية للوحدة والعمل ومجموعة 22، عضو لجنة 6، أحد مفجري الثورة، قائد المنطقة الرابعة.
ديدوش مراد|u2|قائد منطقة الشمال القسنطيني واستشهد 1955|أحد مفجري الثورة التحريرية، عضو مجموعة 22، عضو لجنة 6، من مؤسسي اللجنة الثورية للوحدة والعمل، قائد منطقة الشمال القسنطيني، استشهد سنة 1955.
كريم بلقاسم|u2|قائد الولاية الثالثة ورئيس الوفد الجزائري في إيفيان|مناضل جزائري، عضو لجنة 6 من مفجري الثورة التحريرية، تولى قيادة الولاية الثالثة، شارك في مؤتمر الصومام 1956، رئيس الوفد الجزائري في اتفاقيات إيفيان.
العربي بن مهيدي|u2|عضو لجنة التنسيق والتنفيذ واستشهد تحت التعذيب 1957|1923-1957 من مناضلي حزب الشعب، ثم حركة الانتصار للحريات الديمقراطية، عضو المنظمة الخاصة، عضو مجموعة 22، عضو لجنة 6، عضو في لجنة التنسيق والتنفيذ، استشهد تحت التعذيب في 4 مارس 1957.
زيغود يوسف|u2|قاد هجومات الشمال القسنطيني 1955|1921-1956 مناضل في حزب الشعب ثم المنظمة الخاصة، شارك في التحضير للثورة المسلحة، من مجموعة 22، قاد الهجوم القسنطيني في 20 أوت 1955 عضو المجلس الوطني للثورة الجزائرية 1956، استشهد في 23 سبتمبر 1956.
عبان رمضان|u2|مهندس مؤتمر الصومام|1920-1957 سياسي وثوري جزائري، عضو حزب الشعب ثم مناضل بحركة الانتصار للحريات الديمقراطية، مساعد قائد الولاية الخامسة ومهندس مؤتمر الصومام، استشهد بالمغرب 1957.
عيسات إيدير|u2|من مؤسسي الاتحاد العام للعمال الجزائريين|مناضل جزائري، من مؤسسي الاتحاد العام للعمال الجزائريين، أفنى حياته في الدفاع عن العمال الجزائريين، عذبته السلطات الاستعمارية وزجت به في السجون والمحتشدات، توفي 26 جويلية 1959.
حسيبة بن بوعلي|u2|مناضلة صنعت ونقلت المتفجرات في معركة الجزائر|مناضلة جزائرية خلال الثورة الجزائرية، شاركت في صنع ونقل المتفجرات، ومن أبرز المناضلات في معركة الجزائر، استشهدت في 08 أكتوبر 1957.
هواري بومدين|u2|رئيس مجلس الثورة والدولة 1965-1978|مناضل وسياسي جزائري، شارك في الثورة الجزائرية، تولى قيادة أركان الجيش، عُيّن وزيرا للدفاع بعد الاستقلال ثم نائبا لرئيس مجلس الوزراء 1963، ثم رئيسا لمجلس الثورة والدولة 1965-1978.
الشاذلي بن جديد|u2|رئيس الجزائر 1979-1992 وفي عهده أُقرت التعددية|سياسي وعسكري جزائري، شارك في الثورة الجزائرية، عضو مجلس الثورة سنة 1965 ورئيسا للجزائر ما بين 1979-1992 عرفت فترته الكثير من الاضطرابات وفي عهده أقرت التعددية السياسية في الجزائر.
عبد الرحمان فارس|u2|رئيس اللجنة التنفيذية المؤقتة بعد وقف القتال|محامي جزائري، من النخبة المتشبعة بالثقافة الفرنسية، عين رئيسا للجنة التنفيذية المؤقتة التي تم تشكيلها بعد وقف القتال 19 مارس 1962 بهدف تسيير المرحلة الانتقالية والتحضير لاستفتاء تقرير المصير.
مليكة قايد|u2|مناضلة وطبيبة صنعت القنابل واستشهدت 1958|مناضلة جزائرية، كان لها دور كبير في تنظيم المظاهرات وتعليم المجاهدين، عملت طبيبة أثناء الثورة، وكلفت بصناعة القنابل والمتفجرات، استشهدت عام 1958 وهي تعالج بعض المرضى من المجاهدين.
جميلة بوحيرد|u2|مناضلة صدر ضدها قرار الإعدام ولم يُنفذ|مناضلة جزائرية، انضمت لصفوف جبهة التحرير الوطني عند اندلاع الثورة الجزائرية، نسقت بين قادة الجيش وقادة الجبال، صدر قرار استعماري ضدها بالإعدام، وفشلت فرنسا في تنفيذه بعد تدخل منظمات حقوق الإنسان.
جاك سوستال|u2|والٍ عام على الجزائر 1955 وصاحب مشروع سوستال|عُيّن واليا عاما على الجزائر سنة 1955 وهو صاحب مشروع سوستال، نصب نفسه مدافعا عن «الجزائر الفرنسية» وسياسة الإدماج، عيّنه ديغول سنة 1958 بوزارة الإعلام ثم الوزارة المنتدبة للصحراء.
غي موليه|u2|رئيس حكومة فرنسا 1956-1957 وفي عهده معركة الجزائر|رئيس حكومة فرنسا من 30 جانفي 1956 إلى 21 ماي 1957، وكانت حكومته من الحكومات المتعاقبة التي فشلت في القضاء على الثورة الجزائرية، شهدت فترته معركة الجزائر سبتمبر 1956 - سبتمبر 1957.
شارل ديغول|u2|عاد للحكم في فرنسا جوان 1958 وأُرغم على التفاوض|سياسي وعسكري فرنسي، قاد المقاومة ضد النازية، أسّس حكومة فرنسا الحرة في لندن، عاد إلى الحكم في فرنسا 1 جوان 1958، أرغمته الثورة على التفاوض والاعتراف بالاستقلال بعد فشل مشاريعه الإغرائية والعسكرية.
منديس فرانس|u2|رئيس وزراء فرنسا 1954-1955 وسقطت حكومته بسبب الثورة|محامي فرنسي ورئيس وزراء فرنسا بين 1954-1955 لكن لم تدم فترة حكومته فترة طويلة وسقطت بسبب قوة الثورة الجزائرية.
الجنرال ماسو|u2|جنرال فرنسي كُلّف بالأمن في معركة الجزائر|عسكري فرنسي، شارك في حرب الهند الصينية، شارك في العدوان الثلاثي على مصر، وكلف بالحفاظ على الأمن بالجزائر بعد انطلاق معركة الجزائر، كان من المعارضين لوقف القتال وأحد أعضاء المنظمة الإرهابية الفرنسية.
الجنرال شال|u2|جنرال فرنسي صاحب خطي شال وموريس|عسكري فرنسي، أحد الجنرالات الذين مارسوا سياسات تعسفية وقمعية ضد الجزائريين خلال الثورة، صاحب خطي شال وموريس على الحدود الغربية والشرقية للجزائر، من الجنرالات الذين حاولوا الانقلاب ضد شارل ديغول والرافضين لفكرة إطلاق النار بين الطرفين، والمتمسّكين بفكرة الجزائر فرنسية.
فرنسوا ميتران|u2|رئيس فرنسا 1981-1995 ومن الرافضين لسياسة ديغول|سياسي فرنسي، ترأس فرنسا 1981-1995، ينتمي للحزب الاشتراكي الفرنسي، يعتبر من الرافضين لسياسة ديغول بخصوص الثورة الجزائرية (وقف إطلاق النار)، عُرف بسياسته التعسفية ضد الشعب الجزائري.
لويس جوكس|u2|رئيس الوفد الفرنسي في اتفاقيات إيفيان 1962|سياسي فرنسي، عينّه الجنرال ديغول وزيرا للشؤون الجزائرية، رئيس الوفد الفرنسي الموقع لاتفاقيات إيفيان 1962 والتي أفضت لاستقلال الجزائر.
الجنرال جياب|u3|قائد القوات الفيتنامية في معركة ديان بيان فو|عسكري فيتنامي، قائد القوات الفيتنامية في معركة ديان بيان فو ضد القوات الفرنسية 1954 قاوم بعدها الاحتلال الأمريكي بالمنطقة 1964-1973.
ياسر عرفات|u3|رمز النضال الفلسطيني وقائد حركة فتح|سياسي فلسطيني ورمز لحركة النضال الفلسطيني من أجل الاستقلال، أحد مؤسسي حركة فتح وقائدها العام منذ 1969، رئيس السلطة الوطنية الفلسطينية المنتخب 1996 توفي في ظروف غامضة في نوفمبر 2004.
مناحيم بيغن|u3|رئيس وزراء إسرائيلي شارك في تأسيس دولة الاحتلال|رجل سياسي إسرائيلي لعب دورا خطيرا في المنطقة العربية، شارك في تأسيس دولة الاحتلال الإسرائيلي، عين رئيسا للوزراء، عرف بتشدده وخدمته للحركة الصهيونية.
أنور السادات|u3|رئيس مصر وفي عهده وُقّعت معاهدة كامب ديفيد|رئيس الجمهورية المصرية، انضم إلى حركة الضباط الأحرار ضد نظام الملك فاروق، تقلد العديد من المناصب، شهدت فترة حكمه توقيع معاهدة كامب ديفيد للسلام بهدف استرجاع سيناء المحتلة بعد نكسة 1967.
فولغنسيو باتيستا|u3|رئيس كوبا الذي أطاح به كاسترو|رجل دولة وسياسي كوبي، رئيس كوبا، عرف نظامه بخدمة مصالح الإمبريالية الأمريكية، ثار ضده الضباط العسكريين بقيادة كاسترو وأطاحوا بحكمه، وتقلد كاسترو الحكم محله.`;
const PE=PRAW.trim().split('\n').map((l,i)=>{const a=l.split('|');return{id:'p'+i,n:a[0],u:a[1],s:a[2],d:a[3]};});
/* مجموعات التقارب: الخيارات الخاطئة تُسحب من نفس مجموعة الشخصية أولًا حتى تكون منطقية */
const PGRPM=(()=>{const g={};const set=(k,a)=>a.forEach(i=>g['p'+i]=k);
  set('ww2',[0,1,11]);set('us',[2,3,4,5,6,7,8,9,10]);set('ussr',[12,13,14,15,16,17,18]);
  set('tw',[21,22,23,26,28]);set('rev',[24,25,27,61,65]);set('me',[19,20,62,63,64]);
  set('dzrev',[30,31,35,36,37,38,39,40,41,42,43,44,45]);set('dzpol',[29,32,33,34,46,48,49,50]);set('dzw',[47,51,52]);
  set('fr',[53,54,55,56,57,58,59,60]);return g;})();
const PREL={ww2:['us','ussr'],us:['ussr','ww2'],ussr:['us','ww2'],tw:['me','rev'],rev:['tw','me'],me:['tw','rev'],dzrev:['dzpol','dzw'],dzpol:['dzrev','dzw'],dzw:['dzrev','dzpol'],fr:[]};
/* أزواج دورها متشابه فقد يصح الاثنان، فلا يظهران معًا */
const PCON=[[35,37],[6,14],[7,17],[8,17],[47,51],[36,38],[20,64]].map(a=>['p'+a[0],'p'+a[1]]);
const pconf=(a,b)=>PCON.some(c=>(c[0]===a.id&&c[1]===b.id)||(c[1]===a.id&&c[0]===b.id));
const PFEM=new Set(['p47','p51','p52']);
/* ---------- اختيار خيارات خاطئة قريبة من الصحيحة (حتى لا تنكشف الإجابة) ---------- */
const SIM_STOP=new Set('التي الذي هذا هذه على الى عن من في بين حتى بعد قبل كان ذلك كما مثل وقد اول سنه لدي عند وفي ومن وهو وهي تم قد هو هي كل او ثم'.split(' '));
function simTok(s){ return pnm(s).split(/[^ء-ي0-9]+/).map(w=>w.replace(/^ال/,'')).filter(w=>w.length>=3&&!SIM_STOP.has(w)); }
function simYears(s){ return (String(s).match(/1[89]\d\d|20\d\d/g)||[]).map(Number); }
/* يخفي فقط الاسم الذي يسمّي مبدأ/مشروعًا (مثل «مشروع جدانوف» ← «مشروع يحمل اسمه») ولا يلمس أي كلمة أخرى */
const EPON=new Set('مبدا مشروع خطه عقيده نظريه قانون وعد اعلان معاهده سياسه'.split(' '));
function maskName(text,name){
  const toks=simTok(name).filter(t=>t.length>=4); if(!toks.length) return text;
  const parts=String(text).match(/[ء-ي]+|[^ء-ي]+/g)||[];
  let prev=-1,prevI=-1;
  for(let i=0;i<parts.length;i++){
    if(!/^[ء-ي]/.test(parts[i])) continue;
    const p=pnm(parts[i]);
    if(prev>-1){
      const c=[p.replace(/^ال/,''),p.replace(/^[وفبلك]ال/,''),p.replace(/^[وفبلك]/,'')];
      if(toks.some(t=>c.some(v=>v.startsWith(t)&&v.length<=t.length+2))){ if(EPON.has(pnm(parts[prevI]))) parts[prevI]='مبدأ'; parts[i]='يحمل اسمه'; }
    }
    prevI=i; prev=EPON.has(p.replace(/^[وفبلك]?ال/,'').replace(/^[وفبلك](?=مبدا|مشروع|خطه|عقيده|نظريه|قانون|وعد|اعلان|معاهده|سياسه)/,''))?i:-1;
  }
  return parts.join('');
}
function simScore(a,b,gOf,famOf){
  let sc=0;
  if(gOf){ const ga=gOf(a),gb=gOf(b); if(ga&&ga===gb) sc+=4; }
  if(famOf){ const fa=famOf(a),fb=famOf(b); if(fa&&fa===fb) sc+=2; }
  if(a.u===b.u) sc+=1.5;
  const ta=new Set(simTok((a.n||'')+' '+(a.d||''))); let ov=0; simTok((b.n||'')+' '+(b.d||'')).forEach(w=>{ if(ta.has(w)) ov++; }); sc+=Math.min(ov,5)*0.8;
  const na=new Set(simTok(a.n||'')); if(simTok(b.n||'').some(w=>na.has(w))) sc+=2;
  const ya=simYears((a.d||'')+' '+(a.n||'')), yb=simYears((b.d||'')+' '+(b.n||''));
  if(ya.length&&yb.length){ const d=Math.min(...ya.map(y=>Math.min(...yb.map(z=>Math.abs(y-z))))); sc+=d<=2?2.5:d<=8?1.5:d<=20?.5:0; }
  const la=(a.s||a.d||'').length, lb=(b.s||b.d||'').length;
  if(la&&lb){ const r=Math.min(la,lb)/Math.max(la,lb); sc+=r>.75?1:r>.55?.4:0; }
  return sc;
}
function pickSimilar(x,pool,n,gOf,famOf){
  const ranked=pool.filter(y=>y.id!==x.id).map(y=>[simScore(x,y,gOf,famOf)+Math.random()*1.5,y]).sort((p,q)=>q[0]-p[0]);
  const out=[],sn=new Set([x.n]),sd=new Set([x.d]);
  for(const [,y] of ranked){ if(sn.has(y.n)||(y.d&&sd.has(y.d))) continue; out.push(y); sn.add(y.n); sd.add(y.d); if(out.length===n) break; }
  return out;
}
const WW2X=new Set(['p3','p12']);   // روزفلت وستالين أقرب خيارات لهتلر وموسوليني وتشرشل
function pNear(x,n,allowConf){
  const g=PGRPM[x.id],rel=PREL[g]||[];
  const ok=PE.filter(y=>y.id!==x.id&&PFEM.has(y.id)===PFEM.has(x.id)&&(allowConf||(y.s!==x.s&&!pconf(x,y))));
  const rank=y=>{const k=PGRPM[y.id]; if(g==='ww2'&&WW2X.has(y.id)) return 0.5; return k===g?0:rel.includes(k)?1:(y.u===x.u?2:3)};
  return ok.map(y=>[rank(y),-simScore(x,y)-Math.random()*1.5,y]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).slice(0,n).map(z=>z[2]);
}
const PBY={}; PE.forEach(x=>PBY[x.id]=x);
function HP(){
  if(!meta.histp||typeof meta.histp!=='object') meta.histp={};
  const h=meta.histp;
  if(!h.lv||typeof h.lv!=='object') h.lv={};
  if(!Array.isArray(h.wrong)) h.wrong=[];
  if(!h.best||typeof h.best!=='object') h.best={};
  if(!h.f||typeof h.f!=='object') h.f={u:'all',wrong:false};
  return h;
}
const plv=id=>HP().lv[id]||0;
function pmark(x,ok){
  const h=HP(); h.lv[x.id]=ok?Math.min(3,plv(x.id)+1):0;
  const w=h.wrong.indexOf(x.id);
  if(ok&&w>-1&&h.lv[x.id]>=2) h.wrong.splice(w,1);
  if(!ok&&w===-1) h.wrong.push(x.id);
  try{ bumpDay(ok); }catch(err){ saveMeta(); }
  saveMeta();
}
function ppool(){const h=HP(),f=h.f;return PE.filter(x=>(f.u==='all'||x.u===f.u)&&(!f.wrong||h.wrong.includes(x.id)));}
function pweak(arr,n){return arr.map(x=>[plv(x.id)+Math.random()*1.6,x]).sort((a,b)=>a[0]-b[0]).slice(0,n).map(x=>x[1]);}
const pdots=x=>'<span class="ht-dots" title="مستوى الحفظ">'+[1,2,3].map(n=>'<i class="'+(plv(x.id)>=n?'on':'')+'"></i>').join('')+'</span>';
const punit=x=>'<span class="ht-u">'+UNIT[x.u].ic+' '+UNIT[x.u].n+'</span>';
const ptop=(title,extra)=>'<div class="ht-top"><button type="button" class="ht-back" data-act="phome">↩ الشخصيات</button><b>'+title+'</b><span>'+(extra||'')+'</span></div>';
const PGAMES=[
  {id:'cards',ic:'🃏',t:'بطاقات',d:'اسم الشخصية ↔ من هي وما دورها',min:1},
  {id:'quiz', ic:'❓',t:'اختبار',d:'من هو؟ وما دور هذه الشخصية؟',min:4},
  {id:'tf',   ic:'⚖️',t:'صح أم خطأ',d:'هل هذا الوصف لهذه الشخصية؟',min:4},
  {id:'match',ic:'🔗',t:'مطابقة',d:'اربط كل شخصية بدورها',min:3},
  {id:'list', ic:'📚',t:'القائمة',d:'ابحث واقرأ التعريف الكامل',min:1}
];
function pGo(v){
  if(v==='phome') return vPHome();
  ({cards:()=>vPCards(true),quiz:()=>vPQuiz(true),tf:()=>vPTF(true),match:()=>vPMatch(true),list:()=>vPList()})[v]();
  window.scrollTo({top:0});
}
function vPHome(){
  HT.s='phome'; clearT();
  const h=HP(),f=h.f,P=ppool(),known=PE.filter(x=>plv(x.id)>=2).length,pct=Math.round(known/PE.length*100);
  const chip=(act,v,l,on)=>'<button type="button" class="ht-chip'+(on?' on':'')+'" data-act="'+act+'" data-v="'+v+'" aria-pressed="'+on+'">'+l+'</button>';
  put(`<div class="ht-top"><button type="button" class="ht-back" data-act="choose">↩ التاريخ</button><b>👤 الشخصيات</b><span></span></div>
  <section class="ht-hero"><div class="ht-ring" style="--p:${pct}"><span>${pct}%</span></div>
    <div><h2>شخصيات البكالوريا</h2><p>${PE.length} شخصية من الوحدات الثلاث. تعرف <b>${known}</b> منها. الأسئلة عن دور الشخصية وما اشتهرت به.</p></div></section>
  <div class="ht-filters" role="group" aria-label="تصفية">
    ${chip('pfu','all','الكل ('+PE.length+')',f.u==='all')}${['u1','u2','u3'].map(u=>chip('pfu',u,UNIT[u].ic+' '+UNIT[u].n+' ('+PE.filter(x=>x.u===u).length+')',f.u===u)).join('')}
    ${chip('pfw','1','🎯 أخطائي ('+h.wrong.length+')',!!f.wrong)}
  </div>
  <p class="ht-note">التصفية تنطبق على كل الأوضاع. الحالية: <b>${P.length}</b> شخصية.</p>
  <div class="ht-games">${PGAMES.map(g=>'<button type="button" class="ht-game" data-act="pgo" data-v="'+g.id+'"'+(P.length<g.min?' disabled':'')+'><span class="ic">'+g.ic+'</span><b>'+g.t+'</b><small>'+(P.length<g.min?'اختر تصفية أوسع':g.d)+'</small></button>').join('')}</div>`);
}
/* بطاقات */
function vPCards(first){
  HT.s='pcards'; clearT();
  if(first||!HT.pc){ const P=ppool(); if(!P.length){toast('لا توجد شخصيات ضمن التصفية');return vPHome();}
    HT.pc={deck:[...shuf(P.filter(x=>plv(x.id)<2)),...shuf(P.filter(x=>plv(x.id)>=2))],i:0,flip:false,rev:false}; }
  const c=HT.pc,x=c.deck[c.i];
  const nameSide='<div class="ht-ev">'+hx(x.n)+'</div>';
  const descSide='<div class="ht-txt"><b>'+hx(x.s)+'</b><p>'+hx(x.d)+'</p></div>';
  const front=c.rev?descSide:nameSide, back=c.rev?nameSide:descSide;
  put(ptop('بطاقات',(c.i+1)+' / '+c.deck.length)+`
  <div class="ht-tools"><button type="button" class="ht-mini" data-act="pcrev">${c.rev?'↔ الاسم أولًا':'↔ الوصف أولًا'}</button><button type="button" class="ht-mini" data-act="pcshuf">🔀 اخلط</button></div>
  <div class="ht-fc${c.flip?' flip':''}" data-act="pcflip" tabindex="0" role="button" aria-label="اقلب البطاقة">
    <div class="meta">${punit(x)}${pdots(x)}</div><div class="body">${c.flip?back:front}</div>
    <div class="hint">${c.flip?'':'اضغط لعرض الإجابة'}</div></div>
  <div class="ht-two"><button type="button" class="ht-btn no" data-act="pcno">لم أحفظها</button><button type="button" class="ht-btn yes" data-act="pcyes">عرفتها</button></div>
  <div class="ht-tools"><button type="button" class="ht-mini" data-act="pcprev">السابقة</button><button type="button" class="ht-mini" data-act="pcnext">التالية</button></div>`);
}
function pcNext(){ const c=HT.pc; c.i=(c.i+1)%c.deck.length; c.flip=false; vPCards(); }
/* اختبار */
function pNameOpts(x){ return shuf([x,...pNear(x,3,true)]); }
function pRoleOpts(x){ return shuf([x,...pNear(x,3)]); }
function vPQuiz(first){
  HT.s='pquiz'; clearT();
  if(first||!HT.pq){ const P=ppool(); if(P.length<4){toast('يلزم 4 شخصيات على الأقل');return vPHome();}
    HT.pq={items:pweak(P,P.length).map(x=>{const k=(PFEM.has(x.id)||Math.random()<.55)?'who':'role';return{x,k,o:k==='who'?pNameOpts(x):pRoleOpts(x)}}),i:0,score:0,miss:[],lock:false}; }
  const q=HT.pq; if(q.i>=q.items.length) return pQuizEnd();
  const it=q.items[q.i],x=it.x,w=it.k==='who';
  put(ptop('اختبار',(q.i+1)+' / '+q.items.length)+`<div class="ht-prog"><i style="width:${q.i/q.items.length*100}%"></i></div>
  <div class="ht-q"><small>${w?'من هي هذه الشخصية؟':'ما دور هذه الشخصية؟'}</small>${w?'<div class="ht-clue">'+hx(maskName(x.d,x.n))+'</div>':'<div class="ht-ev">'+hx(x.n)+'</div>'}</div>
  <div class="ht-opts">${it.o.map(o=>'<button type="button" class="ht-opt" data-act="pqa" data-v="'+o.id+'">'+hx(w?o.n:maskName(o.s,x.n))+'</button>').join('')}</div>`);
}
function pQuizAnswer(b){
  const q=HT.pq; if(q.lock)return; q.lock=true;
  const it=q.items[q.i],x=it.x,ok=b.dataset.v===x.id;
  HT.el.querySelectorAll('.ht-opt').forEach(e=>{e.disabled=true;if(e.dataset.v===x.id)e.classList.add('good');});
  if(!ok) b.classList.add('bad');
  pmark(x,ok); if(ok)q.score++; else q.miss.push(x);
  setTimeout(()=>{ if(ST.view!=='hist'||HT.s!=='pquiz'||HT.pq!==q)return; q.i++; q.lock=false; vPQuiz(); }, ok?700:1900);
}
function pQuizEnd(){
  const q=HT.pq,n=q.items.length; if(q.score===n) try{confetti();}catch(e){}
  put(ptop('النتيجة')+`<div class="ht-res"><div class="big">${q.score}<small>/${n}</small></div><p>${q.score===n?'جولة كاملة بلا خطأ 👏':q.score>=n*.7?'نتيجة قوية':'راجع الأخطاء وأعد المحاولة'}</p>
  ${q.miss.length?'<ul>'+q.miss.map(x=>'<li><b>'+hx(x.n)+'</b><span>'+hx(x.s)+'</span></li>').join('')+'</ul>':''}
  <div class="ht-two"><button type="button" class="ht-btn yes" data-act="pgo" data-v="quiz">جولة جديدة</button><button type="button" class="ht-btn" data-act="phome">الشخصيات</button></div></div>`);
}
/* صح أم خطأ */
function vPTF(first){
  HT.s='ptf'; clearT();
  if(first||!HT.pt){ const P=ppool(); if(P.length<4){toast('يلزم 4 شخصيات على الأقل');return vPHome();}
    HT.pt={items:pweak(P,P.length).map(x=>{ let y=x,truth=Math.random()<.5;
      if(!truth){ const c=pNear(x,3); y=c.length?c[Math.floor(Math.random()*c.length)]:x; if(y===x) truth=true; }
      return {x,y,truth}; }),i:0,score:0,miss:[],lock:false}; }
  const t=HT.pt; if(t.i>=t.items.length) return pTFEnd();
  const it=t.items[t.i];
  put(ptop('صح أم خطأ',(t.i+1)+' / '+t.items.length)+`<div class="ht-prog"><i style="width:${t.i/t.items.length*100}%"></i></div>
  <div class="ht-q"><small>هل هذا الوصف صحيح لهذه الشخصية؟</small><div class="ht-ev">${hx(it.x.n)}</div><div class="ht-clue" style="margin-top:12px;text-align:center">${hx(maskName(it.y.s,it.x.n))}</div></div>
  <div class="ht-two"><button type="button" class="ht-btn yes" data-act="ptfa" data-v="1">صح ✓</button><button type="button" class="ht-btn no" data-act="ptfa" data-v="0">خطأ ✗</button></div><div id="htTf" class="ht-msg" aria-live="polite"></div>`);
}
function pTFAnswer(b){
  const t=HT.pt; if(t.lock)return; t.lock=true;
  const it=t.items[t.i],ok=(b.dataset.v==='1')===it.truth;
  pmark(it.x,ok); if(ok)t.score++; else t.miss.push(it);
  HT.el.querySelectorAll('.ht-btn').forEach(e=>e.disabled=true);
  const m=$('#htTf'); m.className='ht-msg '+(ok?'good':'bad');
  m.innerHTML=(ok?'✅ صحيح. ':'❌ غير صحيح. ')+(it.truth?'الوصف لهذه الشخصية فعلًا.':'الوصف الصحيح لها: <b>'+hx(it.x.s)+'</b>');
  setTimeout(()=>{ if(ST.view!=='hist'||HT.s!=='ptf'||HT.pt!==t)return; t.i++; t.lock=false; vPTF(); }, ok?900:2300);
}
function pTFEnd(){
  const t=HT.pt,n=t.items.length; if(t.score===n) try{confetti();}catch(e){}
  put(ptop('النتيجة')+`<div class="ht-res"><div class="big">${t.score}<small>/${n}</small></div>
  ${t.miss.length?'<ul>'+t.miss.map(it=>'<li><b>'+hx(it.x.n)+'</b><span>'+hx(it.x.s)+'</span></li>').join('')+'</ul>':'<p>كل الإجابات صحيحة 👏</p>'}
  <div class="ht-two"><button type="button" class="ht-btn yes" data-act="pgo" data-v="tf">جولة جديدة</button><button type="button" class="ht-btn" data-act="phome">الشخصيات</button></div></div>`);
}
/* مطابقة */
function vPMatch(first){
  HT.s='pmatch';
  if(first||!HT.pm){ clearT(); const P=ppool(),seen=new Set(),pick=[];
    for(const x of shuf(P)){ if(seen.has(x.s))continue; seen.add(x.s); pick.push(x); if(pick.length===6)break; }
    if(pick.length<3){toast('يلزم 3 شخصيات على الأقل');return vPHome();}
    HT.pm={pick,L:shuf(pick),R:shuf(pick),sel:null,done:new Set(),wrong:0,t0:Date.now(),over:false};
    HT.timer=setInterval(()=>{ if(ST.view!=='hist'||HT.s!=='pmatch'||!HT.pm||HT.pm.over){clearT();return;} const c=$('#htClock');if(c)c.textContent=((Date.now()-HT.pm.t0)/1000).toFixed(1); },100); }
  const m=HT.pm;
  if(m.over){
    const h=HP(),t=m.time,prev=h.best.match,rec=!prev||t<prev; if(rec){h.best.match=t;saveMeta();}
    return put(ptop('النتيجة')+`<div class="ht-res"><div class="big">${t.toFixed(1)}<small> ث</small></div><p>${m.wrong?'أخطأت '+m.wrong+' مرة':'بلا أي خطأ 👏'}</p><p>${rec?'🏆 أسرع وقت لك!':'أسرع وقت: '+prev.toFixed(1)+' ث'}</p>
    <div class="ht-two"><button type="button" class="ht-btn yes" data-act="pgo" data-v="match">لعبة جديدة</button><button type="button" class="ht-btn" data-act="phome">الشخصيات</button></div></div>`);
  }
  put(ptop('مطابقة','⏱ <b id="htClock">'+((Date.now()-m.t0)/1000).toFixed(1)+'</b>')+`<p class="ht-note" style="text-align:center">اضغط الشخصية ثم دورها</p>
  <div class="ht-mg"><div>${m.L.map(x=>'<button type="button" class="ht-tile dt'+(m.done.has(x.id)?' done':'')+(m.sel&&m.sel.s==='L'&&m.sel.id===x.id?' sel':'')+'" data-act="pmt" data-s="L" data-v="'+x.id+'">'+hx(x.n)+'</button>').join('')}</div>
  <div>${m.R.map(x=>'<button type="button" class="ht-tile ev sm'+(m.done.has(x.id)?' done':'')+(m.sel&&m.sel.s==='R'&&m.sel.id===x.id?' sel':'')+'" data-act="pmt" data-s="R" data-v="'+x.id+'">'+hx(x.s)+'</button>').join('')}</div></div>`);
}
function pMatchTap(b){
  const m=HT.pm,s=b.dataset.s,id=b.dataset.v; if(m.done.has(id)||m.over)return;
  if(!m.sel||m.sel.s===s){ m.sel={s,id}; return vPMatch(); }
  const a=m.sel; m.sel=null;
  if(a.id===id){ m.done.add(id); pmark(PBY[id],true);
    if(m.done.size===m.pick.length){ m.over=true; m.time=(Date.now()-m.t0)/1000; clearT(); try{confetti();}catch(e){} }
    return vPMatch(); }
  m.wrong++; pmark(PBY[a.s==='L'?a.id:id],false);
  HT.el.querySelectorAll('.ht-tile').forEach(t=>{ if(t===b||(t.dataset.s===a.s&&t.dataset.v===a.id)) t.classList.add('shake'); });
  setTimeout(()=>{ if(HT.s==='pmatch'&&HT.pm===m) vPMatch(); }, 450);
}
/* القائمة */
const pnm=s=>String(s).normalize('NFD').replace(/[ً-ٟـ]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').toLowerCase();
function vPList(){
  HT.s='plist'; clearT();
  const P=ppool(); let last='';
  const rows=P.map(x=>{
    const g=x.u!==last?'<div class="ht-year" style="direction:rtl;text-align:start">'+UNIT[x.u].ic+' '+UNIT[x.u].n+' · '+UNIT[x.u].s+'</div>':''; last=x.u;
    return g+'<div class="ht-prow" data-act="plrow" data-q="'+hx(pnm(x.n+' '+x.s+' '+x.d))+'"><div class="top"><b>'+hx(x.n)+'</b>'+pdots(x)+'</div><div class="s">'+hx(x.s)+'</div><div class="full">'+hx(x.d)+'</div></div>';
  }).join('');
  put(ptop('القائمة',P.length+' شخصية')+`<input class="ht-search" id="htPq" type="search" placeholder="ابحث بالاسم أو بما يتعلق به" aria-label="بحث"><p class="ht-note">اضغط على أي شخصية لقراءة تعريف الكتاب كاملًا.</p><div class="ht-line" id="htPl">${rows||'<div class="empty">لا توجد شخصيات ضمن التصفية</div>'}</div>`);
}
function onInput(e){
  if(e.target.id==='htPq'||e.target.id==='htTq'){ const q=pnm(e.target.value.trim()); HT.el.querySelectorAll('.ht-prow').forEach(r=>{ r.hidden=!!q&&!r.dataset.q.includes(q); }); }
}
window.__HT={E,H,lv,PE,pNear,TE,tlv};
try{ if(ST.view==='welcome' || (!curLang() && ST.view!=='study' && ST.view!=='hist')) render(); }catch(err){}
})();
