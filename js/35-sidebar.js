/* Jib El BAC — القائمة الجانبية والروابط (side) */

(function(){
var URL_='https://sohailbou123-ui.github.io/bac-vocab/',TXT='🎓 Jib El BAC — موقع مجاني لمراجعة البكالوريا: ملخصات وتمارين ومصطلحات. شاركه تعمّ الفائدة 🤲\n';
(function(){ var a=document.querySelector('.masthead-avatar img'), t=document.querySelector('#side .sd-avatar img'); if(a&&t) t.src=a.src; else if(t) t.parentNode.style.display='none'; })();
function scrollTo_(id){ var e=document.getElementById(id); if(e) e.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'}); }
document.getElementById('side').addEventListener('click',function(e){
  var b=e.target.closest('[data-to]'); if(!b) return; var id=b.dataset.to;
  if(ST.view!=='welcome'){ go('welcome'); setTimeout(function(){scrollTo_(id);},80); } else scrollTo_(id);
});
document.getElementById('side').addEventListener('click',function(e){
  var t=e.target.closest('[data-p]'); if(!t) return; var g=t.closest('.sd-grp'), was=g.classList.contains('open');
  document.querySelectorAll('#side .sd-grp.open').forEach(function(x){ x.classList.remove('open'); x.firstElementChild.setAttribute('aria-expanded','false'); });
  if(!was){ g.classList.add('open'); t.setAttribute('aria-expanded','true'); }
});
document.addEventListener('click',function(e){ if(!e.target.closest('#side')) document.querySelectorAll('#side .sd-grp.open').forEach(function(x){ x.classList.remove('open'); }); });
document.addEventListener('click',function(e){
  var b=e.target.closest('[data-jib]'); if(!b) return; var a=b.dataset.jib;
  if(a==='duas'&&window.openDuas) window.openDuas();
  else if(a==='learner'&&window.openLearnerDuas) window.openLearnerDuas();
  else if(a==='settings'){ if(curLang()) go('settings'); else showFloatingFeedback('اختر مادتك أولًا','bad'); }
  else if(a==='tg') window.open('https://t.me/share/url?url='+encodeURIComponent(URL_)+'&text='+encodeURIComponent(TXT),'_blank','noopener');
  else if(a==='wa') window.open('https://wa.me/?text='+encodeURIComponent(TXT+URL_),'_blank','noopener');
  else if(a==='share'||a==='copy'){
    if(a==='share'&&navigator.share){ navigator.share({title:'Jib El BAC',text:TXT,url:URL_}).catch(function(){}); return; }
    var done=function(){ showFloatingFeedback('تم نسخ الرابط ✅','good'); };
    if(navigator.clipboard&&navigator.clipboard.writeText) navigator.clipboard.writeText(URL_).then(done,function(){ prompt('انسخ الرابط:',URL_); }); else prompt('انسخ الرابط:',URL_);
  }
});
})();
