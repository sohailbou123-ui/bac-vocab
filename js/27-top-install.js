/* Jib El BAC — زر التثبيت العلوي */

// 📲 زر التثبيت الظاهر دائماً (ما لم يكن التطبيق مثبّتاً)
(function(){
  const b=document.getElementById('topInstall'); if(!b) return;
  const standalone=matchMedia('(display-mode:standalone)').matches||navigator.standalone;
  if(standalone) return;

  b.style.display='flex';
  b.onclick=()=>{ const v=document.getElementById('vtInstall'); if(v) v.click(); };
  addEventListener('appinstalled',()=>{ b.style.display='none'; });
})();
