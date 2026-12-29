/* Jib El BAC — نافذة الجوائز والرانكات */

(function(){
var ov=document.getElementById('duaOv'),shown=false,last=null;
function open_(){ if(shown)return; if(document.body.dataset.view!=='welcome'||document.querySelector('.dua-ov.on')) return; try{ if(sessionStorage.getItem('jibRwSeen')) return; sessionStorage.setItem('jibRwSeen','1'); }catch(e){} shown=true; last=document.activeElement; ov.classList.add('on'); document.getElementById('duaTg').focus(); }
function close_(){ ov.classList.remove('on'); if(last&&last.focus)try{last.focus();}catch(e){} }
document.getElementById('duaClose').onclick=close_;
ov.addEventListener('click',function(e){ if(e.target===ov)close_(); });
document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&ov.classList.contains('on'))close_(); });
/* يظهر تلقائيًا مرة واحدة فقط في الرئيسية وبعد 10 ثواني، وبعدها عبر زر الجوائز */
window.jibOpenRewards=function(){ shown=false; if(ov.classList.contains('on'))return; shown=true; last=document.activeElement; ov.classList.add('on'); document.getElementById('duaTg').focus(); };
setTimeout(open_,10000);
})();
