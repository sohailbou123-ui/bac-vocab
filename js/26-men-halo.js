/* Jib El BAC — هالة ثيم الرجال */

// 🖤 هالة فضية عائمة لثيم الرجال (CSS يخفيه في باقي الثيمات)
(function(){
  const cols=['#ffffff','#cfd5ea','#9aa3c4','#e9ebf2'];
  const layer=document.createElement('div'); layer.id='emberLayer'; layer.setAttribute('aria-hidden','true');
  const n=innerWidth<600?12:20;
  for(let i=0;i<n;i++){
    const d=document.createElement('i'); d.className='em';
    d.style.cssText=`--x:${(Math.random()*98).toFixed(1)}%;--s:${(2+Math.random()*4.5).toFixed(1)}px;--d:${(9+Math.random()*12).toFixed(1)}s;--dl:-${(Math.random()*20).toFixed(1)}s;--dx:${((Math.random()-.5)*140).toFixed(0)}px;--c:${cols[i%cols.length]}`;
    layer.appendChild(d);
  }
  document.body.appendChild(layer);
})();
