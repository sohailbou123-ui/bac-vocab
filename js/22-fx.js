/* Jib El BAC — مؤثرات الواجهة: ظهور متدرّج، إضاءة ثلاثية الأبعاد، تموّج النقر وشرارات */

(function(){
const fine=matchMedia('(hover:hover)').matches;
// ظهور متدرّج للبطاقات
const stagger=()=>document.querySelectorAll('.unit-card:not(.stg),.menu-card:not(.stg),.wotd:not(.stg),.due-banner:not(.stg)').forEach((e,i)=>{e.style.setProperty('--i',i%12);e.classList.add('stg')});
new MutationObserver(stagger).observe(document.body,{childList:true,subtree:true});stagger();
// إضاءة + ميلان ثلاثي الأبعاد
if(fine)document.addEventListener('pointermove',e=>{
  const c=e.target.closest&&e.target.closest('.unit-card,.menu-card');if(!c)return;
  const r=c.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
  c.style.setProperty('--mx',x+'px');c.style.setProperty('--my',y+'px');
});
document.addEventListener('pointerout',e=>{const c=e.target.closest&&e.target.closest('.unit-card');if(c&&!c.contains(e.relatedTarget))c.style.transform=''});
// تموّج عند الضغط + شرارات
document.addEventListener('click',e=>{
  const t=e.target.closest&&e.target.closest('.btn,.tab,.menu-card');
  if(t){const r=t.getBoundingClientRect(),d=Math.max(r.width,r.height),p=document.createElement('i');p.className='rip';
    p.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px`;t.appendChild(p);setTimeout(()=>p.remove(),650)}
  if(e.target.closest&&e.target.closest('.unit-card,.cta-go')){
    ['✨','⭐','🎉','💫','🔥'].forEach((m,i)=>{const s=document.createElement('span');s.className='spark';s.textContent=m;
      s.style.cssText=`left:${e.clientX}px;top:${e.clientY}px;--dx:${(i-2)*38}px;--dy:${-30-Math.random()*60}px`;document.body.appendChild(s);setTimeout(()=>s.remove(),850)})}
});
})();
