/* Jib El BAC — النواة: الأعلام، النطق الصوتي، التخزين الآمن، تنظيف البيانات */

// ============================================================
//  v2 CORE — languages, helpers, text-to-speech, storage
// ============================================================
// أعلام SVG (إيموجي الأعلام لا يظهر على ويندوز، يطلع حرفين FR / GB)
const FLAG_SVG = {
  en:'<svg viewBox="0 0 60 40" preserveAspectRatio="none"><rect width="60" height="40" fill="#012169"/><path d="M0 0L60 40M60 0L0 40" stroke="#fff" stroke-width="8"/><path d="M0 0L60 40M60 0L0 40" stroke="#C8102E" stroke-width="3"/><path d="M30 0V40M0 20H60" stroke="#fff" stroke-width="13"/><path d="M30 0V40M0 20H60" stroke="#C8102E" stroke-width="8"/></svg>',
  fr:'<svg viewBox="0 0 60 40" preserveAspectRatio="none"><rect width="20" height="40" fill="#0055A4"/><rect x="20" width="20" height="40" fill="#fff"/><rect x="40" width="20" height="40" fill="#EF4135"/></svg>'
};
function flagHTML(l, h){
  h = h || 18;
  return `<span class="flag-svg" role="img" aria-label="${l==='fr'?'French flag':'British flag'}" style="width:${Math.round(h*1.5)}px;height:${h}px">${FLAG_SVG[l]}</span>`;
}
const LANGS = {
  en:{ tts:'en-US', name:'ENGLISH',  ar:'الإنجليزية' },
  fr:{ tts:'fr-FR', name:'FRANÇAIS', ar:'الفرنسية'  }
};
Object.keys(LANGS).forEach(k=>{ LANGS[k].flag = flagHTML(k, 14); });
const $  = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => Array.from(r.querySelectorAll(s));
function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function dayKey(d){ d = d || new Date(); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }

// ---------- Text to speech (English + French) ----------
let ttsVoices = [];
function loadVoices(){ try{ ttsVoices = window.speechSynthesis.getVoices() || []; }catch(err){ /* غير مدعوم */ } }
if('speechSynthesis' in window){ loadVoices(); try{ window.speechSynthesis.onvoiceschanged = loadVoices; }catch(err){ /* تجاهل */ } }
function speak(text, langKey){
  if(!text || !('speechSynthesis' in window)) return;
  if(navigator.brave) return; // Brave: النطق الصوتي يسبب خروجاً/تعطلاً، نتجاهله
  if(typeof meta !== 'undefined' && meta && meta.settings && meta.settings.sound === false) return;
  try{
    const L = LANGS[langKey || 'en'] || LANGS.en;
    if(!ttsVoices.length) loadVoices(); if(window.speechSynthesis.speaking || window.speechSynthesis.pending) window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text); window._vtU = u;
    u.lang = L.tts; u.rate = 0.92;
    const v = ttsVoices.find(v=>v.lang===L.tts) || ttsVoices.find(v=>v.lang && v.lang.toLowerCase().startsWith(L.tts.slice(0,2)));
    if(v) u.voice = v;
    window.speechSynthesis.speak(u); if(window.speechSynthesis.paused) window.speechSynthesis.resume();
  }catch(err){ /* التشغيل الصوتي غير مدعوم، نتجاهل بصمت */ }
}
function speakBtn(text, langKey, size){
  return `<button type="button" class="speak-btn${size==='lg'?' lg':''}" data-speak="${esc(text)}" data-lang="${langKey||'en'}" title="استمع للنطق" aria-label="استمع للنطق">🔊</button>`;
}
document.addEventListener('click', (e)=>{
  const btn = e.target.closest('.speak-btn');
  if(btn){
    e.preventDefault(); e.stopPropagation();
    if(typeof e.stopImmediatePropagation === 'function') e.stopImmediatePropagation();
    speak(btn.dataset.speak, btn.dataset.lang);
    return;
  }
  const fav = e.target.closest('.fav-btn');
  if(fav){
    e.preventDefault(); e.stopPropagation();
    if(typeof e.stopImmediatePropagation === 'function') e.stopImmediatePropagation();
    if(typeof toggleFav === 'function') toggleFav(fav.dataset.fav);
  }
}, true);

// ---------- Storage (localStorage, with graceful fallback) ----------
const STORAGE_KEY = 'vocabTrainerProgress_v1';   // نفس المفتاح القديم → تقدّم الطلاب القديم يبقى
const META_KEY    = 'vocabTrainerMeta_v1';
let storageOK = true;
try{ localStorage.setItem('__vt_test','1'); localStorage.removeItem('__vt_test'); }catch(err){ storageOK = false; }
function loadJSON(key, def){
  try{ const raw = localStorage.getItem(key); const v = raw ? JSON.parse(raw) : def; return (v && typeof v === 'object') ? v : def; }
  catch(err){ return def; }
}
let progressData = loadJSON(STORAGE_KEY, {});
let meta = loadJSON(META_KEY, {});
function saveProgressData(){ try{ localStorage.setItem(STORAGE_KEY, JSON.stringify(progressData)); }catch(err){ /* التخزين غير متاح */ } }
function saveMeta(){ try{ localStorage.setItem(META_KEY, JSON.stringify(meta)); }catch(err){ /* التخزين غير متاح */ } }
const DEFAULT_SETTINGS = { lang:null, goal:20, daily:10, dailyLang:'all', sound:true, quizDir:'toForeign', flashDir:'fa', chalSeconds:4 };
// 🛡️ تنظيف البيانات المخزنة/المستوردة حتى لا يُحقن كود عبر نسخة احتياطية ملغّمة
function sanitizeData(){
  const isObj = v => v && typeof v === 'object';
  const num = v => Number.isFinite(+v) ? +v : 0;
  const clean = v => String(v).replace(/[<>"'`&]/g,'');
  // كل النصوص داخل الإعدادات والتقدم تُنزع منها رموز HTML (ما عدا ما يكتبه الطالب، فهو يُعرض بأمان)
  const walk = o => { Object.keys(o).forEach(k=>{
    if(clean(k) !== k){ delete o[k]; return; }
    const v = o[k];
    if(isObj(v)) walk(v);
    else if(typeof v === 'string' && !['g','name','bio','img'].includes(k)) o[k] = clean(v);
  }); };
  walk(meta); walk(progressData);
  Object.values(isObj(meta.days) ? meta.days : {}).forEach(d=>{ if(isObj(d)){ d.a = num(d.a); d.c = num(d.c); } });
  Object.values(progressData).forEach(u=>{ if(isObj(u) && isObj(u.best)) Object.keys(u.best).forEach(k=>u.best[k] = num(u.best[k])); });
  const p = meta.profile;
  if(isObj(p)){
    if(!/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+\/=]+$/.test(p.img||'')) p.img = '';
    if(p.emoji != null) p.emoji = String(p.emoji).slice(0,8);
    if(!['none','gold','fire','rainbow','diamond'].includes(p.frame)) p.frame = 'none';
    p.color = num(p.color); p.bonus = num(p.bonus); p.claims = num(p.claims);
    p.name = String(p.name||'').slice(0,18); p.bio = String(p.bio||'').slice(0,40);
  } else delete meta.profile;
}
function ensureMeta(){
  sanitizeData();
  if(!meta.days || typeof meta.days !== 'object') meta.days = {};
  if(!meta.favs || typeof meta.favs !== 'object') meta.favs = {};
  if(!Array.isArray(meta.mistakes)) meta.mistakes = [];
  meta.settings = Object.assign({}, DEFAULT_SETTINGS, meta.settings || {});
  // تنظيف الأيام القديمة (أكثر من 120 يوم)
  const keys = Object.keys(meta.days).sort();
  if(keys.length > 120) keys.slice(0, keys.length-120).forEach(k=>delete meta.days[k]);
}
ensureMeta();
