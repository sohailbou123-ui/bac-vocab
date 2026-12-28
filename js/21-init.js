/* Jib El BAC — اختصارات لوحة المفاتيح + الإقلاع (init) */

// ============================================================
//  KEYBOARD SHORTCUTS (مرة واحدة فقط — بدون تراكم مستمعين)
// ============================================================
document.addEventListener('keydown', e=>{
  if(ST.view !== 'study' || !ST.set) return;
  const tag = (e.target.tagName || '').toLowerCase();
  if(tag === 'input' || tag === 'textarea' || tag === 'select') return;
  if(e.ctrlKey || e.metaKey || e.altKey) return;
  if(ST.mode === 'flash' && ST.flash && ST.flash.i < ST.flash.list.length){
    if(e.key === ' '){ e.preventDefault(); const c = $('#flipCard'); if(c) c.click(); }
    else if(e.key === 'ArrowRight'){ const b = $('#fcKnown'); if(b) b.click(); }
    else if(e.key === 'ArrowLeft'){ const b = $('#fcReview'); if(b) b.click(); }
  } else if(ST.mode === 'quiz' || ST.mode === 'challenge'){
    if(/^[1-4]$/.test(e.key)){ const o = $$(ST.mode==='quiz' ? '.quiz-opt' : '.chal-opt')[+e.key-1]; if(o) o.click(); }
    else if(e.key === 'Enter' && ST.mode === 'quiz'){ const n = $('#quizNext'); if(n) n.click(); }
  }
});

// ============================================================
//  INIT
// ============================================================
ST.view = 'welcome';   // كل دخول للموقع يبدأ من الواجهة الرئيسية
try{ const h1=document.querySelector('.masthead-titles h1'); if(h1){ h1.style.cursor='pointer'; h1.title='الواجهة الرئيسية'; h1.addEventListener('click', ()=>{ stopTimers(); go('welcome'); }); } }catch(err){}
render();
