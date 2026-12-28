/* Jib El BAC — الأدوات: المشاركة والأجهزة الضعيفة والأدعية والتثبيت والاحتفال وService Worker */

(function(){
const $=(q)=>document.querySelector(q), URL_=location.origin+location.pathname;
const MSG='🎓🔥 Jib El BAC | طريقك نحو التفوق في البكالوريا!\nاحفظ مصطلحات الباك بطريقة ممتعة — إنجليزي + فرنسي + تاريخ 🇬🇧🇫🇷📜\n';
const toast=t=>{const e=document.createElement('div');e.className='vt-toast';e.textContent=t;document.body.appendChild(e);setTimeout(()=>e.remove(),2900)};
// نجوم خلفية هادئة
const cv=document.createElement('canvas');cv.id='vtStars';document.body.prepend(cv);
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){const x=cv.getContext('2d');let P=[];
 const rs=()=>{cv.width=innerWidth;cv.height=innerHeight;P=Array.from({length:Math.min(55,innerWidth/14|0)},()=>({x:Math.random()*cv.width,y:Math.random()*cv.height,r:Math.random()*1.6+.3,v:Math.random()*.25+.05,a:Math.random()*6}))};rs();addEventListener('resize',rs);
 (function f(){if(document.documentElement.classList.contains('lite')){setTimeout(f,1500);return}x.clearRect(0,0,cv.width,cv.height);P.forEach(p=>{p.y-=p.v;p.a+=.03;if(p.y<-5){p.y=cv.height+5;p.x=Math.random()*cv.width}x.globalAlpha=.35+.35*Math.sin(p.a);x.fillStyle=document.documentElement.getAttribute('data-theme')==='0048'?'#d01638':'#e0b458';x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fill()});requestAnimationFrame(f)})()}
// زر المشاركة والتثبيت
let dip=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();dip=e;const b=$('#vtInstall');if(b)b.style.display='flex';showInstall()});
const w=document.createElement('div');w.className='fab-wrap';
w.innerHTML=`<div class="fab-menu"><button data-a="sg">✨ اضغط</button><button data-a="lt" id="vtLite"></button><div style="display:none"><button data-a="in" id="vtInstall" style="display:none">📲 ثبّت التطبيق</button></div></div><button class="fab" aria-label="مشاركة">🚀</button>`;
document.body.appendChild(w);
function liteLbl(){const b=document.getElementById('vtLite');if(b)b.textContent=document.documentElement.classList.contains('lite')?'⚡ وضع الأجهزة الضعيفة: مفعّل ✓':'⚡ وضع الأجهزة الضعيفة: متوقف'}
liteLbl();
const DUA_GROUPS=[
 {id:'succ',name:'🎯 النجاح والتوفيق',items:[
  ['«وَمَا تَوْفِيقِي إِلَّا بِاللَّهِ ۚ عَلَيْهِ تَوَكَّلْتُ وَإِلَيْهِ أُنِيبُ»','سورة هود، الآية 88'],
  ['«رَبَّنَا آتِنَا مِن لَّدُنكَ رَحْمَةً وَهَيِّئْ لَنَا مِنْ أَمْرِنَا رَشَدًا»','سورة الكهف، الآية 10'],
  ['«رَّبِّ أَدْخِلْنِي مُدْخَلَ صِدْقٍ وَأَخْرِجْنِي مُخْرَجَ صِدْقٍ وَاجْعَل لِّي مِن لَّدُنكَ سُلْطَانًا نَّصِيرًا»','سورة الإسراء، الآية 80']]},
 {id:'mem',name:'🧠 الحفظ والفهم',items:[
  ['«رَّبِّ زِدْنِي عِلْمًا»','سورة طه، الآية 114'],
  ['«اللَّهُمَّ انْفَعْنِي بِمَا عَلَّمْتَنِي، وَعَلِّمْنِي مَا يَنْفَعُنِي، وَزِدْنِي عِلْمًا»','رواه الترمذي وابن ماجه'],
  ['«اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا»','رواه ابن ماجه']]},
 {id:'easy',name:'🌿 التسهيل والتيسير',items:[
  ['«اللَّهُمَّ لَا سَهْلَ إِلَّا مَا جَعَلْتَهُ سَهْلًا، وَأَنْتَ تَجْعَلُ الْحَزْنَ إِذَا شِئْتَ سَهْلًا»','رواه ابن حبان'],
  ['«رَبِّ اشْرَحْ لِي صَدْرِي، وَيَسِّرْ لِي أَمْرِي، وَاحْلُلْ عُقْدَةً مِّن لِّسَانِي، يَفْقَهُوا قَوْلِي»','سورة طه، الآيات 25 – 28'],
  ['«حَسْبِيَ اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ ۖ عَلَيْهِ تَوَكَّلْتُ ۖ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ»','سورة التوبة، الآية 129']]}
];
function copyText(t){return (navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(t):Promise.reject()).catch(()=>{const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0';document.body.appendChild(a);a.select();let ok=false;try{ok=document.execCommand('copy')}catch(_){}a.remove();if(!ok)throw 0})}
const LEARNER_DUAS=[
 {id:'gen',name:'🌟 عامة',items:[
  ['«وَقُل رَّبِّ زِدْنِي عِلْمًا»','سورة طه، الآية 114'],
  ['اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا مُتَقَبَّلًا','دعاء عام للمتعلم']]},
 {id:'before',name:'📖 قبل المذاكرة',items:[
  ['بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ','قبل المذاكرة'],
  ['اللَّهُمَّ انْفَعْنِي بِمَا عَلَّمْتَنِي، وَعَلِّمْنِي مَا يَنْفَعُنِي، وَزِدْنِي عِلْمًا','قبل المذاكرة'],
  ['«رَبِّ اشْرَحْ لِي صَدْرِي * وَيَسِّرْ لِي أَمْرِي * وَاحْلُلْ عُقْدَةً مِّن لِّسَانِي * يَفْقَهُوا قَوْلِي»','سورة طه، الآيات 25–28']]},
 {id:'during',name:'✍️ أثناء المذاكرة',items:[
  ['اللَّهُمَّ لَا سَهْلَ إِلَّا مَا جَعَلْتَهُ سَهْلًا، وَأَنْتَ تَجْعَلُ الْحَزْنَ إِذَا شِئْتَ سَهْلًا','أثناء المذاكرة'],
  ['اللَّهُمَّ افْتَحْ عَلَيَّ فُتُوحَ الْعَارِفِينَ، وَارْزُقْنِي فَهْمَ النَّبِيِّينَ، وَحِفْظَ الْمُرْسَلِينَ','أثناء المذاكرة']]},
 {id:'after',name:'✅ بعد الانتهاء',items:[
  ['اللَّهُمَّ إِنِّي أَسْتَوْدِعُكَ مَا تَعَلَّمْتُ، فَرُدَّهُ إِلَيَّ عِنْدَ حَاجَتِي إِلَيْهِ، وَلَا تُنْسِنِيهِ يَا رَبَّ الْعَالَمِينَ','بعد الانتهاء'],
  ['الْحَمْدُ لِلَّهِ الَّذِي بِنِعْمَتِهِ تَتِمُّ الصَّالِحَاتُ','بعد الانتهاء']]},
 {id:'ikhlas',name:'🤍 دعاء الإخلاص',items:[
  ['اللَّهُمَّ اجْعَلْ عَمَلِي خَالِصًا لِوَجْهِكَ الْكَرِيمِ، وَبَارِكْ لِي فِي عَمَلِي، وَانْفَعْنِي بِهِ، وَاجْعَلْهُ حُجَّةً لِي لَا عَلَيَّ','دعاء الإخلاص']]}
];
function openDuas(G,title,end){
 G=G||LEARNER_DUAS.concat(DUA_GROUPS); if(document.querySelector('.vt-duas'))return;
 const d=document.createElement('div');d.className='vt-duas';
 d.innerHTML=`<div class="vd-box" role="dialog" aria-modal="true" aria-label="أدعية"><button type="button" class="vd-x" aria-label="إغلاق">✕</button><h3>${title||'📖 أدعية المتعلم'}</h3><p class="vd-sub">اختر نوع الدعاء</p><div class="vd-tabs"></div><div class="vd-list"></div><p class="vd-end">${end||'بالتوفيق والنجاح في الباك 🤍'}</p></div>`;
 const tabs=d.querySelector('.vd-tabs'),list=d.querySelector('.vd-list');
 G.forEach((g,i)=>{const b=document.createElement('button');b.type='button';b.className='vd-tab';b.dataset.g=g.id;b.textContent=g.name;tabs.appendChild(b)});
 function show(id){
  tabs.querySelectorAll('.vd-tab').forEach(b=>b.classList.toggle('on',b.dataset.g===id));
  const g=G.find(x=>x.id===id);list.textContent='';list.scrollTop=0;
  g.items.forEach(([t,src])=>{const c=document.createElement('div');c.className='vd-card';
   const a=document.createElement('div');a.className='vd-t';a.textContent=t;
   const f=document.createElement('div');f.className='vd-foot';
   const sp=document.createElement('span');sp.textContent=src;
   const cb=document.createElement('button');cb.type='button';cb.className='vd-copy';cb.textContent='📋 نسخ';cb.dataset.t=t;
   f.append(sp,cb);c.append(a,f);list.appendChild(c)})}
 show(G[0].id);
 const close=()=>{d.remove();document.removeEventListener('keydown',onKey)};
 const onKey=e=>{if(e.key==='Escape')close()};
 document.addEventListener('keydown',onKey);
 d.addEventListener('click',async e=>{
  if(e.target===d||e.target.closest('.vd-x')){close();return}
  const tb=e.target.closest('.vd-tab');if(tb){show(tb.dataset.g);return}
  const cb=e.target.closest('.vd-copy');if(cb){try{await copyText(cb.dataset.t);toast('تم نسخ الدعاء ✅')}catch(_){toast('حدّد الدعاء وانسخه يدويًا')}}
 });
 document.body.appendChild(d);d.querySelector('.vd-tab.on').focus();
}
w.querySelector('.fab').onclick=()=>w.classList.toggle('open');
if(!(matchMedia('(display-mode:standalone)').matches||navigator.standalone)){$('#vtInstall').style.display='flex'}
window.openDuas=function(){openDuas()};
window.openLearnerDuas=window.openDuas;
w.addEventListener('click',async e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;
 if(a==='sg'&&window.jibOpenRewards)window.jibOpenRewards();
 if(a==='wa')open('https://wa.me/?text='+encodeURIComponent(MSG+URL_));
 if(a==='tg')open('https://t.me/share/url?url='+encodeURIComponent(URL_)+'&text='+encodeURIComponent(MSG));
 if(a==='cp'){try{await navigator.clipboard.writeText(URL_);toast('تم نسخ الرابط ✅')}catch(_){prompt('انسخ الرابط:',URL_)}}
 if(a==='du')openDuas();
 if(a==='lt'){const on=!document.documentElement.classList.contains('lite');document.documentElement.classList.toggle('lite',on);try{localStorage.setItem('jibLite',on?'1':'0')}catch(_){}liteLbl();toast(on?'⚡ تم تفعيل وضع الأجهزة الضعيفة — موقع أخف وأسرع':'✨ عاد الموقع بكامل جودته')}
 if(a==='in'){if(dip){dip.prompt();dip=null}else if(/iphone|ipad|ipod/i.test(navigator.userAgent))iosGuide();else toast('افتح قائمة المتصفح ⋮ ثم «تثبيت التطبيق» أو «حفظ ومشاركة ← تثبيت» 📲')}
 w.classList.remove('open')});
document.addEventListener('click',e=>{if(!w.contains(e.target))w.classList.remove('open')});

const isIOS=/iphone|ipad|ipod/i.test(navigator.userAgent),standalone=matchMedia('(display-mode:standalone)').matches||navigator.standalone;
function showInstall(){const c=document.getElementById('installCard');if(!c)return;let x=0;try{x=+localStorage.getItem('vt_inst_x')||0}catch(_){}
 const mobile=/android|iphone|ipad|ipod/i.test(navigator.userAgent);
 c.style.display=(!standalone&&mobile&&Date.now()-x>6048e5)?'':'none'}
function iosGuide(){const d=document.createElement('div');d.className='vt-win';d.innerHTML=`<div><div class="tr">📲</div><h3>ثبّت التطبيق على آيفون</h3><ol class="ios-steps"><li>افتح الموقع من <b>سفاري</b></li><li>اضغط زر المشاركة ⬆️ في الأسفل</li><li>اختر «إضافة إلى الشاشة الرئيسية»</li></ol><button class="btn lg cta-go">فهمت ✓</button></div>`;d.onclick=e=>{if(e.target===d||e.target.closest('button'))d.remove()};document.body.appendChild(d)}
document.addEventListener('click',e=>{
 if(e.target.closest('#installX')){try{localStorage.setItem('vt_inst_x',Date.now())}catch(_){}document.getElementById('installCard').style.display='none';return}
 if(e.target.closest('#installGo')){if(dip){dip.prompt();dip.userChoice&&dip.userChoice.then(()=>{dip=null});}else if(isIOS)iosGuide();else toast('افتح قائمة المتصفح ⋮ ثم «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية»')}});
new MutationObserver(showInstall).observe(document.body,{childList:true,subtree:true});showInstall();
addEventListener('appinstalled',()=>{const v=$('#vtInstall');if(v)v.style.display='none';toast('تم تثبيت التطبيق 🎉')});
// احتفال عند بلوغ إنجازات الوحدات
function confetti(){if(document.documentElement.classList.contains('lite'))return;const c=document.createElement('canvas');c.id='vtConfetti';c.width=innerWidth;c.height=innerHeight;document.body.appendChild(c);const x=c.getContext('2d'),col=['#ffd23f','#ff4d6d','#3a5ef7','#2ecc71','#fff'];
 const P=Array.from({length:150},()=>({x:innerWidth/2,y:innerHeight*.45,vx:(Math.random()-.5)*16,vy:-Math.random()*16-4,s:Math.random()*8+4,c:col[Math.random()*5|0],r:Math.random()*6,vr:(Math.random()-.5)*.4}));let t=0;
 (function f(){x.clearRect(0,0,c.width,c.height);P.forEach(p=>{p.vy+=.35;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);x.restore()});if(++t<170)requestAnimationFrame(f);else c.remove()})()}
function win(u){confetti();navigator.vibrate&&navigator.vibrate([80,40,120]);const d=document.createElement('div');d.className='vt-win';
 d.innerHTML=`<div><div class="tr">🏆</div><h3>مبروك! أتقنت الوحدة</h3><p>${u.titleAr||u.title}<br>أنت أقرب للعلامة الكاملة 💪</p><button class="btn lg cta-go">كمّل التقدم ▶</button></div>`;
 d.onclick=e=>{if(e.target===d||e.target.closest('button'))d.remove()};document.body.appendChild(d)}
const K='vt_ms';let seen={};try{seen=JSON.parse(localStorage.getItem(K)||'{}')}catch(_){}
let first=true,tm;
function check(){ if(typeof UNITS==='undefined'||typeof masteryPct!=='function')return;
 Object.keys(UNITS).forEach(id=>{const u=UNITS[id];if(!u||!u.terms)return;const p=masteryPct(u.terms),was=seen[id]||0,ms=[25,50,75,100].filter(m=>p>=m).pop()||0;
  if(ms>was){seen[id]=ms;try{localStorage.setItem(K,JSON.stringify(seen))}catch(_){}
   if(!first){ms===100?win(u):toast('🎯 وصلت '+ms+'% في '+(u.titleAr||u.title))}}});first=false}
const later=()=>{clearTimeout(tm);tm=setTimeout(check,500)};
document.addEventListener('click',later);document.addEventListener('keyup',later);setTimeout(check,800);
if('serviceWorker' in navigator&&location.protocol.startsWith('http')){
  const hadSW = !!navigator.serviceWorker.controller; let reloaded = false;
  navigator.serviceWorker.addEventListener('controllerchange', ()=>{ if(!hadSW || reloaded) return; reloaded = true; location.reload(); });
  addEventListener('load', ()=>{
    navigator.serviceWorker.register('sw.js', { updateViaCache:'none' }).then(reg=>{
      const chk = ()=>{ try{ reg.update(); }catch(e){} };
      chk(); document.addEventListener('visibilitychange', ()=>{ if(!document.hidden) chk(); }); setInterval(chk, 30*60*1000);
    }).catch(()=>{});
  });
}
})();
