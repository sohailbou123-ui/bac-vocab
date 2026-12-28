/* Jib El BAC — نافذة الجوائز والرانكات */

(function(){
var ov=document.getElementById('duaOv'),shown=false,last=null;
function open_(){ if(shown)return; if(document.body.dataset.view==='study'||document.querySelector('.dua-ov.on')){ setTimeout(open_,15000); return; } shown=true; last=document.activeElement; ov.classList.add('on'); document.getElementById('duaTg').focus(); }
function close_(){ ov.classList.remove('on'); if(last&&last.focus)try{last.focus();}catch(e){} }
document.getElementById('duaClose').onclick=close_;
ov.addEventListener('click',function(e){ if(e.target===ov)close_(); });
document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&ov.classList.contains('on'))close_(); });
/* يظهر تلقائيًا مرة واحدة فقط بعد 10 ثواني، وبعدها عبر زر اللغز */
window.jibOpenRewards=function(){ shown=false; if(ov.classList.contains('on'))return; shown=true; last=document.activeElement; ov.classList.add('on'); document.getElementById('duaTg').focus(); };
setTimeout(open_,10000);
})();
