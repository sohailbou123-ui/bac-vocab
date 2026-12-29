/* Jib El BAC — نافذة الدعاء والمشاركة */

(function(){
var URL_='https://sohailbou123-ui.github.io/bac-vocab/',
TXT='🎓 Jib El BAC — موقع مجاني لمراجعة البكالوريا: ملخصات وتمارين ومصطلحات. ليس ربحيًا، شاركه تعمّ الفائدة 🤲\n',
ov=document.getElementById('duaOv2'),shown=false,last=null;
function $(i){return document.getElementById(i);}
$('duaWa2').href='https://wa.me/?text='+encodeURIComponent(TXT+URL_);
$('duaT2g').href='https://t.me/share/url?url='+encodeURIComponent(URL_)+'&text='+encodeURIComponent(TXT);
function open_(){ if(shown)return; if(document.body.dataset.view!=='welcome'||document.querySelector('.dua-ov.on')) return; shown=true; last=document.activeElement; ov.classList.add('on'); $('duaShare2').focus(); }
function close_(){ ov.classList.remove('on'); if(last&&last.focus)try{last.focus();}catch(e){} }
$('duaClose2').onclick=close_;
ov.addEventListener('click',function(e){ if(e.target===ov)close_(); });
document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&ov.classList.contains('on'))close_(); });
$('duaShare2').onclick=function(){ if(navigator.share){ navigator.share({title:'Jib El BAC',text:TXT,url:URL_}).catch(function(){}); } else { $('duaCopy2').click(); } };
$('duaCopy2').onclick=function(){ var b=this,done=function(){ b.textContent='تم النسخ ✓'; setTimeout(function(){b.textContent='نسخ الرابط';},2000); };
 if(navigator.clipboard&&navigator.clipboard.writeText){ navigator.clipboard.writeText(URL_).then(done,function(){}); } else { var t=document.createElement('textarea'); t.value=URL_; document.body.appendChild(t); t.select(); try{document.execCommand('copy');done();}catch(e){} t.remove(); } };
function again2_(){ if(document.body.dataset.view!=='welcome') return; shown=false; open_(); }
setInterval(again2_,600000); /* كل 10 دقائق */
})();
