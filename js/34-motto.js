/* Jib El BAC — عبارات الشريط المتحرّكة (bacMotto) */

(function(){var m=document.getElementById('bacMotto');if(!m)return;
var q=['بكالوريا أفضل، مستقبل أجمل 🎓','كل مصطلح تحفظه خطوة نحو المعدل 🔥','معاً نحقق هدفنا ونرتقي بمستوانا 🚀','التعب اليوم، والفرحة يوم النتائج 🏆','لا تؤجل مراجعة اليوم إلى الغد 📚'],i=0;
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
setInterval(function(){m.classList.add('swap');setTimeout(function(){i=(i+1)%q.length;m.textContent=q[i];m.classList.remove('swap');},450);},5000);})();
