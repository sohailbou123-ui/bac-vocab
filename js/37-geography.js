/* Jib El BAC — قسم الجغرافيا: التواريخ والمصطلحات والخرائط
   البيانات في data/geography.js و data/world-map.js. لا تغيّر ترتيب العناصر القديمة فيبقى تقدّم الطلاب. */
(function(){
const S=window.GEO_T_RAW.trim().split('\n');
const TE=S.map((l,i)=>{const a=l.split('|');return{id:'gt'+i,n:a[0],u:a[1],d:a[2]};});
const TBY={}; TE.forEach(x=>TBY[x.id]=x);
const G={s:'choose',timer:null};
const UNIT={u1:{n:'الوحدة 1',s:'واقع الاقتصاد العالمي',ic:'🌍'},u2:{n:'الوحدة 2',s:'القوى الاقتصادية الكبرى',ic:'🏭'},u3:{n:'الوحدة 3',s:'الاقتصاد والتنمية في دول الجنوب',ic:'🌱'}};
const MON=['جانفي','فيفري','مارس','أفريل','ماي','جوان','جويلية','أوت','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const P2=n=>String(n).padStart(2,'0');
const E=window.GEO_D_RAW.trim().split('\n').map((l,i)=>{
  const a=l.split('|'),p=a[0].split('-').map(Number),Y=p[0],M=p[1],D=p[2];
  return{id:'gd'+i,t:a[1],u:a[2],bac:a[3]==='s',y:Y,k:Y*10000+M*100+D,lab:P2(D)+' '+MON[M-1]+' '+Y};
});
const EBY={}; E.forEach(e=>EBY[e.id]=e);
const BY={}; E.forEach(e=>BY[e.id]=e.k);
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const hx=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const bump=ok=>{try{bumpDay(ok);}catch(err){}};
function store(key){
  if(!meta[key]||typeof meta[key]!=='object') meta[key]={};
  const h=meta[key];
  if(!h.lv||typeof h.lv!=='object') h.lv={};
  if(!Array.isArray(h.wrong)) h.wrong=[];
  if(!h.best||typeof h.best!=='object') h.best={};
  if(!h.f||typeof h.f!=='object') h.f={u:'all',wrong:false};
  return h;
}
const GD=()=>store('geogd'), GT=()=>store('geogt'), GM=()=>store('geom');
const lvD=id=>GD().lv[id]||0, lvT=id=>GT().lv[id]||0, lvM=id=>GM().lv[id]||0;
function markD(e,ok){const h=GD();h.lv[e.id]=ok?Math.min(3,lvD(e.id)+1):0;const w=h.wrong.indexOf(e.id);if(ok&&w>-1&&h.lv[e.id]>=2)h.wrong.splice(w,1);if(!ok&&w===-1)h.wrong.push(e.id);bump(ok);saveMeta();}
function markT(x,ok){const h=GT();h.lv[x.id]=ok?Math.min(3,lvT(x.id)+1):0;const w=h.wrong.indexOf(x.id);if(ok&&w>-1&&h.lv[x.id]>=2)h.wrong.splice(w,1);if(!ok&&w===-1)h.wrong.push(x.id);bump(ok);saveMeta();}
function markM(iso,ok){const h=GM();h.lv[iso]=ok?Math.min(3,lvM(iso)+1):0;const w=h.wrong.indexOf(iso);if(ok&&w>-1&&h.lv[iso]>=2)h.wrong.splice(w,1);if(!ok&&w===-1)h.wrong.push(iso);bump(ok);saveMeta();}
/* ---------- الخرائط: بيانات العالم ---------- */
const WC={}; (window.WORLD_GEO||[]).forEach(c=>WC[c.i]=c);
const PROJ=(lon,lat)=>[(lon+180)/360*1000,(90-lat)/180*500];
function ringPath(r){return r.map((c,i)=>{const p=PROJ(c[0],c[1]);return (i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1);}).join('')+'Z';}
function countryPath(c){let d='';for(const poly of c.p)for(const ring of poly)d+=ringPath(ring);return d;}
const CPATH={}; Object.values(WC).forEach(c=>{CPATH[c.i]=countryPath(c);});
/* ---------- الخرائط: بناء الموضوعات ---------- */
const REGIONS={
  world:[0,0,1000,500], europe:[468,50,160,112], mena:[560,125,135,100], asia:[655,35,275,210],
  africa:[438,138,225,220], namerica:[18,42,355,198], samerica:[265,208,148,205], oceania:[795,262,205,128], eastasia:[755,112,168,145]
};
const MKEY={eu:'europe',opec:'world',brics:'world',oil:'world',gas:'world',wheat:'world',rice:'world',indus:'world',north:'world'};
const GMAPS=(window.GEO_MAPS||[]).map(m=>{
  const members=[]; m.groups.forEach((g,gi)=>g.isos.forEach(iso=>{ if(WC[iso]) members.push({iso,gi,n:WC[iso].ar||WC[iso].n}); }));
  let bb=null;
  if(members.length){ let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9; members.forEach(mm=>{ (WC[mm.iso].p||[]).forEach(poly=>poly.forEach(ring=>ring.forEach(c=>{const p=PROJ(c[0],c[1]); if(p[0]<x0)x0=p[0]; if(p[0]>x1)x1=p[0]; if(p[1]<y0)y0=p[1]; if(p[1]>y1)y1=p[1];})));});
    const vb=REGIONS[MKEY[m.id]||'world']; bb=vb&&(vb[2]>=x1-x0-10)&&(vb[3]>=y1-y0-10)?vb:[x0-28,y0-22,(x1-x0)+56,(y1-y0)+44]; }
  const gOf={}; members.forEach(mm=>gOf[mm.iso]=mm.gi);
  return Object.assign({},m,{members,gOf,vb:bb||REGIONS.world});
});
const MBA={}; GMAPS.forEach(m=>MBA[m.id]=m);
function mapCountries(m){ return m.members.map(x=>x.iso); }

/* أكبر كتلة يابسة للدولة (يتجاهل الجزر البعيدة مثل غويانا أو ألاسكا) */
const FBOX={};
function focusBox(iso){
  if(FBOX[iso]) return FBOX[iso];
  const c=WC[iso]; if(!c||!c.p||!c.p.length) return null;
  let best=null;
  c.p.forEach(poly=>{
    let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9,n=0;
    poly.forEach(ring=>ring.forEach(pt=>{ const p=PROJ(pt[0],pt[1]); if(p[0]<x0)x0=p[0]; if(p[0]>x1)x1=p[0]; if(p[1]<y0)y0=p[1]; if(p[1]>y1)y1=p[1]; n++; }));
    const area=(x1-x0)*(y1-y0), score=area*Math.log2(n+2);
    if(!best||score>best.score) best={x0,y0,x1,y1,area,score,cx:(x0+x1)/2,cy:(y0+y1)/2};
  });
  FBOX[iso]=best; return best;
}
/* تقريب الخريطة على دولة معينة مع الحفاظ على نسبة أبعاد الخريطة الأصلية */
function zoomFor(m, iso, minW, minH){
  const base=m.vb, b=focusBox(iso); if(!b) return base;
  const ar=base[2]/base[3], bw=b.x1-b.x0, bh=b.y1-b.y0;
  let w=Math.max(bw*2.8+10, minW), h=Math.max(bh*2.8+10, minH);
  if(w/h<ar) w=h*ar; else h=w/ar;
  if(w>=base[2]||h>=base[3]) return base;
  const x=Math.max(base[0], Math.min(b.cx-w/2, base[0]+base[2]-w));
  const y=Math.max(base[1], Math.min(b.cy-h/2, base[1]+base[3]-h));
  return [x,y,w,h];
}
const parseVB=s=>String(s||'').trim().split(/[\s,]+/).map(Number);
const vbStr=vb=>vb.map(v=>Math.round(v*10)/10).join(' ');
const vbEq=(a,b)=>!!(a&&b&&Math.abs(a[0]-b[0])<.05&&Math.abs(a[1]-b[1])<.05&&Math.abs(a[2]-b[2])<.05&&Math.abs(a[3]-b[3])<.05);
function setVB(svg,vb){ svg.setAttribute('viewBox',vb.map(v=>Math.round(v*100)/100).join(' ')); }
function syncZoom(svg){
  const wrap=svg.closest?svg.closest('.gm-wrap'):null; if(!wrap) return;
  const cur=parseVB(svg.getAttribute('viewBox')), full=parseVB(svg.dataset.full), home=parseVB(svg.dataset.home);
  if(!cur.length||!full.length||!home.length) return;
  wrap.querySelectorAll('.gm-zb').forEach(b=>{
    const d=b.dataset.v;
    if(d==='in') b.disabled = cur[2] <= full[2]/10 + .02;
    else if(d==='out') b.disabled = cur[2] >= full[2] - .05 && cur[3] >= full[3] - .05;
    else b.disabled = vbEq(cur, home);
  });
}
/* أزرار التكبير/التصغير + السحب بالفأرة عند التقريب */
function zoomMap(btn){
  const wrap=btn.closest?btn.closest('.gm-wrap'):null, svg=wrap&&wrap.querySelector('.gm-svg'); if(!svg) return;
  const cur=parseVB(svg.getAttribute('viewBox')), full=parseVB(svg.dataset.full), home=parseVB(svg.dataset.home);
  if(cur.length!==4||full.length!==4||home.length!==4) return;
  const dir=btn.dataset.v;
  if(dir==='reset'){ setVB(svg,home); syncZoom(svg); return; }
  const f=dir==='in'?1/1.45:1.45, ar=full[2]/full[3];
  let w=cur[2]*f, minW=full[2]/10;
  w=Math.min(Math.max(w,minW),full[2]);
  let h=w/ar; if(h>full[3]){ h=full[3]; w=h*ar; }
  const cx=cur[0]+cur[2]/2, cy=cur[1]+cur[3]/2;
  let x=Math.min(Math.max(cx-w/2,full[0]),full[0]+full[2]-w);
  let y=Math.min(Math.max(cy-h/2,full[1]),full[1]+full[3]-h);
  setVB(svg,[x,y,w,h]); syncZoom(svg);
}
function onMapDown(e){
  if(!e||e.pointerType==='touch') return;
  if(e.button&&e.button!==0) return;
  const t=e.target&&e.target.closest?e.target.closest('.gm-svg'):null; if(!t) return;
  G.pan={svg:t,id:e.pointerId,x:e.clientX,y:e.clientY,vb:parseVB(t.getAttribute('viewBox')),full:parseVB(t.dataset.full),rect:t.getBoundingClientRect(),moved:false};
}
function onMapMove(e){
  const p=G.pan; if(!p||p.id!==e.pointerId) return;
  const dx=e.clientX-p.x, dy=e.clientY-p.y;
  if(!p.moved){ if(Math.hypot(dx,dy)<5) return; p.moved=true; try{p.svg.setPointerCapture(p.id);}catch(err){} }
  const sc=Math.max(p.vb[2]/p.rect.width, p.vb[3]/p.rect.height);
  const f=p.full, w=p.vb[2], h=p.vb[3];
  let x=Math.min(Math.max(p.vb[0]-dx*sc,f[0]),f[0]+f[2]-w);
  let y=Math.min(Math.max(p.vb[1]-dy*sc,f[1]),f[1]+f[3]-h);
  if(f[2]-w<.01) x=f[0];
  if(f[3]-h<.01) y=f[1];
  setVB(p.svg,[x,y,w,h]); syncZoom(p.svg);
}
function onMapUp(e){
  const p=G.pan; if(!p||p.id!==e.pointerId) return;
  if(p.moved){ G.noClick=Date.now()+350; try{p.svg.releasePointerCapture(p.id);}catch(err){} }
  G.pan=null;
}
function svgMap(m,opt){
  opt=opt||{}; const sel=opt.sel||{}, done=opt.done||{}, mark=opt.mark||{};
  const focus=opt.focus||null;
  const vb=focus?zoomFor(m,focus,opt.focusMinW||44,opt.focusMinH||34):m.vb;
  const homeS=vbStr(vb), fullS=vbStr(m.vb);
  const canOut=!(vb[2]>=m.vb[2]-.05&&vb[3]>=m.vb[3]-.05);
  /* خطوط الشبكة (كل 10 درجات طول/عرض على الإسقاط) */
  let grid='';
  for(let gx=100;gx<1000;gx+=100){ if(gx>vb[0]&&gx<vb[0]+vb[2]) grid+='<line x1="'+gx+'" y1="'+vb[1]+'" x2="'+gx+'" y2="'+(vb[1]+vb[3])+'"/>'; }
  for(let gy=50;gy<500;gy+=50){ if(gy>vb[1]&&gy<vb[1]+vb[3]) grid+='<line x1="'+vb[0]+'" y1="'+gy+'" x2="'+(vb[0]+vb[2])+'" y2="'+gy+'"/>'; }
  let shapes='';
  for(const iso in CPATH){
    let fill='#f2efe2', cls='gm-c';
    if(m.gOf[iso]!=null){ const g=m.groups[m.gOf[iso]]; fill=(opt.learn||sel[iso]||done[iso])?g.c:'#a8c4dc'; cls+=' gm-ok'; }
    if(mark[iso]==='good'){fill='#22a565';cls+=' gm-good';}
    if(mark[iso]==='bad'){fill='#dc3d3d';cls+=' gm-bad';}
    if(mark[iso]==='miss'){fill='#f0a33a';cls+=' gm-miss';}
    if(sel[iso]){cls+=' gm-sel';}
    if(opt.target===iso){cls+=' gm-target';}
    shapes+='<path class="'+cls+'" data-iso="'+iso+'" fill="'+fill+'" d="'+CPATH[iso]+'"'+(opt.click?' data-mc="1"':'')+'></path>';
  }
  /* حلقة نبض حول الدولة المطلوبة/المختارة أو الدولة الصحيحة بعد الحكم */
  let pin='';
  let pinIso=focus;
  if(opt.judged){ for(const k in mark){ if(mark[k]==='good'){ pinIso=k; break; } } }
  const fo=pinIso?focusBox(pinIso):null;
  if(fo){
    const R=Math.max(vb[2]*0.032, 1.1).toFixed(2);
    const ok=opt.judged||mark[pinIso]==='good';
    pin='<g class="gm-pin'+(ok?' gm-pin-ok':'')+'" pointer-events="none"><circle class="gm-halo" cx="'+fo.cx.toFixed(1)+'" cy="'+fo.cy.toFixed(1)+'" r="'+R+'"/><circle class="gm-ring" cx="'+fo.cx.toFixed(1)+'" cy="'+fo.cy.toFixed(1)+'" r="'+R+'"/></g>';
  }
  /* علامات ✓ / ✕ فوق الدولة الصحيحة والخاطئة */
  let marks='';
  for(const iso in mark){
    const k=mark[iso]; if(k!=='good'&&k!=='bad') continue;
    const b=focusBox(iso); if(!b) continue;
    const R=Math.max(vb[2]*0.03, 1.0), fs=R*1.2;
    marks+='<g class="gm-mk '+(k==='good'?'gm-mk-ok':'gm-mk-bad')+'" pointer-events="none"><circle cx="'+b.cx.toFixed(1)+'" cy="'+b.cy.toFixed(1)+'" r="'+R.toFixed(2)+'"/><text x="'+b.cx.toFixed(1)+'" y="'+(b.cy+fs*0.04).toFixed(1)+'" font-size="'+fs.toFixed(2)+'" text-anchor="middle" dominant-baseline="central">'+(k==='good'?'✓':'✕')+'</text></g>';
  }
  const ctl='<div class="gm-ctl" role="group" aria-label="تكبير وتصغير الخريطة">'+
    '<button type="button" class="gm-zb" data-act="mzoom" data-v="in" title="تكبير الخريطة" aria-label="تكبير الخريطة">+</button>'+
    '<button type="button" class="gm-zb" data-act="mzoom" data-v="out" title="تصغير الخريطة" aria-label="تصغير الخريطة"'+(canOut?'':' disabled')+'>−</button>'+
    '<button type="button" class="gm-zb gm-zr" data-act="mzoom" data-v="reset" title="إعادة ضبط الخريطة" aria-label="إعادة ضبط الخريطة" disabled>⟲</button>'+
    '</div>';
  return ctl+'<svg class="gm-svg'+(focus?' gm-zoomed':'')+(opt.judged?' gm-judged':'')+'" viewBox="'+homeS+'" data-home="'+homeS+'" data-full="'+fullS+'" preserveAspectRatio="xMidYMid meet" role="img" aria-label="'+hx(m.t)+'">'+
    '<g class="gm-grat">'+grid+'</g>'+shapes+pin+marks+'</svg>';
}
const flag=iso=>{const c=WC[iso];return c?hx(c.ar||c.n):iso;};
/* ---------- أدوات مشتركة ---------- */
function clr(){ if(G.timer){clearInterval(G.timer);G.timer=null;} }
function put(html){ G.el.innerHTML='<div class="ht geo">'+html+'</div>'; }
const dotsOf=lvfn=>id=>'<span class="ht-dots" title="مستوى الحفظ">'+[1,2,3].map(n=>'<i class="'+(lvfn(id)>=n?'on':'')+'"></i>').join('')+'</span>';
const dotsT=dotsOf(lvT), dotsD=dotsOf(lvD), dotsM=dotsOf(lvM);
const uTag=u=>'<span class="ht-u">'+UNIT[u].ic+' '+UNIT[u].n+'</span>';
const ttop=(t,ex)=>'<div class="ht-top"><button type="button" class="ht-back" data-act="thome">↩ المصطلحات</button><b>'+t+'</b><span>'+(ex||'')+'</span></div>';
const dtop=(t,ex)=>'<div class="ht-top"><button type="button" class="ht-back" data-act="dhome">↩ التواريخ</button><b>'+t+'</b><span>'+(ex||'')+'</span></div>';
const mtop=(t,ex)=>'<div class="ht-top"><button type="button" class="ht-back" data-act="mhome">↩ الخرائط</button><b>'+t+'</b><span>'+(ex||'')+'</span></div>';
const chipBtn=(act,v,l,on)=>'<button type="button" class="ht-chip'+(on?' on':'')+'" data-act="'+act+'" data-v="'+v+'" aria-pressed="'+on+'">'+l+'</button>';
/* خيارات قوية: مصطلحات من نفس المجموعة أولًا، ثم من نفس الوحدة */
function nearT(x){
  const sim=new Set(); (window.GEO_T_SIM||[]).forEach(g=>{ if(g.includes(x.n)) g.forEach(n=>sim.add(n)); });
  const no=new Set(); (window.GEO_T_CLASH||[]).forEach(p=>{ if(p.includes(x.n)) p.forEach(n=>no.add(n)); });
  const P=shuf(TE.filter(y=>y.id!==x.id&&!no.has(y.n)));
  return [...P.filter(y=>sim.has(y.n)),...P.filter(y=>!sim.has(y.n)&&y.u===x.u),...P.filter(y=>!sim.has(y.n)&&y.u!==x.u)];
}
const optsT=x=>shuf([x,...nearT(x).slice(0,3)]);
/* خيارات قوية للتواريخ: ثلاثة من أقرب خمسة أحداث زمنيًا */
function nearD(e){ return E.filter(y=>y.id!==e.id).sort((a,b)=>Math.abs(a.y-e.y)-Math.abs(b.y-e.y)); }
const optsD=e=>shuf([e,...shuf(nearD(e).slice(0,5)).slice(0,3)]);
function geoStat(){
  const gd=GD(),gt=GT(),gm=GM();
  const knownT=TE.filter(x=>(gt.lv[x.id]||0)>=2).length, knownD=E.filter(e=>(gd.lv[e.id]||0)>=2).length;
  let isoAll=[]; GMAPS.forEach(m=>m.members.forEach(x=>{if(isoAll.indexOf(x.iso)<0)isoAll.push(x.iso);}));
  const knownM=isoAll.filter(i=>(gm.lv[i]||0)>=2).length;
  const total=TE.length+E.length+isoAll.length, known=knownT+knownD+knownM;
  return {t:TE.length,d:E.length,m:isoAll.length,maps:GMAPS.length,knownT,knownD,knownM,known,pct:Math.round(known/Math.max(1,total)*100)};
}
/* ---------- القائمة الرئيسية للجغرافيا ---------- */
function vChoose(){
  G.s='choose'; clr();
  const st=geoStat();
  const pctOf=(k,t)=>Math.round(k/Math.max(1,t)*100);
  const card=(k,ic,t,d,cnt,pct)=>
    '<button type="button" class="ht-pick" data-act="gopen" data-v="'+k+'"><span class="ic">'+ic+'</span><span class="tx"><b>'+t+'</b><small>'+d+'</small><small class="gp-meta">'+cnt+' · متقن '+pct+'%</small><span class="gp-bar"><i style="width:'+pct+'%"></i></span></span></button>';
  put('<div class="ht-top"><button type="button" class="ht-back" data-act="back">↩ اختيار المادة</button><b>🗺️ الجغرافيا</b><span></span></div>'+
    '<div class="ht-choose-h"><h2>الجغرافيا — بكالوريا</h2><p>مصطلحات الوحدات الثلاث، تواريخ البكالوريا، وخرائط الكتاب التفاعلية. محفوظ: '+st.known+' من '+(st.t+st.d+st.m)+' معلومة.</p></div>'+
    '<div class="ht-choose">'+
    card('dates','📅','التواريخ','الأحداث والتواريخ المفتاحية للوحدات الثلاث',st.d+' تاريخًا',pctOf(st.knownD,st.d))+
    card('terms','📖','المصطلحات','تعريفات مصطلحات الوحدات الثلاث',st.t+' مصطلحًا',pctOf(st.knownT,st.t))+
    card('maps','🗺️','الخرائط','موضوعات خرائط الكتاب: اختر الدولة الصحيحة على الخريطة',st.maps+' خرائط · '+st.m+' دولة',pctOf(st.knownM,st.m))+
    '</div>');
}
window.__GEO={terms:TE,dates:E,maps:GMAPS,stat:geoStat,lvT:lvT,lvD:lvD,lvM:lvM,store:{GD:GD,GT:GT,GM:GM}};
window.openGeo=function(){ G.s='choose'; clr(); ST.view='geo'; render(); window.scrollTo({top:0}); };
window.openGeoAt=function(k){ openGeo(); try{ ({dates:vDHome,terms:vTHome,maps:vMHome})[k](); }catch(e){} };
window.renderGeo=function(stage){ G.el=stage; stage.onclick=onClick; stage.onkeydown=onKey; stage.oninput=onInput; stage.onpointerdown=onMapDown; stage.onpointermove=onMapMove; stage.onpointerup=onMapUp; stage.onpointercancel=onMapUp; draw(); };
try{ if(ST.view==='welcome' || (!curLang() && ST.view!=='study' && ST.view!=='hist' && ST.view!=='geo' && ST.view!=='sharia')) render(); }catch(err){}
function draw(){
  const s=G.s;
  if(s==='choose') return vChoose();
  if(s[0]==='t') return drawTerms();
  if(s[0]==='d') return drawDates();
  if(s[0]==='m') return drawMaps();
  return vChoose();
}
function drawMaps(){
  const s=G.s;
  if(s==='mlearn') return vMLearn();
  if(s==='mquiz') return vMQuiz();
  if(s==='mchoose'&&G.mm) return mChoose(G.mm.m.id);
  return vMHome();
}
function onInput(e){
  const id=e.target.id;
  if(id==='gqT'||id==='gqD'||id==='gqM'){ const q=norm(e.target.value.trim()); const sel=id==='gqT'?'.ht-prow':'#gqL .ht-row'; G.el.querySelectorAll(sel).forEach(r=>{ r.hidden=!!q&&!(r.dataset.q||'').includes(q); }); }
}
const norm=s=>String(s).normalize('NFD').replace(/[\u064B-\u065F\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').toLowerCase();
function onKey(e){ if(e.key==='Enter'||e.key===' '){ const b=e.target.closest&&e.target.closest('[data-act]'); if(b&&b.tagName!=='BUTTON'){ e.preventDefault(); b.click(); } } }
/* ---------- المصطلحات ---------- */
function tpool(){ const h=GT(),f=h.f; return TE.filter(x=>(f.u==='all'||x.u===f.u)&&(!f.wrong||h.wrong.includes(x.id))); }
const TGAMES=[
  {id:'tcards',ic:'🃏',t:'بطاقات',d:'المصطلح ↔ تعريفه',min:1},
  {id:'tquiz',ic:'❓',t:'ما المصطلح؟',d:'يظهر التعريف، اختر المصطلح',min:4},
  {id:'tmean',ic:'💡',t:'ما معناه؟',d:'يظهر المصطلح، اختر تعريفه',min:4},
  {id:'ttf',ic:'⚖️',t:'صح أم خطأ',d:'هل هذا تعريف هذا المصطلح؟',min:4},
  {id:'tmatch',ic:'🔗',t:'مطابقة',d:'اربط كل مصطلح بتعريفه',min:3},
  {id:'tspeed',ic:'⚡',t:'تحدي 60 ثانية',d:'كم تعريفًا تصحّح في دقيقة؟',min:4},
  {id:'tlet',ic:'🔤',t:'رتّب الحروف',d:'ركّب المصطلح من حروف مبعثرة',min:3},
  {id:'tlist',ic:'📚',t:'القائمة',d:'ابحث واقرأ كل التعريفات',min:1}
];
function drawTerms(){
  const s=G.s;
  if(s==='thome') return vTHome();
  if(s==='tcards') return vTCards();
  if(s==='tquiz'||s==='tmean') return vTQuiz();
  if(s==='ttf') return vTTF();
  if(s==='tmatch') return vTMatch();
  if(s==='tspeed') return vTSpeed();
  if(s==='tlet') return vTLet();
  if(s==='tlist') return vTList();
  return vTHome();
}
function vTHome(){
  G.s='thome'; clr();
  const h=GT(),f=h.f,P=tpool(),known=TE.filter(x=>lvT(x.id)>=2).length,pct=Math.round(known/TE.length*100);
  put('<div class="ht-top"><button type="button" class="ht-back" data-act="choose">↩ الجغرافيا</button><b>📖 المصطلحات</b><span></span></div>'+
    '<section class="ht-hero"><div class="ht-ring" style="--p:'+pct+'"><span>'+pct+'%</span></div><div><h2>مصطلحات الجغرافيا</h2><p>'+TE.length+' مصطلحًا من الوحدات الثلاث. تعرف <b>'+known+'</b> منها.</p></div></section>'+
    '<div class="ht-filters" role="group" aria-label="تصفية">'+
    chipBtn('tfu','all','الكل ('+TE.length+')',f.u==='all')+['u1','u2','u3'].map(u=>chipBtn('tfu',u,UNIT[u].ic+' '+UNIT[u].n+' ('+TE.filter(x=>x.u===u).length+')',f.u===u)).join('')+
    chipBtn('tfw','1','🎯 أخطائي ('+h.wrong.length+')',!!f.wrong)+'</div>'+
    '<p class="ht-note">التصفية تنطبق على كل الأوضاع. الحالية: <b>'+P.length+'</b> مصطلحًا.</p>'+
    '<div class="ht-games">'+TGAMES.map(g=>'<button type="button" class="ht-game" data-act="tgo" data-v="'+g.id+'"'+(P.length<g.min?' disabled':'')+'><span class="ic">'+g.ic+'</span><b>'+g.t+'</b><small>'+(P.length<g.min?'اختر تصفية أوسع':g.d)+'</small></button>').join('')+'</div>');
}
function tGo(v){
  if(v==='thome') return vTHome();
  const h=GT(),P=tpool();
  if(v==='tcards'){ G.tc={deck:shuf(P),i:0,flip:false,rev:false}; G.s='tcards'; return vTCards(); }
  if(v==='tquiz'||v==='tmean'){ if(P.length<4)return; G.tq={mode:v==='tmean'?'mean':'who',items:P.map(x=>({e:x,o:optsT(x)})),i:0,score:0,miss:[],lock:false}; G.s=v; return vTQuiz(); }
  if(v==='ttf'){ if(P.length<4)return; G.tf={i:0,items:P.map(x=>{const fake=Math.random()<.5; const other=nearT(x)[0]; return {x,ok:!fake,shown:fake&&other?other.d:x.d};}),score:0,miss:[],lock:false}; G.s='ttf'; return vTTF(); }
  if(v==='tmatch'){ if(P.length<3)return; const pick=shuf(P).slice(0,Math.min(5,P.length)); G.s='tmatch'; G.tm={pick,L:shuf(pick),R:shuf(pick),done:new Set(),sel:null,wrong:0,over:false,t0:Date.now()}; return vTMatch(); }
  if(v==='tspeed'){ if(P.length<4)return; clr(); G.s='tspeed'; G.ts={P,score:0,miss:[],left:60,cur:null,lock:false,over:false}; nextSpeedT();
    G.timer=setInterval(()=>{ const g=G.ts; if(!g||g.over){clr();return;} g.left--; if(g.left<=0){ g.left=0; g.over=true; clr(); if(ST.view==='geo'&&G.s==='tspeed') vTSpeed(); return; } if(ST.view==='geo'&&G.s==='tspeed'&&G.el){ const t=G.el.querySelector('.gp-timer'); if(t)t.textContent=g.left+' ث'; const bar=G.el.querySelector('.ht-prog i'); if(bar)bar.style.width=(g.left/60*100)+'%'; } },1000);
    return vTSpeed(); }
  if(v==='tlet'){ if(P.length<3)return; G.s='tlet'; G.tl={items:shuf(P).slice(0,10).map(x=>({x})),i:0,ans:[],hint:false,lock:false,miss:[],score:0}; return vTLet(); }
  if(v==='tlist'){ G.s='tlist'; return vTList(); }
}
function vTCards(){
  const c=G.tc; if(!c||!c.deck.length){ G.s='thome'; return vTHome(); }
  const x=c.deck[c.i], front=c.rev?hx(x.d):hx(x.n), back=c.rev?hx(x.n):hx(x.d);
  put(ttop('🃏 بطاقات','<button type="button" class="ht-mini" data-act="tchome">↩ الأوضاع</button>')+
    '<div class="ht-note">بطاقة '+(c.i+1)+' / '+c.deck.length+' · '+UNIT[x.u].ic+' '+UNIT[x.u].n+'</div>'+
    '<div class="ht-tools"><button type="button" class="ht-mini" data-act="tcrev">'+ (c.rev?'↔ المصطلح أولًا':'↔ التعريف أولًا') +'</button><button type="button" class="ht-mini" data-act="tcshuf">🔀 اخلط</button></div>'+
    '<div class="ht-fc'+(c.flip?' flip':'')+'" data-act="tcflip" tabindex="0" role="button" aria-label="اقلب البطاقة"><div class="meta">'+uTag(x.u)+dotsT(x)+'</div><div class="body'+(c.rev?' rev':'')+'">'+(c.flip?back:front)+'</div><div class="hint">'+(c.flip?'':'اضغط لعرض الإجابة')+'</div></div>'+
    '<div class="ht-two"><button type="button" class="ht-btn no" data-act="tcno">لم أحفظه</button><button type="button" class="ht-btn yes" data-act="tcyes">عرفته</button></div>'+
    '<div class="ht-tools"><button type="button" class="ht-mini" data-act="tcprev">السابقة</button><button type="button" class="ht-mini" data-act="tcnext">التالية</button></div>');
}
function tcNext(){ const c=G.tc; c.i=(c.i+1)%c.deck.length; c.flip=false; vTCards(); }
function vTQuiz(){
  const q=G.tq; if(!q){ G.s='thome'; return vTHome(); }
  if(q.i>=q.items.length) return tQuizEnd();
  const it=q.items[q.i],e=it.e,mean=q.mode==='mean';
  put(ttop(mean?'💡 ما معناه؟':'❓ ما المصطلح؟','<button type="button" class="ht-mini" data-act="tchome">↩ الأوضاع</button>')+
    '<div class="ht-note">السؤال '+(q.i+1)+' / '+q.items.length+' · النقاط '+q.score+'</div><div class="ht-prog"><i style="width:'+(q.i/q.items.length*100)+'%"></i></div>'+
    '<div class="ht-q"><small>'+(mean?'اختر التعريف الصحيح للمصطلح':'اختر المصطلح المناسب للتعريف')+'</small><div class="'+(mean?'ht-date':'ht-ev')+'">'+(mean?hx(e.n):hx(e.d))+'</div></div>'+
    '<div class="ht-opts">'+it.o.map(o=>'<button type="button" class="ht-opt" data-act="tqa" data-v="'+o.id+'">'+(mean?hx(o.d):hx(o.n))+'</button>').join('')+'</div>');
}
function tQuizEnd(){
  const q=G.tq,n=q.items.length;
  if(q.score===n) try{confetti();}catch(e){}
  put(ttop('النتيجة')+'<div class="ht-res"><div class="big">'+q.score+'<small>/'+n+'</small></div><p>'+(q.score===n?'جولة كاملة بلا خطأ 👏':q.score>=n*.7?'نتيجة قوية':'راجع الأخطاء وأعد المحاولة')+'</p>'+
    (q.miss.length?'<ul>'+q.miss.map(x=>'<li><span>'+hx(x.n)+'</span><b>'+hx(x.d)+'</b></li>').join('')+'</ul>':'')+
    '<div class="ht-two"><button type="button" class="ht-btn yes" data-act="tagain">جولة جديدة</button><button type="button" class="ht-btn" data-act="thome">المصطلحات</button></div></div>');
}
function tQuizAnswer(b){
  const q=G.tq; if(!q||q.lock)return; q.lock=true;
  const it=q.items[q.i],e=it.e,ok=b.dataset.v===e.id;
  G.el.querySelectorAll('.ht-opt').forEach(x=>{x.disabled=true;if(x.dataset.v===e.id)x.classList.add('good');});
  if(!ok) b.classList.add('bad');
  markT(e,ok); if(ok)q.score++; else q.miss.push(e);
  setTimeout(()=>{ if(ST.view!=='geo'||G.tq!==q)return; q.i++; q.lock=false; vTQuiz(); }, ok?650:1600);
}
function vTTF(){
  const g=G.tf; if(!g){ G.s='thome'; return vTHome(); }
  if(g.i>=g.items.length){
    if(g.score===g.items.length) try{confetti();}catch(e){}
    return put(ttop('النتيجة')+'<div class="ht-res"><div class="big">'+g.score+'<small>/'+g.items.length+'</small></div><p>'+(g.score===g.items.length?'كلها صحيحة 👏':g.score>=g.items.length*.7?'نتيجة قوية':'راجع الأخطاء وأعد المحاولة')+'</p>'+
      (g.miss.length?'<ul>'+g.miss.map(x=>'<li><b>'+hx(x.n)+'</b><span>'+hx(x.d)+'</span></li>').join('')+'</ul>':'')+
      '<div class="ht-two"><button type="button" class="ht-btn yes" data-act="ttfagain">جولة جديدة</button><button type="button" class="ht-btn" data-act="thome">المصطلحات</button></div></div>');
  }
  const it=g.items[g.i];
  put(ttop('⚖️ صح أم خطأ','<button type="button" class="ht-mini" data-act="tchome">↩ الأوضاع</button>')+
    '<div class="ht-note">السؤال '+(g.i+1)+' / '+g.items.length+' · النقاط '+g.score+'</div><div class="ht-prog"><i style="width:'+(g.i/g.items.length*100)+'%"></i></div>'+
    '<div class="ht-q"><small>هل هذا تعريف «'+hx(it.x.n)+'»؟</small><div class="ht-ev">'+hx(it.shown)+'</div></div>'+
    '<div class="ht-two"><button type="button" class="ht-btn no" data-act="ttfa" data-v="0">✖ خطأ</button><button type="button" class="ht-btn yes" data-act="ttfa" data-v="1">✔ صح</button></div>');
}
function tTFAnswer(b){
  const g=G.tf; if(!g||g.lock)return; g.lock=true;
  const it=g.items[g.i], ok=(b.dataset.v==='1')===it.ok;
  if(ok)g.score++; else g.miss.push(it.x);
  markT(it.x,ok);
  b.classList.add(ok?'good':'bad');
  setTimeout(()=>{ if(ST.view!=='geo'||G.tf!==g)return; g.i++; g.lock=false; vTTF(); }, ok?650:1600);
}
function vTMatch(){
  const m=G.tm; if(!m){ G.s='thome'; return vTHome(); }
  if(m.over){ try{confetti();}catch(e){} }
  const left=m.L.map(x=>'<button type="button" class="ht-tile dt'+(m.done.has(x.id)?' done':'')+(m.sel&&m.sel.s==='L'&&m.sel.id===x.id?' sel':'')+'" data-act="tmt" data-s="L" data-v="'+x.id+'">'+hx(x.n)+'</button>').join('');
  const right=m.R.map(x=>'<button type="button" class="ht-tile ev sm'+(m.done.has(x.id)?' done':'')+(m.sel&&m.sel.s==='R'&&m.sel.id===x.id?' sel':'')+'" data-act="tmt" data-s="R" data-v="'+x.id+'">'+hx(x.d)+'</button>').join('');
  put(ttop('🔗 مطابقة','<button type="button" class="ht-mini" data-act="tmcrow">↩ الأوضاع</button>')+
    '<div class="ht-note">اضغط المصطلح ثم تعريفه. أخطاء: '+m.wrong+'</div>'+
    (m.over?'<div class="ht-res"><p>أكملت المطابقة في '+m.time.toFixed(1)+' ثانية'+(m.wrong?' · أخطاء: '+m.wrong:' بلا خطأ 👏')+'</p><button type="button" class="ht-btn yes" data-act="tmcnew">جولة جديدة</button></div>':
    '<div class="ht-tools"><button type="button" class="ht-mini" data-act="tmcnew">🔀 خلط جديد</button></div><div class="ht-mg" style="direction:rtl"><div class="ht-col">'+left+'</div><div class="ht-col">'+right+'</div></div>'));
}
function tMatchTap(b){
  const m=G.tm; if(!m||m.over)return; const s=b.dataset.s,id=b.dataset.v; if(m.done.has(id))return;
  if(!m.sel||m.sel.s===s){ m.sel={s,id}; return vTMatch(); }
  const a=m.sel; m.sel=null;
  if(a.id===id){ m.done.add(id); markT(TBY[id],true); if(m.done.size===m.pick.length){ m.over=true; m.time=(Date.now()-m.t0)/1000; } return vTMatch(); }
  m.wrong++; markT(TBY[a.s==='L'?a.id:id],false);
  b.classList.add('shake');
  setTimeout(()=>{ if(G.tm===m) vTMatch(); },360);
}
function nextSpeedT(){
  const g=G.ts; const x=shuf(g.P)[0]; const opts=optsT(x).map(o=>({id:o.id,txt:o.n}));
  g.cur={x,opts}; g.lock=false;
}
function vTSpeed(){
  const g=G.ts; if(!g){ G.s='thome'; return vTHome(); }
  if(g.over){
    try{confetti();}catch(e){}
    return put(ttop('⚡ تحدي 60 ثانية')+'<div class="ht-res"><div class="big">'+g.score+'</div><p>'+(g.best?'أفضل نتيجة: '+g.best+' · ':'')+'أخطاء: '+g.miss.length+'</p>'+
      (g.miss.length?'<ul>'+g.miss.map(x=>'<li><b>'+hx(x.n)+'</b><span>'+hx(x.d)+'</span></li>').join('')+'</ul>':'')+
      '<div class="ht-two"><button type="button" class="ht-btn yes" data-act="tsagain">جولة جديدة</button><button type="button" class="ht-btn" data-act="thome">المصطلحات</button></div></div>');
  }
  const it=g.cur;
  put(ttop('⚡ تحدي 60 ثانية','<b class="gp-timer">'+g.left+' ث</b>')+
    '<div class="ht-prog"><i style="width:'+(g.left/60*100)+'%"></i></div>'+
    '<div class="ht-q"><small>ما المصطلح المناسب لهذا التعريف؟</small><div class="ht-ev">'+hx(it.x.d)+'</div></div>'+
    '<div class="ht-opts">'+it.opts.map(o=>'<button type="button" class="ht-opt" data-act="tsa" data-v="'+o.id+'">'+hx(o.txt)+'</button>').join('')+'</div>');
}
function tSpeedAns(b){
  const g=G.ts; if(!g||g.lock||g.over)return; g.lock=true;
  const ok=b.dataset.v===g.cur.x.id; markT(g.cur.x,ok);
  if(ok){ g.score++; b.classList.add('good'); } else { g.miss.push(g.cur.x); b.classList.add('bad'); g.el.querySelectorAll('.ht-opt').forEach(x=>{ if(x.dataset.v===g.cur.x.id)x.classList.add('good'); }); }
  setTimeout(()=>{ if(ST.view!=='geo'||G.ts!==g||g.over)return; nextSpeedT(); vTSpeed(); }, ok?320:800);
}
function vTLet(){
  const g=G.tl; if(!g){ G.s='thome'; return vTHome(); }
  if(g.i>=g.items.length){
    if(g.score===g.items.length) try{confetti();}catch(e){}
    return put(ttop('🔤 رتّب الحروف')+'<div class="ht-res"><div class="big">'+g.score+'<small>/'+g.items.length+'</small></div><p>'+(g.score===g.items.length?'ممتاز 👏':'راجع المصطلحات وأعد المحاولة')+'</p>'+
      (g.miss.length?'<ul>'+g.miss.map(x=>'<li><b>'+hx(x.n)+'</b><span>'+hx(x.d)+'</span></li>').join('')+'</ul>':'')+
      '<div class="ht-two"><button type="button" class="ht-btn yes" data-act="tlagain">جولة جديدة</button><button type="button" class="ht-btn" data-act="thome">المصطلحات</button></div></div>');
  }
  const it=g.items[g.i], x=it.x, letters=it.letters||(it.letters=shuf(Array.from(x.n)));
  if(!it.order) it.order=shuf(letters.map((_,k)=>k));
  const used=it.order.map((li,pos)=>{ const ch=letters[li]; const idx=g.ans.indexOf(pos); return '<button type="button" class="ht-tile dt'+(idx>-1?' used':'')+'" data-act="tlk" data-v="'+pos+'"'+(idx>-1?' disabled':'')+'>'+hx(ch)+'</button>'; }).join('');
  const ans=g.ans.map((pos,k)=>'<button type="button" class="ht-slot'+(g.ans.length===k+1?' last':'')+'" data-act="tlback" data-v="'+k+'">'+hx(letters[it.order[pos]])+'</button>').join('');
  put(ttop('🔤 رتّب الحروف','<button type="button" class="ht-mini" data-act="tchome">↩ الأوضاع</button>')+
    '<div class="ht-note">المصطلح '+(g.i+1)+' / '+g.items.length+' · '+hx(x.d)+'</div>'+
    '<div class="ht-slots">'+ans+'<span class="ht-slot empty">'+(g.ans.length<it.order.length?'':'')+'</span></div>'+
    '<div class="ht-letters">'+used+'</div>'+
    '<div class="ht-tools"><button type="button" class="ht-mini" data-act="tlclr">🧹 مسح</button><button type="button" class="ht-mini" data-act="tlhint">💡 تلميح</button><button type="button" class="ht-mini" data-act="tlskip">⏭ تخطّي</button></div>'+
    (g.hint?'<p class="ht-note">أول حرفين: <b>'+hx(x.n.slice(0,2))+'</b> · عدد الحروف: <b>'+Array.from(x.n.replace(/ /g,'')).length+'</b></p>':''));
}
function tLetKey(b){
  const g=G.tl; if(!g||g.lock)return; const it=g.items[g.i],pos=+b.dataset.v; if(g.ans.indexOf(pos)>-1)return;
  g.ans.push(pos);
  const target=Array.from(it.x.n);
  const got=g.ans.map(p=>it.letters[it.order[p]]).join('');
  const want=target.filter(ch=>ch!==' ').join('');
  const cur=got.replace(/ /g,'');
  if(cur.length===want.length){
    if(cur===want){ g.lock=true; markT(it.x,true); g.score++; b.classList.add('good'); setTimeout(()=>{ if(ST.view!=='geo'||G.tl!==g)return; g.i++; g.ans=[]; g.hint=false; g.lock=false; vTLet(); },650); return; }
    g.lock=true; markT(it.x,false); g.miss.push(it.x);
    G.el.querySelectorAll('.ht-slot').forEach(s=>s.classList.add('bad'));
    setTimeout(()=>{ if(ST.view!=='geo'||G.tl!==g)return; g.ans=[]; g.lock=false; vTLet(); },1100); return;
  }
  vTLet();
}
function tLetHint(){ const g=G.tl; if(!g||g.lock)return; g.hint=true; vTLet(); }
function vTList(){
  const P=tpool(); let last='';
  const rows=P.map(x=>{
    const g=x.u!==last?'<div class="ht-year" style="direction:rtl;text-align:start">'+UNIT[x.u].ic+' '+UNIT[x.u].n+' · '+UNIT[x.u].s+'</div>':''; last=x.u;
    return g+'<div class="ht-prow" data-act="plrow" data-q="'+hx(norm(x.n+' '+x.d))+'"><div class="top"><b>'+hx(x.n)+'</b>'+dotsT(x)+'</div><div class="s" style="color:var(--ink)">'+hx(x.d)+'</div></div>';
  }).join('');
  put(ttop('📚 القائمة',P.length+' مصطلحًا')+'<input class="ht-search" id="gqT" type="search" placeholder="ابحث عن مصطلح أو تعريف" aria-label="بحث"><div class="ht-line">'+(rows||'<div class="empty">لا توجد مصطلحات ضمن التصفية</div>')+'</div>');
}
/* ---------- التواريخ ---------- */
function dhome_(){}
function dpool(){ const h=GD(),f=h.f; return E.filter(e=>(f.u==='all'||e.u===f.u)&&(!f.bac||e.bac)&&(!f.wrong||h.wrong.includes(e.id))); }
const DGAMES=[
  {id:'dcards',ic:'🃏',t:'بطاقات',d:'الحدث ↔ تاريخه',min:1},
  {id:'dquiz',ic:'❓',t:'متى حدث هذا؟',d:'يظهر الحدث، اختر التاريخ',min:4},
  {id:'dwhat',ic:'📆',t:'ماذا حدث؟',d:'يظهر التاريخ، اختر الحدث',min:4},
  {id:'dyear',ic:'⌨️',t:'اكتب السنة',d:'تتذكّر السنة وتكتبها',min:1},
  {id:'dorder',ic:'⏳',t:'رتّب زمنيًا',d:'رتّب 4 أحداث من الأقدم للأحدث',min:4},
  {id:'dspeed',ic:'⚡',t:'أسبق أم أحدث؟',d:'تحدي 60 ثانية',min:2},
  {id:'dmatch',ic:'🔗',t:'مطابقة',d:'اربط كل حدث بتاريخه',min:3},
  {id:'dline',ic:'📅',t:'الخط الزمني',d:'تصفّح كل التواريخ مرتبة',min:1}
];
function drawDates(){
  const s=G.s;
  if(s==='dhome') return vDHome();
  if(s==='dcards') return vDCards();
  if(s==='dquiz'||s==='dwhat') return vDQuiz();
  if(s==='dyear') return vDYear();
  if(s==='dorder') return vDOrder();
  if(s==='dspeed') return vDSpeed();
  if(s==='dmatch') return vDMatch();
  if(s==='dline') return vDLine();
  return vDHome();
}
function vDHome(){
  G.s='dhome'; clr();
  const h=GD(),f=h.f,P=dpool(),known=E.filter(e=>lvD(e.id)>=2).length,pct=Math.round(known/E.length*100);
  put('<div class="ht-top"><button type="button" class="ht-back" data-act="choose">↩ الجغرافيا</button><b>📅 التواريخ</b><span></span></div>'+
    '<section class="ht-hero"><div class="ht-ring" style="--p:'+pct+'"><span>'+pct+'%</span></div><div><h2>تواريخ الجغرافيا</h2><p>'+E.length+' تاريخًا مفتاحيًا من الوحدات الثلاث. تعرف <b>'+known+'</b> منها. ★ = وردت في البكالوريا.</p></div></section>'+
    '<div class="ht-filters" role="group" aria-label="تصفية">'+
    chipBtn('dfu','all','الكل ('+E.length+')',f.u==='all')+['u1','u2','u3'].map(u=>chipBtn('dfu',u,UNIT[u].ic+' '+UNIT[u].n+' ('+E.filter(e=>e.u===u).length+')',f.u===u)).join('')+
    chipBtn('dfb','1','★ البكالوريا ('+E.filter(e=>e.bac).length+')',!!f.bac)+chipBtn('dfw','1','🎯 أخطائي ('+h.wrong.length+')',!!f.wrong)+'</div>'+
    '<p class="ht-note">التصفية تنطبق على كل الأوضاع. الحالية: <b>'+P.length+'</b> تاريخًا.</p>'+
    '<div class="ht-games">'+DGAMES.map(g=>'<button type="button" class="ht-game" data-act="dgo" data-v="'+g.id+'"'+(P.length<g.min?' disabled':'')+'><span class="ic">'+g.ic+'</span><b>'+g.t+'</b><small>'+(P.length<g.min?'اختر تصفية أوسع':g.d)+'</small></button>').join('')+'</div>');
}
function dGo(v){
  if(v==='dhome') return vDHome();
  const h=GD(),P=dpool();
  if(v==='dcards'){ G.dc={deck:shuf(P),i:0,flip:false,rev:false}; G.s='dcards'; return vDCards(); }
  if(v==='dquiz'||v==='dwhat'){ if(P.length<4)return; G.dq={mode:v==='dwhat'?'what':'when',items:P.map(e=>({e,o:optsD(e)})),i:0,score:0,miss:[],lock:false}; G.s=v; return vDQuiz(); }
  if(v==='dyear'){ G.dy={items:shuf(P).slice(0,12),i:0,score:0,miss:[],lock:false}; G.s='dyear'; return vDYear(); }
  if(v==='dorder'){ if(P.length<4)return; G.s='dorder'; G.do_={i:0,rounds:Math.min(6,Math.max(1,Math.floor(P.length/4))),score:0,miss:[]}; nextOrder(); return vDOrder(); }
  if(v==='dspeed'){ if(P.length<2)return; clr(); G.ds={P,score:0,miss:[],left:60,pair:null,lock:false,over:false,best:GD().best.speed||0}; nextDSpeed(); G.s='dspeed';
    G.timer=setInterval(()=>{ const g=G.ds; if(!g||g.over){clr();return;} g.left--; if(g.left<=0){ g.left=0; g.over=true; clr(); if(ST.view==='geo'&&G.s==='dspeed') vDSpeed(); return; } if(ST.view==='geo'&&G.s==='dspeed'&&G.el){ const t=G.el.querySelector('.gp-timer'); if(t)t.textContent=g.left+' ث'; const bar=G.el.querySelector('.ht-prog i'); if(bar)bar.style.width=(g.left/60*100)+'%'; } },1000);
    return vDSpeed(); }
  if(v==='dmatch'){ if(P.length<3)return; const pick=shuf(P).slice(0,Math.min(5,P.length)); G.s='dmatch'; G.dm={pick,L:shuf(pick),R:shuf(pick),done:new Set(),sel:null,wrong:0,over:false,t0:Date.now()}; return vDMatch(); }
  if(v==='dline'){ G.s='dline'; return vDLine(); }
}
function vDCards(){
  const c=G.dc; if(!c||!c.deck.length){ G.s='dhome'; return vDHome(); }
  const e=c.deck[c.i], front=c.rev?e.lab:hx(e.t), back=c.rev?hx(e.t):e.lab;
  put('<div class="ht-top"><button type="button" class="ht-back" data-act="dhome">↩ التواريخ</button><b>🃏 بطاقات</b><span><button type="button" class="ht-mini" data-act="dchome">↩ الأوضاع</button></span></div>'+
    '<div class="ht-note">بطاقة '+(c.i+1)+' / '+c.deck.length+' · '+UNIT[e.u].ic+' '+UNIT[e.u].n+(e.bac?' · ★':'')+'</div>'+
    '<div class="ht-tools"><button type="button" class="ht-mini" data-act="dcrev">'+(c.rev?'↔ الحدث أولًا':'↔ التاريخ أولًا')+'</button><button type="button" class="ht-mini" data-act="dcshuf">🔀 اخلط</button></div>'+
    '<div class="ht-fc'+(c.flip?' flip':'')+'" data-act="dcflip" tabindex="0" role="button" aria-label="اقلب البطاقة"><div class="meta">'+uTag(e.u)+dotsD(e)+'</div><div class="body">'+(c.flip?back:front)+'</div><div class="hint">'+(c.flip?'':'اضغط لعرض الإجابة')+'</div></div>'+
    '<div class="ht-two"><button type="button" class="ht-btn no" data-act="dcno">لم أحفظه</button><button type="button" class="ht-btn yes" data-act="dcyes">عرفته</button></div>'+
    '<div class="ht-tools"><button type="button" class="ht-mini" data-act="dcprev">السابقة</button><button type="button" class="ht-mini" data-act="dcnext">التالية</button></div>');
}
function dcNext(){ const c=G.dc; c.i=(c.i+1)%c.deck.length; c.flip=false; vDCards(); }
function vDQuiz(){
  const q=G.dq; if(!q){ G.s='dhome'; return vDHome(); }
  if(q.i>=q.items.length) return dQuizEnd();
  const it=q.items[q.i],e=it.e,what=q.mode==='what';
  put('<div class="ht-top"><button type="button" class="ht-back" data-act="dhome">↩ التواريخ</button><b>'+(what?'📆 ماذا حدث؟':'❓ متى حدث هذا؟')+'</b><span><button type="button" class="ht-mini" data-act="dchome">↩ الأوضاع</button></span></div>'+
    '<div class="ht-note">السؤال '+(q.i+1)+' / '+q.items.length+' · النقاط '+q.score+'</div><div class="ht-prog"><i style="width:'+(q.i/q.items.length*100)+'%"></i></div>'+
    '<div class="ht-q"><small>'+(what?'اختر الحدث الموافق لهذا التاريخ':'اختر تاريخ هذا الحدث')+'</small><div class="'+(what?'ht-date':'ht-ev')+'">'+(what?e.lab:hx(e.t))+'</div></div>'+
    '<div class="ht-opts">'+it.o.map(o=>'<button type="button" class="ht-opt" data-act="dqa" data-v="'+o.id+'">'+(what?hx(o.t):o.lab)+'</button>').join('')+'</div>');
}
function dQuizEnd(){
  const q=G.dq,n=q.items.length;
  if(q.score===n) try{confetti();}catch(e){}
  put('<div class="ht-top"><button type="button" class="ht-back" data-act="dhome">↩ التواريخ</button><b>النتيجة</b><span></span></div><div class="ht-res"><div class="big">'+q.score+'<small>/'+n+'</small></div><p>'+(q.score===n?'جولة كاملة بلا خطأ 👏':q.score>=n*.7?'نتيجة قوية':'راجع الأخطاء وأعد المحاولة')+'</p>'+
    (q.miss.length?'<ul>'+q.miss.map(x=>'<li><span>'+hx(x.t)+'</span><b>'+x.lab+'</b></li>').join('')+'</ul>':'')+
    '<div class="ht-two"><button type="button" class="ht-btn yes" data-act="dagain">جولة جديدة</button><button type="button" class="ht-btn" data-act="dhome">التواريخ</button></div></div>');
}
function dQuizAnswer(b){
  const q=G.dq; if(!q||q.lock)return; q.lock=true;
  const it=q.items[q.i],e=it.e,ok=b.dataset.v===e.id;
  G.el.querySelectorAll('.ht-opt').forEach(x=>{x.disabled=true;if(x.dataset.v===e.id)x.classList.add('good');});
  if(!ok) b.classList.add('bad');
  markD(e,ok); if(ok)q.score++; else q.miss.push(e);
  setTimeout(()=>{ if(ST.view!=='geo'||G.dq!==q)return; q.i++; q.lock=false; vDQuiz(); }, ok?650:1600);
}
function vDYear(){
  const g=G.dy; if(!g){ G.s='dhome'; return vDHome(); }
  if(g.i>=g.items.length){
    if(g.score===g.items.length) try{confetti();}catch(e){}
    return put('<div class="ht-top"><button type="button" class="ht-back" data-act="dhome">↩ التواريخ</button><b>اكتب السنة</b><span></span></div><div class="ht-res"><div class="big">'+g.score+'<small>/'+g.items.length+'</small></div><p>'+(g.score===g.items.length?'تواريخ دقيقة 👏':'راجع الأخطاء وأعد المحاولة')+'</p>'+
      (g.miss.length?'<ul>'+g.miss.map(x=>'<li><span>'+hx(x.t)+'</span><b>'+x.lab+'</b></li>').join('')+'</ul>':'')+
      '<div class="ht-two"><button type="button" class="ht-btn yes" data-act="dyagain">جولة جديدة</button><button type="button" class="ht-btn" data-act="dhome">التواريخ</button></div></div>');
  }
  const e=g.items[g.i];
  put('<div class="ht-top"><button type="button" class="ht-back" data-act="dhome">↩ التواريخ</button><b>⌨️ اكتب السنة</b><span><button type="button" class="ht-mini" data-act="dchome">↩ الأوضاع</button></span></div>'+
    '<div class="ht-note">السؤال '+(g.i+1)+' / '+g.items.length+' · النقاط '+g.score+'</div><div class="ht-prog"><i style="width:'+(g.i/g.items.length*100)+'%"></i></div>'+
    '<div class="ht-q"><small>في أي سنة حدث هذا؟</small><div class="ht-ev">'+hx(e.t)+'</div></div>'+
    '<div class="ht-year"><input id="gYear" inputmode="numeric" maxlength="4" placeholder="السنة (4 أرقام)" aria-label="السنة" autocomplete="off"><button type="button" class="ht-btn yes" data-act="dysubmit">تحقّق</button></div>'+
    (g.done?'<div class="ht-res"><p>'+(g.lastOk?'✔ صحيح':'✖ الجواب: <b>'+e.lab+'</b>')+'</p></div>':''));
  const inp=document.getElementById('gYear'); if(inp){ inp.focus(); inp.addEventListener('keydown',ev=>{ if(ev.key==='Enter'){ ev.preventDefault(); dYearSubmit(); } }); }
}
function dYearSubmit(){
  const g=G.dy; if(!g||g.lock||g.done)return;
  const inp=document.getElementById('gYear'); if(!inp)return;
  const v=parseInt(inp.value.replace(/[^\d]/g,''),10); if(isNaN(v)){ inp.classList.add('shake'); return; }
  const e=g.items[g.i],ok=v===e.y; g.lock=true; g.done=true; g.lastOk=ok;
  markD(e,ok); if(ok)g.score++; else g.miss.push(e);
  setTimeout(()=>{ if(ST.view!=='geo'||G.dy!==g)return; g.i++; g.done=false; g.lock=false; vDYear(); }, ok?700:1500);
  vDYear();
}
function nextOrder(){
  const g=G.do_,P=dpool();
  const pick=shuf(P).slice(0,4);
  g.cur=shuf(pick); g.sel=[]; g.checked=false; g.ok=false;
}
function vDOrder(){
  const g=G.do_; if(!g){ G.s='dhome'; return vDHome(); }
  if(g.i>=g.rounds){
    if(g.score===g.rounds) try{confetti();}catch(e){}
    return put('<div class="ht-top"><button type="button" class="ht-back" data-act="dhome">↩ التواريخ</button><b>⏳ رتّب زمنيًا</b><span></span></div><div class="ht-res"><div class="big">'+g.score+'<small>/'+g.rounds+'</small></div><p>'+(g.score===g.rounds?'ترتيب مضبوط 👏':'راجع التواريخ وأعد المحاولة')+'</p>'+
      (g.miss.length?'<ul>'+g.miss.map(x=>'<li><span>'+hx(x.t)+'</span><b>'+x.lab+'</b></li>').join('')+'</ul>':'')+
      '<div class="ht-two"><button type="button" class="ht-btn yes" data-act="doagain">جولة جديدة</button><button type="button" class="ht-btn" data-act="dhome">التواريخ</button></div></div>');
  }
  const rows=g.cur.map(e=>{
    const pos=g.sel.indexOf(e.id);
    const cls=(pos>-1?' sel':'')+(g.checked?(g.ok?' done':(pos===-1?' bad':'')):'');
    return '<button type="button" class="ht-tile ev sm'+cls+'" data-act="oclick" data-v="'+e.id+'"'+(g.checked?' disabled':'')+'><span class="ord">'+(pos>-1?pos+1:'•')+'</span>'+hx(e.t)+'</button>';
  }).join('');
  put('<div class="ht-top"><button type="button" class="ht-back" data-act="dhome">↩ التواريخ</button><b>⏳ رتّب زمنيًا</b><span><button type="button" class="ht-mini" data-act="dchome">↩ الأوضاع</button></span></div>'+
    '<div class="ht-note">الجولة '+(g.i+1)+' / '+g.rounds+' · اضغط الأحداث من الأقدم إلى الأحدث</div>'+
    '<div class="ht-line">'+rows+'</div>'+
    (g.checked?'<div class="ht-res"><p>'+(g.ok?'✔ ترتيب صحيح':'✖ الترتيب الصحيح: '+g.cur.slice().sort((a,b)=>a.k-b.k).map(e=>e.lab).join(' ← '))+'</p><button type="button" class="ht-btn yes" data-act="onext">'+(g.i+1>=g.rounds?'عرض النتيجة':'التالي')+'</button></div>':
    '<div class="ht-tools"><button type="button" class="ht-mini" data-act="oundo">↩ إزالة الأخير</button><button type="button" class="ht-mini" data-act="oreset">🧹 إعادة</button></div>'+
    (g.sel.length===4?'<div class="ht-tools"><button type="button" class="ht-btn yes" data-act="docheck">تحقّق من الترتيب</button></div>':'')));
}
function dOrderCheck(){
  const g=G.do_; if(!g||g.checked||g.sel.length<4)return;
  const ok=g.sel.every((id,i)=>i===0||BY[id]>BY[g.sel[i-1]]);
  g.checked=true; g.ok=ok;
  g.sel.forEach(id=>markD(EBY[id],ok));
  if(ok) g.score++;
  else { const sorted=g.sel.map(id=>EBY[id]).sort((a,b)=>a.k-b.k); g.miss.push(sorted[sorted.length-1]); }
  vDOrder();
}
function nextDSpeed(){
  const g=G.ds;
  let a=shuf(g.P)[0],b=shuf(g.P.filter(e=>e.id!==a.id))[0];
  if(a.k>b.k){ const t=a; a=b; b=t; }
  g.first=a; g.pair=shuf([a,b]); g.lock=false;
}
function vDSpeed(){
  const g=G.ds; if(!g){ G.s='dhome'; return vDHome(); }
  if(g.over){
    try{confetti();}catch(e){}
    const best=Math.max(GD().best.speed||0,g.score); GD().best.speed=best; saveMeta();
    return put('<div class="ht-top"><button type="button" class="ht-back" data-act="dhome">↩ التواريخ</button><b>⚡ أسبق أم أحدث؟</b><span></span></div><div class="ht-res"><div class="big">'+g.score+'</div><p>أفضل نتيجة: '+best+' · أخطاء: '+g.miss.length+'</p>'+
      (g.miss.length?'<ul>'+g.miss.map(x=>'<li><span>'+hx(x.a.t)+'</span><b>'+hx(x.b.t)+'</b></li>').join('')+'</ul>':'')+
      '<div class="ht-two"><button type="button" class="ht-btn yes" data-act="dsagain">جولة جديدة</button><button type="button" class="ht-btn" data-act="dhome">التواريخ</button></div></div>');
  }
  put('<div class="ht-top"><button type="button" class="ht-back" data-act="dhome">↩ التواريخ</button><b>⚡ أسبق أم أحدث؟</b><span><b class="gp-timer">'+g.left+' ث</b></span></div>'+
    '<div class="ht-prog"><i style="width:'+(g.left/60*100)+'%"></i></div>'+
    '<div class="ht-q"><small>أيّ حدث وقع أولًا؟</small><div class="ht-ev">'+hx(g.pair[0].t)+'</div></div>'+
    '<div class="ht-opts"><button type="button" class="ht-opt" data-act="dsa" data-v="'+g.pair[0].id+'">'+hx(g.pair[0].t)+'</button><button type="button" class="ht-opt" data-act="dsa" data-v="'+g.pair[1].id+'">'+hx(g.pair[1].t)+'</button></div>');
}
function dSpeedAns(b){
  const g=G.ds; if(!g||g.lock||g.over)return; g.lock=true;
  const ok=b.dataset.v===g.first.id; markD(g.first,ok); markD(g.pair.find(e=>e.id!==g.first.id),ok);
  if(ok){ g.score++; b.classList.add('good'); } else { g.miss.push({a:g.first,b:g.pair.find(e=>e.id!==g.first.id)}); b.classList.add('bad'); G.el.querySelectorAll('.ht-opt').forEach(x=>{ if(x.dataset.v===g.first.id)x.classList.add('good'); }); }
  setTimeout(()=>{ if(ST.view!=='geo'||G.ds!==g||g.over)return; nextDSpeed(); vDSpeed(); }, ok?320:820);
}
function vDMatch(){
  const m=G.dm; if(!m){ G.s='dhome'; return vDHome(); }
  if(m.over){ try{confetti();}catch(e){} }
  const left=m.L.map(e=>'<button type="button" class="ht-tile dt'+(m.done.has(e.id)?' done':'')+(m.sel&&m.sel.s==='L'&&m.sel.id===e.id?' sel':'')+'" data-act="dmt" data-s="L" data-v="'+e.id+'">'+hx(e.t)+'</button>').join('');
  const right=m.R.map(e=>'<button type="button" class="ht-tile ev sm'+(m.done.has(e.id)?' done':'')+(m.sel&&m.sel.s==='R'&&m.sel.id===e.id?' sel':'')+'" data-act="dmt" data-s="R" data-v="'+e.id+'">'+e.lab+'</button>').join('');
  put('<div class="ht-top"><button type="button" class="ht-back" data-act="dhome">↩ التواريخ</button><b>🔗 مطابقة</b><span><button type="button" class="ht-mini" data-act="dmchome">↩ الأوضاع</button></span></div>'+
    '<div class="ht-note">اضغط الحدث ثم تاريخه. أخطاء: '+m.wrong+'</div>'+
    (m.over?'<div class="ht-res"><p>أكملت المطابقة في '+m.time.toFixed(1)+' ثانية'+(m.wrong?' · أخطاء: '+m.wrong:' بلا خطأ 👏')+'</p><button type="button" class="ht-btn yes" data-act="dmcnew">جولة جديدة</button></div>':
    '<div class="ht-tools"><button type="button" class="ht-mini" data-act="dmcnew">🔀 خلط جديد</button></div><div class="ht-mg" style="direction:rtl"><div class="ht-col">'+left+'</div><div class="ht-col">'+right+'</div></div>'));
}
function dMatchTap(b){
  const m=G.dm; if(!m||m.over)return; const s=b.dataset.s,id=b.dataset.v; if(m.done.has(id))return;
  if(!m.sel||m.sel.s===s){ m.sel={s,id}; return vDMatch(); }
  const a=m.sel; m.sel=null;
  if(a.id===id){ m.done.add(id); markD(EBY[id],true); if(m.done.size===m.pick.length){ m.over=true; m.time=(Date.now()-m.t0)/1000; } return vDMatch(); }
  m.wrong++; markD(EBY[a.s==='L'?a.id:id],false);
  b.classList.add('shake');
  setTimeout(()=>{ if(G.dm===m) vDMatch(); },360);
}
function vDLine(){
  G.s='dline'; clr();
  const sorted=E.slice().sort((a,b)=>a.k-b.k); let lastY='';
  const rows=sorted.map(e=>{
    const yh=e.y!==lastY?'<div class="ht-year" style="direction:rtl;text-align:start">'+e.y+'</div>':''; lastY=e.y;
    return yh+'<div class="ht-prow" data-act="plrow" data-q="'+hx(norm(e.t+' '+e.lab+' '+e.y))+'"><div class="top"><b>'+e.lab+'</b>'+dotsD(e)+(e.bac?'<span class="ht-u">★</span>':'')+'</div><div class="s" style="color:var(--ink)">'+hx(e.t)+'</div></div>';
  }).join('');
  put(dtop('📅 الخط الزمني',E.length+' تاريخًا')+'<input class="ht-search" id="gqD" type="search" placeholder="ابحث في الأحداث أو السنوات" aria-label="بحث"><div class="ht-line">'+rows+'</div>');
}
/* ---------- الخرائط ---------- */
function mapPct(m){ const k=m.members.filter(x=>lvM(x.iso)>=2).length; return {k,p:Math.round(k/Math.max(1,m.members.length)*100)}; }
function vMHome(){
  G.s='mhome'; clr();
  const st=geoStat();
  const cards=GMAPS.map(m=>{
    const c=mapPct(m);
    const leg=m.groups.map(g=>'<span class="gm-leg"><i style="background:'+g.c+'"></i>'+hx(g.n)+'</span>').join('');
    return '<div class="gm-card" style="--ac:'+m.groups[0].c+'">'+
      '<div class="gm-card-h"><b>'+hx(m.t)+'</b><span class="ht-u">'+UNIT[m.u].ic+' '+UNIT[m.u].n+'</span></div>'+
      '<p>'+hx(m.d)+'</p><div class="gm-legs">'+leg+'</div>'+
      '<div class="gm-bar"><i style="width:'+c.p+'%"></i></div><div class="gm-meta"><span>'+m.members.length+' دولة · متقن '+c.p+'%</span>'+
      '<span class="gm-acts"><button type="button" class="ht-mini" data-act="mlearn" data-v="'+m.id+'">🗺️ استكشف</button><button type="button" class="ht-mini yes" data-act="mquiz" data-v="'+m.id+'">🎯 اختبرني</button></span></div></div>';
  }).join('');
  put('<div class="ht-top"><button type="button" class="ht-back" data-act="choose">↩ الجغرافيا</button><b>🗺️ الخرائط</b><span></span></div>'+
    '<section class="ht-hero"><div class="ht-ring" style="--p:'+Math.round(st.knownM/Math.max(1,st.m)*100)+'"><span>'+Math.round(st.knownM/Math.max(1,st.m)*100)+'%</span></div><div><h2>خرائط الجغرافيا</h2><p>'+GMAPS.length+' موضوعات خرائط: الدول المصدرة والمستوردة، التكتلات، الاتحاد الأوروبي. تعرف <b>'+st.knownM+'</b> دولة.</p></div></section>'+
    '<div class="gm-grid">'+cards+'</div>');
}
function mExplore(id){
  const m=MBA[id]; if(!m)return vMHome();
  G.ml={m,sel:null}; G.s='mlearn'; vMLearn();
}
function vMLearn(){
  const s=G.ml; if(!s||!s.m)return vMHome(); const m=s.m;
  const info=s.sel?(()=>{const mm=m.members.find(x=>x.iso===s.sel); if(!mm) return ''; const g=m.groups[mm.gi]; return '<div class="gm-info"><b>'+hx(mm.n)+'</b><span class="gm-pill" style="background:'+g.c+'">'+hx(g.n)+'</span><span class="gm-lv">'+dotsM(mm.iso)+'</span><span class="gm-acts"><button type="button" class="ht-mini yes" data-act="mlknow" data-v="'+mm.iso+'">✔ حفظتها</button><button type="button" class="ht-mini" data-act="mlno" data-v="'+mm.iso+'">✘ لم أحفظها</button></span></div>';})():'<div class="gm-info"><span>اضغط على أي دولة على الخريطة لتعرف اسمها ومجموعتها.</span></div>';
  put(mtop('🗺️ '+hx(m.t),'<button type="button" class="ht-mini" data-act="mquiz" data-v="'+m.id+'">🎯 اختبرني</button>')+
    '<div class="gm-legs gm-legs-top">'+m.groups.map(g=>'<span class="gm-leg"><i style="background:'+g.c+'"></i>'+hx(g.n)+'</span>').join('')+'</div>'+
    '<div class="gm-wrap">'+svgMap(m,{learn:true,sel:s.sel?{[s.sel]:true}:{},click:true,focus:s.sel||null,focusMinW:30,focusMinH:22})+'</div>'+info);
}
function mLearnTap(iso){
  const s=G.ml; if(!s||!s.m)return; if(!WC[iso])return;
  if(!s.m.members.some(x=>x.iso===iso)){ try{ showFloatingFeedback('هذه الدولة ليست ضمن دول هذه الخريطة','bad'); }catch(e){} return; }
  s.sel=iso; vMLearn();
}
function mLearnMark(iso,ok){ const m=G.ml&&G.ml.m; if(!m)return; const mm=m.members.find(x=>x.iso===iso); if(!mm)return; markM(iso,ok); if(ok&&lvM(iso)<2){ GM().lv[iso]=2; saveMeta(); } vMLearn(); }
function mChoose(id){
  const m=MBA[id]; if(!m)return vMHome();
  G.mm={m}; G.s='mchoose';
  put(mtop('🎯 '+hx(m.t),'')+
    '<div class="gm-wrap">'+svgMap(m,{learn:true})+'</div>'+
    '<p class="ht-note">'+hx(m.d)+' · <b>'+m.members.length+'</b> دولة. اختر نوع الاختبار:</p>'+
    '<div class="ht-games"><button type="button" class="ht-game" data-act="mstart" data-v="'+m.id+'" data-m="find"><span class="ic">📍</span><b>أين تقع الدولة؟</b><small>يظهر اسم الدولة، اضغط عليها على الخريطة</small></button>'+
    '<button type="button" class="ht-game" data-act="mstart" data-v="'+m.id+'" data-m="name"><span class="ic">🔎</span><b>ما هذه الدولة؟</b><small>دولة ملوّنة على الخريطة، اختر اسمها</small></button></div>');
}
const TINY={LUX:1,CYP:1,SVN:1,QAT:1};
function mStart(id,mode){
  const m=MBA[id]; if(!m)return vMHome();
  let pool=m.members.slice();
  if(mode==='find'){ const big=pool.filter(x=>!TINY[x.iso]); if(big.length) pool=big; }
  const items=shuf(pool).map(x=>mode==='name'?Object.assign({},x,{opts:mStartOpts(m,x)}):x);
  G.mq={m,mode,items,i:0,score:0,miss:[],lock:false,mark:{},pick:null,fb:null}; G.s='mquiz'; vMQuiz();
}
function mNextQ(){ const q=G.mq; if(!q)return; q.i++; q.lock=false; q.mark={}; q.pick=null; q.fb=null; vMQuiz(); }
const cname=iso=>{const c=WC[iso];return c?(c.ar||c.n):iso;};
function mapFB(q,it,find){
  if(!q.fb) return '';
  if(q.fb.ok) return '<div class="gm-fb ok"><span class="gm-fb-ic">✓</span><div class="gm-fb-t"><b>صحيح!</b><small>'+(find?'«'+hx(it.n)+'» في مكانها الصحيح.':'هي «'+hx(it.n)+'».')+'</small></div></div>';
  const pick=q.pick&&q.pick!==it.iso?cname(q.pick):'';
  const title=find?'خطأ — ليست هذه الدولة':'خطأ — الصحيحة: «'+hx(it.n)+'»';
  const small=find
    ?'الصحيحة: <em class="g">«'+hx(it.n)+'»</em> — <b class="g">الدولة الخضراء</b> على الخريطة'+(pick?' · اخترت <em class="r">«'+hx(pick)+'»</em> (الأحمر)':'')+'.'
    :'<b class="g">الدولة الخضراء</b> على الخريطة هي الصحيحة'+(pick?' · اخترت <em class="r">«'+hx(pick)+'»</em> (الأحمر)':'')+'.';
  return '<div class="gm-fb bad"><span class="gm-fb-ic">✕</span><div class="gm-fb-t"><b>'+title+'</b><small>'+small+'</small></div><button type="button" class="gm-nx" data-act="mnext">التالي ←</button></div>';
}
function vMQuiz(){
  const q=G.mq; if(!q){ G.s='mhome'; return vMHome(); }
  const m=q.m,find=q.mode==='find';
  if(q.i>=q.items.length){
    if(q.score===q.items.length) try{confetti();}catch(e){}
    return put(mtop((find?'📍 أين تقع الدولة؟':'🔎 ما هذه الدولة؟'),'<button type="button" class="ht-mini" data-act="mhome">↩ الخرائط</button>')+
      '<div class="ht-res"><div class="big">'+q.score+'<small>/'+q.items.length+'</small></div><p>'+(q.score===q.items.length?'خريطة كاملة بلا خطأ 👏':q.score>=q.items.length*.7?'نتيجة قوية':'راجع الخريطة وأعد المحاولة')+'</p>'+
      (q.miss.length?'<ul>'+q.miss.map(x=>'<li><span>'+hx(x.n)+'</span><b>'+hx(x.g)+'</b></li>').join('')+'</ul>':'')+
      '<div class="ht-two"><button type="button" class="ht-btn yes" data-act="mstart" data-v="'+m.id+'" data-m="'+q.mode+'">جولة جديدة</button><button type="button" class="ht-btn" data-act="mchoose" data-v="'+m.id+'">نوع آخر</button></div></div>');
  }
  const it=q.items[q.i], judged=!!(q.lock&&q.fb);
  if(find){
    put(mtop('📍 أين تقع الدولة؟','<button type="button" class="ht-mini" data-act="mchoose" data-v="'+m.id+'">↩ الأوضاع</button>')+
      '<div class="ht-note">السؤال '+(q.i+1)+' / '+q.items.length+' · النقاط '+q.score+'</div><div class="ht-prog"><i style="width:'+(q.i/q.items.length*100)+'%"></i></div>'+
      '<div class="ht-q"><small>اضغط على موقع هذه الدولة على الخريطة</small><div class="ht-date">'+hx(it.n)+'</div></div>'+
      mapFB(q,it,true)+
      '<div class="gm-wrap">'+svgMap(m,{click:!q.lock,mark:q.mark,learn:false,judged:judged})+'</div>');
    return;
  }
  const opts=it.opts||mStartOpts(m,it);
  put(mtop('🔎 ما هذه الدولة؟','<button type="button" class="ht-mini" data-act="mchoose" data-v="'+m.id+'">↩ الأوضاع</button>')+
    '<div class="ht-note">السؤال '+(q.i+1)+' / '+q.items.length+' · النقاط '+q.score+'</div><div class="ht-prog"><i style="width:'+(q.i/q.items.length*100)+'%"></i></div>'+
    '<div class="ht-q"><small>ما اسم الدولة الملوّنة على الخريطة؟</small></div>'+
    mapFB(q,it,false)+
    '<div class="gm-wrap">'+svgMap(m,{target:judged?null:it.iso,mark:q.mark,learn:false,focus:it.iso,focusMinW:judged?24:16,focusMinH:judged?18:12,judged:judged})+'</div>'+
    '<div class="ht-opts gm-two">'+opts.map(o=>{ let cl='ht-opt'; if(judged){ if(o.iso===it.iso)cl+=' good'; else if(o.iso===q.pick)cl+=' bad'; } return '<button type="button" class="'+cl+'" data-act="mqa" data-v="'+o.iso+'"'+(judged?' disabled':'')+'>'+hx(o.n)+'</button>'; }).join('')+'</div>');
}
function mStartOpts(m,it){
  const out=[it], seen=new Set([it.iso]);
  const b=focusBox(it.iso);
  let pool=m.members.filter(x=>x.iso!==it.iso&&x.n!==it.n);
  if(b&&pool.length){
    pool=pool.map(x=>{ const fb=focusBox(x.iso); return {x,d:fb?Math.hypot(fb.cx-b.cx,fb.cy-b.cy):1e9}; })
      .sort((a,b)=>a.d-b.d).slice(0,Math.min(10,pool.length)).map(o=>o.x);
    pool=shuf(pool);
  } else pool=shuf(pool);
  for(const x of pool){ if(seen.has(x.iso)||x.n===it.n)continue; seen.add(x.iso); out.push(x); if(out.length>=4)break; }
  for(const x of shuf(m.members)){ if(out.length>=4)break; if(seen.has(x.iso)||x.n===it.n)continue; seen.add(x.iso); out.push(x); }
  return shuf(out);
}
function mFindTap(iso){
  const q=G.mq; if(!q||q.lock||q.mode!=='find'||q.i>=q.items.length)return;
  if(!WC[iso])return; const it=q.items[q.i], ok=iso===it.iso;
  if(!q.m.members.some(x=>x.iso===iso)){ try{ showFloatingFeedback('هذه الدولة ليست ضمن دول هذه الخريطة','bad'); }catch(e){} return; }
  q.lock=true; q.pick=iso; q.fb={ok};
  if(ok){ q.score++; markM(it.iso,true); q.mark={}; q.mark[it.iso]='good'; }
  else { markM(it.iso,false); q.miss.push({n:it.n,g:q.m.groups[it.gi].n}); q.mark={}; q.mark[it.iso]='good'; q.mark[iso]='bad'; }
  vMQuiz();
  if(ok) setTimeout(()=>{ if(ST.view!=='geo'||G.mq!==q||!q.lock)return; mNextQ(); },850);
}
function mNameAns(b){
  const q=G.mq; if(!q||q.lock||q.mode!=='name'||q.i>=q.items.length)return;
  const it=q.items[q.i], iso=b.dataset.v, ok=iso===it.iso;
  q.lock=true; q.pick=iso; q.fb={ok};
  if(ok){ q.score++; markM(it.iso,true); q.mark={}; q.mark[it.iso]='good'; }
  else { markM(it.iso,false); q.miss.push({n:it.n,g:q.m.groups[it.gi].n}); q.mark={}; q.mark[it.iso]='good'; q.mark[iso]='bad'; }
  vMQuiz();
  if(ok) setTimeout(()=>{ if(ST.view!=='geo'||G.mq!==q||!q.lock)return; mNextQ(); },850);
}
function resetGames(){ G.tq=G.tf=G.tm=G.ts=G.tl=G.tc=null; G.dq=G.dy=G.do_=G.ds=G.dm=G.dc=null; }
function onClick(e){
  if(G.noClick&&Date.now()<G.noClick){ const inMap=e.target.closest?e.target.closest('.gm-svg'):null; G.noClick=0; if(inMap) return; }
  const path=e.target.closest ? e.target.closest('path[data-mc]') : null;
  if(path){ const iso=path.getAttribute('data-iso'); if(G.s==='mlearn') mLearnTap(iso); else if(G.s==='mquiz') mFindTap(iso); return; }
  const b=e.target.closest ? e.target.closest('[data-act]') : null;
  if(!b) return;
  const a=b.dataset.act,v=b.dataset.v;
  switch(a){
    case 'back': clr(); go('welcome'); break;
    case 'choose': resetGames(); G.ml=G.mm=G.mq=null; vChoose(); break;
    case 'gopen': ({dates:()=>{G.s='dhome';vDHome();},terms:()=>{G.s='thome';vTHome();},maps:()=>{G.s='mhome';vMHome();}})[v](); window.scrollTo({top:0}); break;
    /* términos */
    case 'tgo': tGo(v); break;
    case 'tfu': GT().f.u=v; saveMeta(); vTHome(); break;
    case 'tfw': GT().f.wrong=!GT().f.wrong; saveMeta(); vTHome(); break;
    case 'thome': G.tc=G.tq=G.tm=G.ts=G.tl=G.tf=null; vTHome(); break;
    case 'tchome': G.tc=G.tq=G.tm=G.ts=G.tl=G.tf=null; vTHome(); break;
    case 'tcflip': G.tc.flip=!G.tc.flip; vTCards(); break;
    case 'tcrev': G.tc.rev=!G.tc.rev; G.tc.flip=false; vTCards(); break;
    case 'tcshuf': G.tc.deck=shuf(G.tc.deck); G.tc.i=0; G.tc.flip=false; vTCards(); break;
    case 'tcyes': markT(G.tc.deck[G.tc.i],true); { const x0=G.tc.deck[G.tc.i]; if(lvT(x0.id)<2){ GT().lv[x0.id]=2; saveMeta(); } } tcNext(); break;
    case 'tcno': markT(G.tc.deck[G.tc.i],false); tcNext(); break;
    case 'tcnext': tcNext(); break;
    case 'tcprev': G.tc.i=(G.tc.i-1+G.tc.deck.length)%G.tc.deck.length; G.tc.flip=false; vTCards(); break;
    case 'tqa': tQuizAnswer(b); break;
    case 'ttfa': tTFAnswer(b); break;
    case 'tmt': tMatchTap(b); break;
    case 'tsa': tSpeedAns(b); break;
    case 'tlk': tLetKey(b); break;
    case 'tlback': { const g=G.tl; if(g&&g.ans.length){ const pos=g.ans.pop(); g.ans=g.ans; void pos; vTLet(); } break; }
    case 'tlclr': if(G.tl&&!G.tl.lock){ G.tl.ans=[]; vTLet(); } break;
    case 'tlhint': tLetHint(); break;
    case 'tlskip': { const g=G.tl; if(g&&!g.lock){ const it=g.items[g.i]; markT(it.x,false); g.miss.push(it.x); g.i++; g.ans=[]; g.hint=false; g.lock=false; vTLet(); } } break;
    case 'tagain': tGo(G.tq&&G.tq.mode==='mean'?'tmean':'tquiz'); break;
    case 'ttfagain': tGo('ttf'); break;
    case 'tmcnew': tGo('tmatch'); break;
    case 'tmcrow': tGo('tmatch'); break;
    case 'tsagain': tGo('tspeed'); break;
    case 'tlagain': tGo('tlet'); break;
    /* dates */
    case 'dgo': dGo(v); break;
    case 'dfu': GD().f.u=v; saveMeta(); vDHome(); break;
    case 'dfb': GD().f.bac=!GD().f.bac; saveMeta(); vDHome(); break;
    case 'dfw': GD().f.wrong=!GD().f.wrong; saveMeta(); vDHome(); break;
    case 'dhome': G.dc=G.dq=G.dy=G.do_=G.ds=G.dm=null; vDHome(); break;
    case 'dchome': G.dc=G.dq=G.dy=G.do_=G.ds=G.dm=null; vDHome(); break;
    case 'dcflip': G.dc.flip=!G.dc.flip; vDCards(); break;
    case 'dcrev': G.dc.rev=!G.dc.rev; G.dc.flip=false; vDCards(); break;
    case 'dcshuf': G.dc.deck=shuf(G.dc.deck); G.dc.i=0; G.dc.flip=false; vDCards(); break;
    case 'dcyes': markD(G.dc.deck[G.dc.i],true); { const e0=G.dc.deck[G.dc.i]; if(lvD(e0.id)<2){ GD().lv[e0.id]=2; saveMeta(); } } dcNext(); break;
    case 'dcno': markD(G.dc.deck[G.dc.i],false); dcNext(); break;
    case 'dcnext': dcNext(); break;
    case 'dcprev': G.dc.i=(G.dc.i-1+G.dc.deck.length)%G.dc.deck.length; G.dc.flip=false; vDCards(); break;
    case 'dqa': dQuizAnswer(b); break;
    case 'dagain': dGo(G.dq&&G.dq.mode==='what'?'dwhat':'dquiz'); break;
    case 'dysubmit': dYearSubmit(); break;
    case 'dyagain': dGo('dyear'); break;
    case 'dsa': dSpeedAns(b); break;
    case 'dsagain': dGo('dspeed'); break;
    case 'dmt': dMatchTap(b); break;
    case 'dmchome': G.dm=null; vDHome(); break;
    case 'dmcnew': dGo('dmatch'); break;
    case 'oclick': { const g=G.do_; if(!g||g.checked)return; const id=v; if(g.sel.indexOf(id)>-1)return; g.sel.push(id); vDOrder(); break; }
    case 'oundo': { const g=G.do_; if(g&&!g.checked&&g.sel.length){ g.sel.pop(); vDOrder(); } break; }
    case 'oreset': { const g=G.do_; if(g&&!g.checked){ g.sel=[]; vDOrder(); } break; }
    case 'docheck': dOrderCheck(); break;
    case 'onext': { const g=G.do_; if(g){ g.i++; g.checked=false; g.ok=false; if(g.i<g.rounds) nextOrder(); vDOrder(); if(g.i>=g.rounds) try{confetti();}catch(err){} } break; }
    /* maps */
    case 'mhome': G.ml=G.mm=G.mq=null; vMHome(); break;
    case 'mlearn': mExplore(v); window.scrollTo({top:0}); break;
    case 'mquiz': mChoose(v); window.scrollTo({top:0}); break;
    case 'mlknow': mLearnMark(v,true); break;
    case 'mlno': mLearnMark(v,false); break;
    case 'mchoose': mChoose(v); break;
    case 'mstart': mStart(v, b.dataset.m); break;
    case 'mqa': mNameAns(b); break;
    case 'mnext': mNextQ(); break;
    case 'mzoom': zoomMap(b); break;
    case 'plrow': b.classList.toggle('open'); break;
  }
}
/* إعادة الرسم عند العودة إلى المادة */
if(ST.view==='geo') render();
})();
