/* Jib El BAC — الزر العائم 🚀 */

/* على الجوال: الزر العائم يختفي أثناء التمرير ويرجع بعد التوقف حتى لا يغطي المحتوى */
(function(){
  var f=document.querySelector('.fab-wrap'); if(!f) return;
  var t=null;
  addEventListener('scroll',function(){
    if(innerWidth>=900) return;
    f.style.transition='opacity .18s ease';
    f.style.opacity='0'; f.style.pointerEvents='none';
    clearTimeout(t);
    t=setTimeout(function(){ f.style.opacity=''; f.style.pointerEvents=''; }, 650);
  },{passive:true});
})();
