/* Jib El BAC — زهور الثيم الوردي */

// 🌸 زهور الثيم الوردي (تظهر فقط عندما يكون الثيم وردي — الـCSS يخفيها في الثيمات الأخرى)
(function(){
  const cols = [['#ff8fc0','#ffd166'],['#ffc2dd','#ffb347'],['#f9a8d4','#fde047'],['#e9b6ff','#ffd166'],['#ffd6ea','#fb7185'],['#ff9ac8','#fff3b0']];
  const petals = [0,72,144,216,288].map(a=>`<ellipse cx="50" cy="27" rx="14" ry="22" transform="rotate(${a} 50 50)"/>`).join('');
  const svg = c => `<svg viewBox="0 0 100 100" aria-hidden="true" style="--c1:${c[0]};--c2:${c[1]}"><g fill="var(--c1)" stroke="rgba(190,40,120,.28)" stroke-width="1.5">${petals}</g><circle cx="50" cy="50" r="11" fill="var(--c2)"/><circle cx="47" cy="47" r="4" fill="#fff" fill-opacity=".55"/></svg>`;
  const layer = document.createElement('div'); layer.id = 'bflyLayer'; layer.setAttribute('aria-hidden','true');
  const n = innerWidth < 600 ? 8 : 13;
  for(let i=0;i<n;i++){
    const d = document.createElement('div'); d.className = 'bf';
    d.style.cssText = `--x:${(Math.random()*94).toFixed(1)}%;--s:${(20+Math.random()*24).toFixed(0)}px;--d:${(24+Math.random()*20).toFixed(1)}s;--dl:-${(Math.random()*36).toFixed(1)}s;--dx:${((Math.random()-.5)*160).toFixed(0)}px;--r:${(10+Math.random()*14).toFixed(1)}s`;
    d.innerHTML = svg(cols[i % cols.length]); layer.appendChild(d);
  }
  document.body.appendChild(layer);
  const mh = document.querySelector('.masthead');
  if(mh) [['c1',0],['c2',3]].forEach(([k,ci])=>{ const b = document.createElement('div'); b.className = 'bfc '+k; b.setAttribute('aria-hidden','true'); b.innerHTML = svg(cols[ci]); mh.appendChild(b); });
})();
