/* Jib El BAC — التقدّم: صناديق لايتنر، الإحصائيات، الأخطاء، المفضلة، كلمات اليوم، الترحيل، التصدير والاستيراد */

// ============================================================
//  PROGRESS (Leitner boxes + due dates) / DAILY STATS / MISTAKES / FAVS
// ============================================================
const BOX_DAYS = [0,0,1,3,7,14];   // الفاصل بالأيام لكل صندوق
function getUP(src){
  if(!progressData[src] || typeof progressData[src] !== 'object') progressData[src] = { words:{}, best:{} };
  if(!progressData[src].words) progressData[src].words = {};
  if(!progressData[src].best) progressData[src].best = {};
  return progressData[src];
}
function wp(t){ const u = progressData[t.src]; return (u && u.words && u.words[t.rid]) || null; }
function recordWordResult(t, correct){
  const up = getUP(t.src);
  let w = up.words[t.rid];
  if(!w) w = up.words[t.rid] = { box:1, correct:0, wrong:0 };
  const now = Date.now();
  if(correct){ w.box = Math.min(5, (w.box||1)+1); w.correct = (w.correct||0)+1; }
  else { w.box = 1; w.wrong = (w.wrong||0)+1; }
  w.last = now; w.due = now + BOX_DAYS[w.box]*86400000;
  saveProgressData();
}
function bumpDay(correct){
  const k = dayKey();
  const d = meta.days[k] || (meta.days[k] = { a:0, c:0 });
  d.a++; if(correct) d.c++;
  saveMeta();
  try{ if(femState.on && d.a === ((meta.settings && meta.settings.goal) || 20)) goalCelebrate(); }catch(e){}
}
function logMistake(t, mode, given){
  meta.mistakes.unshift({ k:t.key, t:Date.now(), m:mode, g: given ? String(given).slice(0,140) : '' });
  if(meta.mistakes.length > 300) meta.mistakes.length = 300;
  saveMeta();
}
// نقطة واحدة لتسجيل أي إجابة
function answer(t, correct, mode, given){
  recordWordResult(t, correct);
  bumpDay(correct);
  if(!correct) logMistake(t, mode, given);
}
function recordBest(set, key, pct){
  if(!set || set.virtual) return null;
  const up = getUP(set.id);
  const prev = up.best[key];
  if(prev === undefined || pct > prev) up.best[key] = pct;
  saveProgressData();
  return prev === undefined ? null : prev;
}
function isDue(t){ const w = wp(t); return !!(w && (w.due||0) <= Date.now()); }
function isNew(t){ return !wp(t); }
function isWeak(t){ const w = wp(t); return !!(w && w.wrong > 0 && (w.box <= 2 || w.wrong > w.correct)); }
function accuracyOf(t){ const w = wp(t); if(!w) return null; const n = (w.correct||0)+(w.wrong||0); return n ? Math.round((w.correct||0)/n*100) : null; }
function weakScore(t){ const w = wp(t); return (w.wrong - w.correct) + w.wrong*0.1 - (w.box||1)*0.2; }
function masteryPct(terms){
  if(!terms.length) return 0;
  let m = 0; terms.forEach(t=>{ const w = wp(t); if(w && w.box >= 4) m++; });
  return Math.round(m/terms.length*100);
}
// ترتيب ذكي: الضعيفة/المستحقة أولاً، ثم الجديدة، ثم المتقنة (غير المستحقة) في الآخر
function priority(t){
  const w = wp(t); let p;
  if(!w) p = 2.5;
  else { p = w.box; p += ((w.due||0) <= Date.now()) ? -1 : 2; }
  return p + Math.random()*0.9;
}
function smartOrder(terms){ return terms.map(t=>[priority(t), t]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]); }

// ---------- اللغة الحالية (إنجليزي / فرنسي) ----------
function curLang(){ const l = meta.settings.lang; return (l === 'en' || l === 'fr') ? l : null; }
function poolTerms(){ const l = curLang(); return l ? ALL_BY_LANG[l] : ALL_TERMS; }
function langUnitIds(){ const l = curLang(); return l === 'fr' ? ['french'] : l === 'en' ? ['review','business','safety','astronomy','feelings','civ'] : Object.keys(UNITS); }
function langBaseIds(){ return BASE_UNIT_IDS.filter(id=>!curLang() || UNITS[id].lang === curLang()); }

function isFav(key){ return !!meta.favs[key]; }
function favBtn(t){
  const on = isFav(t.key);
  return `<button type="button" class="fav-btn${on?' on':''}" data-fav="${esc(t.key)}" title="مفضلة" aria-label="مفضلة" aria-pressed="${on}">${on?'★':'☆'}</button>`;
}
function toggleFav(key){
  if(meta.favs[key]) delete meta.favs[key]; else meta.favs[key] = 1;
  saveMeta();
  const on = isFav(key);
  $$('.fav-btn').forEach(b=>{ if(b.dataset.fav === key){ b.classList.toggle('on', on); b.textContent = on ? '★' : '☆'; b.setAttribute('aria-pressed', on); } });
  renderNav();
  if(ST.view === 'review' && ST.rtab === 'favs') render();
}

function globalStats(){
  const now = Date.now();
  const POOL = poolTerms();
  const s = { total:POOL.length, seen:0, mastered:0, due:0, weak:0, newc:0, acc:null };
  let c = 0, w = 0;
  POOL.forEach(t=>{
    const p = wp(t);
    if(!p){ s.newc++; return; }
    s.seen++; if(p.box >= 4) s.mastered++; if((p.due||0) <= now) s.due++; if(isWeak(t)) s.weak++;
    c += p.correct||0; w += p.wrong||0;
  });
  if(c+w) s.acc = Math.round(c/(c+w)*100);
  return s;
}
function calcStreak(){
  let s = 0; const d = new Date();
  const has = k => meta.days[k] && meta.days[k].a > 0;
  if(!has(dayKey(d))) d.setDate(d.getDate()-1);
  while(has(dayKey(d))){ s++; d.setDate(d.getDate()-1); }
  return s;
}
function weakTerms(){ return poolTerms().filter(isWeak).sort((a,b)=>weakScore(b)-weakScore(a)); }
function dueTerms(){ return poolTerms().filter(isDue); }
function mistakeTerms(){
  const seen = new Set(), out = [];
  meta.mistakes.forEach(m=>{ if(!seen.has(m.k) && TERM_BY_KEY[m.k] && (!curLang() || TERM_BY_KEY[m.k].lang === curLang())){ seen.add(m.k); out.push(TERM_BY_KEY[m.k]); } });
  return out;
}
function favTerms(){ return Object.keys(meta.favs).map(k=>TERM_BY_KEY[k]).filter(t=>t && (!curLang() || t.lang === curLang())); }

// ---------- كلمات اليوم (ثابتة طوال اليوم) ----------
function hashStr(s){ let h = 2166136261; for(let i=0;i<s.length;i++){ h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h>>>0; }
function mulberry32(a){ return function(){ a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a>>>15, 1 | a); t = t + Math.imul(t ^ t>>>7, 61 | t) ^ t; return ((t ^ t>>>14)>>>0)/4294967296; }; }
function seededShuffle(arr, rng){ const a = [...arr]; for(let i=a.length-1;i>0;i--){ const j = Math.floor(rng()*(i+1)); [a[i],a[j]] = [a[j],a[i]]; } return a; }
function getDailyTerms(){
  const today = dayKey(), S = meta.settings;
  const d = meta.dailySet;
  if(d && d.date === today && d.n === S.daily && d.lang === (curLang() || 'all')){
    const list = d.keys.map(k=>TERM_BY_KEY[k]).filter(Boolean);
    if(list.length) return list;
  }
  const pool = poolTerms();
  const rng = mulberry32(hashStr(today + '|' + (curLang() || 'all')));
  const groups = [pool.filter(isWeak), pool.filter(t=>!isWeak(t) && isDue(t) && wp(t).box < 4), pool.filter(isNew), pool.filter(t=>!isWeak(t) && !isNew(t) && !(isDue(t) && wp(t).box < 4))];
  const picked = [];
  groups.forEach(g=>{ seededShuffle(g, rng).forEach(t=>{ if(picked.length < S.daily) picked.push(t); }); });
  meta.dailySet = { date:today, n:S.daily, lang:(curLang() || 'all'), keys:picked.map(t=>t.key) };
  saveMeta();
  return picked;
}

// ---------- ترحيل بيانات النسخة القديمة (مرة واحدة) ----------
function migrate(){
  if(meta.migrated2) return;
  const rv = progressData.review;
  if(rv && rv.words){
    Object.keys(rv.words).forEach(k=>{
      const i = k.indexOf('_'); if(i < 0) return;
      const src = k.slice(0,i), rid = k.slice(i+1);
      if(!['business','safety','astronomy','feelings','civ'].includes(src)) return;
      const up = getUP(src);
      if(!up.words[rid]) up.words[rid] = Object.assign({}, rv.words[k]);
    });
    rv.words = {};
  }
  Object.values(progressData).forEach(up=>{
    Object.values((up && up.words) || {}).forEach(w=>{
      if(w.due === undefined){ w.due = Date.now() + (BOX_DAYS[w.box||1]||0)*86400000; w.last = w.last || 0; }
    });
  });
  meta.migrated2 = true; saveProgressData(); saveMeta();
}
migrate();

// ---------- تصدير / استيراد ----------
function exportPayload(){ return JSON.stringify({ v:2, exported:new Date().toISOString(), progress:progressData, meta:meta }); }
function importPayload(text){
  let obj;
  try{ obj = JSON.parse(text); }catch(err){ return 'الكود غير صالح (ليس JSON).'; }
  if(!obj || typeof obj !== 'object' || !obj.progress || typeof obj.progress !== 'object') return 'هذا الملف ليس نسخة احتياطية من الموقع.';
  progressData = obj.progress;
  meta = (obj.meta && typeof obj.meta === 'object') ? obj.meta : {};
  meta.migrated2 = false; ensureMeta(); migrate();
  saveProgressData(); saveMeta();
  return null;
}
