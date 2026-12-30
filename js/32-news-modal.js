/* Jib El BAC — نافذة «أضفنا مواد جديدة»
   تظهر عند دخول الموقع إلى أن يغلقها الزائر مرة واحدة، ثم من الزر العائم «🆕 الجديد».
   عند إضافة مادة: أضف بطاقتها في index.html (newsOv) وغيّر NEWS_ID لتظهر النافذة من جديد للجميع. */

(function(){
var NEWS_ID='2026-12-philo',KEY='jibNewsSeen';
var ov=document.getElementById('newsOv'),last=null;
var OPEN={ar:function(){openArabic();},geo:function(){openGeo();},sharia:function(){openSharia();},philo:function(){openPhilo();}};
function open_(){ if(ov.classList.contains('on')) return; last=document.activeElement; ov.classList.add('on'); ov.querySelector('.nw').focus(); }
/* نسجّل المشاهدة عند الإغلاق لا عند الظهور: الصفحة تُعاد تلقائيًا عند كل تحديث للموقع فيضيع الإشعار */
function close_(){ try{ localStorage.setItem(KEY,NEWS_ID); }catch(e){} ov.classList.remove('on'); if(last&&last.focus)try{last.focus();}catch(e){} }
document.getElementById('newsClose').onclick=close_;
var ch=document.getElementById('newsCh'); ch.innerHTML=channelCard(); ch.addEventListener('click',close_);
ov.addEventListener('click',function(e){
  if(e.target===ov) return close_();
  var b=e.target.closest('[data-new]'); if(!b) return;
  close_(); OPEN[b.dataset.new]();
});
document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&ov.classList.contains('on'))close_(); });
window.jibOpenNews=open_;
setTimeout(function(){
  if(document.body.dataset.view!=='welcome'||document.querySelector('.dua-ov.on')) return;
  try{ if(localStorage.getItem(KEY)===NEWS_ID) return; }catch(e){}
  open_();
},900);
})();
