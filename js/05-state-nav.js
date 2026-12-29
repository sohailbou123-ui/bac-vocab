/* Jib El BAC — حالة التطبيق والتنقّل بين الصفحات */

// ============================================================
//  APP STATE + NAVIGATION
// ============================================================
const ST = { view:'home', rtab:'due', set:null, mode:'flash', _k:'', flash:null, drill:null, quiz:null, chal:null, sent:null, sentHard:null, match:null, voice:null };
let chalTimer = null;
function stopTimers(){ if(chalTimer){ clearInterval(chalTimer); chalTimer = null; }
  try{ if(window._vtRec){ const r = window._vtRec; window._vtRec = null; r.onend = r.onresult = r.onerror = r.onstart = null; r.abort(); } }catch(err){ /* تجاهل */ } }

const MODES = [
  {id:'menu',           label:'🧭 الأوضاع'},
  {id:'flash',          label:'📚 بطاقات'},
  {id:'list',           label:'📋 قائمة'},
  {id:'match',          label:'🃏 مطابقة'},
  {id:'drill',          label:'✍️ كتابة'},
  {id:'voice',          label:'🎤 نطق'},
  {id:'quiz',           label:'🎯 كويز'},
  {id:'challenge',      label:'⚡ تحدي'},
  {id:'sentences',      label:'📝 جُمل',       s:1},
  {id:'sentences-hard', label:'🔥 جُمل صعبة', s:1}
];
const MODE_ICON = { flash:'📚', voice:'🎤', drill:'✍️', quiz:'🎯', challenge:'⚡', sentences:'📝', 'sentences-hard':'🔥', match:'🃏' };
const CHEERS = ['ممتاز! 🌟','رائع! 🎉','أحسنت! 💪','عبقري! 🧠','مذهل! ✨','استمر! 🔥','ممتاز جداً! 👏'];
const cheer = () => CHEERS[Math.floor(Math.random()*CHEERS.length)];
const on = (sel, fn, root) => $$(sel, root).forEach(e=>e.addEventListener('click', fn));

function setHasSentences(set){ return false; } // نفس أوضاع الإنجليزية والفرنسية
function makeSet(id, icon, title, titleAr, terms, from){ return { id, icon, title, titleAr, desc:'', terms, virtual:true, from:from||'home' }; }

function initSet(){
  const terms = ST.set.terms;
  ST.flash    = { list:smartOrder(terms), i:0, flipped:false, known:[], review:[] };
  ST.drill    = { list:smartOrder(terms), i:0, score:0, streak:0, locked:false, missed:false, hint:0 };
  ST.quiz     = { list:smartOrder(terms), i:0, score:0, streak:0, locked:false };
  ST.chal     = { list:smartOrder(terms), i:0, score:0, locked:false, left:0 };
  ST.sent     = { list:smartOrder(terms), i:0, score:0, streak:0, locked:false, missed:false };
  ST.sentHard = { list:smartOrder(terms), i:0, score:0, streak:0, locked:false, missed:false };
  ST.match    = { list:smartOrder(terms), pos:0, score:0, total:0, round:null };
  ST.voice    = newVoiceState(terms);
}
function openSet(set, mode){
  if(!set.terms.length){ showFloatingFeedback('ما فيه كلمات هنا بعد', 'bad'); return; }
  ST.set = set; ST.view = 'study';
  ST.mode = (mode && MODES.find(m=>m.id===mode) && (!MODES.find(m=>m.id===mode).s || setHasSentences(set))) ? mode : 'menu';
  initSet();
  if(!set.virtual && ST.mode !== 'menu'){ meta.last = { id:set.id, mode:ST.mode }; saveMeta(); }
  render(); window.scrollTo({ top:0 });
}
function go(view){ ST.view = view; if(view !== 'study') ST.set = null; render(); window.scrollTo({ top:0 }); }
function leaveSet(){ go(ST.set && ST.set.from ? ST.set.from : 'home'); }

function showFloatingFeedback(text, type){
  const el = document.createElement('div');
  el.textContent = text;
  el.setAttribute('role','status');
  el.style.cssText = `
    position:fixed;left:50%;bottom:calc(22px + var(--fb-b,0px));transform:translate(-50%,0);
    font-family:'Tajawal',sans-serif;font-size:14px;font-weight:700;
    max-width:min(88vw,360px);width:max-content;text-align:center;
    line-height:1.4;word-break:break-word;color:var(--ink);
    background:${type==='good'?'var(--good-soft)':'var(--pink-soft)'};
    padding:10px 18px;border-radius:10px;
    border:2px solid ${type==='good'?'var(--good)':'var(--pink)'};
    box-shadow:2px 2px 0 0 var(--line);z-index:9999;pointer-events:none;
    animation:floatUp 2.2s ease forwards;`;
  document.body.appendChild(el);
  setTimeout(()=>el.remove(), 2200);
}
function confetti(){
  if(document.documentElement.classList.contains('lite')) return;
  const colors = ['#ffd23f','#3a5ef7','#ff4d6d','#159a5a'];
  for(let i=0;i<36;i++){
    const s = document.createElement('span');
    s.className = 'confetti-piece';
    s.style.cssText = `left:${Math.random()*100}vw;background:${colors[i%4]};animation-delay:${(Math.random()*0.4).toFixed(2)}s;--dx:${Math.round(Math.random()*160-80)}px;`;
    document.body.appendChild(s);
    setTimeout(()=>s.remove(), 2400);
  }
}
