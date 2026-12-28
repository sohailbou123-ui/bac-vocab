/* Jib El BAC — المطابقة: أقسام الكلام، الإجابات المقبولة، التسامح مع الأخطاء الإملائية */

// ============================================================
//  PART OF SPEECH (kept from v1) + French helpers
// ============================================================
function getPOS(term){ return getPOS_en(term); }

function frNorm(s){
  return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'')
    .replace(/[’‘`´]/g,"'").replace(/œ/g,'oe').replace(/[-_]/g,' ').replace(/\s+/g,' ').trim();
}
function stripArticle(s){ return s.replace(/^(le |la |les |l'|l |un |une |des |du )/,'').trim(); }

// الإجابات المقبولة: كل الكلمات التي لها نفس المعنى العربي في نفس اللغة (مثل "القضية الجزائرية" × 3)
// 🏺 مرادفات وحدة الحضارات القديمة (تُدمج مع SYNONYMS)
const CIV_SYN = {"ancient": ["old", "antique", "archaic"], "civilization": ["advanced society", "organized society"], "culture": ["customs", "traditions", "heritage"], "settlement": ["colony", "community", "outpost"], "society": ["community", "social order", "public"], "population": ["inhabitants", "residents", "citizens"], "state": ["government", "nation", "country", "authorities"], "religion": ["faith", "belief", "worship"], "migrate": ["move", "relocate", "emigrate", "resettle"], "village": ["hamlet", "small town"], "god": ["deity", "goddess", "divine being"], "nomad": ["wanderer", "roamer", "bedouin"], "archaeologist": ["excavator"], "ancestors": ["forefathers", "forebears", "predecessors"], "timeline": ["chronology", "time line", "sequence of events"], "trade": ["commerce", "exchange", "dealing"], "trade routes": ["trade paths", "commercial routes", "trade roads"], "fertile": ["productive", "fruitful", "rich", "lush"], "economy": ["finances", "wealth", "market system"], "agriculture": ["cultivation", "husbandry", "farming"], "farming": ["agriculture", "cultivation", "tilling"], "farmer": ["peasant", "grower", "cultivator"], "crops": ["harvest", "produce", "yield"], "livestock": ["cattle", "farm animals", "herd"], "goods": ["merchandise", "products", "wares", "commodities"], "hieroglyphics": ["hieroglyphs", "picture writing", "sacred writing"], "clay tablets": ["cuneiform tablets", "clay slabs"], "hunter": ["huntsman", "tracker", "trapper"], "merchant": ["trader", "dealer", "tradesman"], "market": ["bazaar", "marketplace", "souk"], "import": ["bring in", "buy from abroad"], "export": ["send abroad", "ship out", "sell abroad"], "taxes": ["duties", "levies", "tributes", "tolls"], "landform": ["land feature", "geographical feature"], "continent": ["landmass"], "coast": ["coastline", "shore", "seaside"], "peninsula": ["cape", "promontory"], "plateau": ["tableland", "highland", "upland", "high plain"], "climate": ["weather conditions", "weather pattern"], "tropical": ["equatorial", "hot and humid"], "temperature": ["heat level", "degrees"], "location": ["place", "position", "site", "spot"], "map": ["chart", "plan", "atlas"], "military": ["armed forces", "defense forces"], "kingdom": ["realm", "domain", "royal land"], "empire": ["dominion", "imperial state", "realm"], "ruler": ["governor", "leader", "sovereign", "monarch"], "republic": ["democratic state", "elected government"], "monarchy": ["kingship", "royal rule", "crown"], "dictator": ["tyrant", "autocrat", "despot"], "war": ["warfare", "combat", "fighting", "hostilities"], "conflict": ["clash", "struggle", "dispute"], "dictatorship": ["autocracy", "despotism", "totalitarian rule"], "aristocracy": ["nobility", "upper class", "elite", "gentry"], "alliance": ["union", "coalition", "pact", "partnership", "ally"], "architecture": ["building design", "structural design"], "arts": ["fine arts", "creative works", "crafts"], "philosophy": ["love of wisdom", "thought"], "sculpture": ["statue", "carving", "figure"], "sacred": ["holy", "divine", "blessed", "hallowed"], "priests": ["clergy", "religious leaders", "clerics"], "church": ["chapel", "cathedral", "house of worship"], "temple": ["shrine", "sanctuary", "place of worship"], "pharaoh": ["egyptian king", "king of egypt", "ruler of egypt"], "tomb": ["grave", "burial chamber", "mausoleum", "crypt"], "bury": ["inter", "entomb", "lay to rest"], "army": ["troops", "military force", "forces"], "enemy": ["foe", "opponent", "adversary", "rival"], "tyranny": ["oppression", "despotism", "cruel rule"], "vandalism": ["destruction", "damage", "defacement", "vandal"], "epic": ["saga", "heroic poem", "long poem"], "tragedy": ["disaster", "catastrophe", "calamity", "misfortune"], "legend": ["myth", "tale", "folklore", "fable"], "gladiator": ["arena fighter", "fighter", "warrior"], "civil war": ["internal war", "war within a country", "domestic conflict"], "independence": ["freedom", "liberty", "self-rule", "sovereignty"], "soldiers": ["troops", "warriors", "fighters", "servicemen"], "defence": ["defense", "protection", "guard", "security"], "weapons": ["arms", "armaments", "arsenal"], "battle": ["fight", "combat", "clash", "engagement"], "scribes": ["writers", "clerks", "copyists", "secretaries"], "engraving": ["carving", "inscription", "etching", "relief"], "literature": ["writings", "written works", "books"], "building": ["construction", "structure"], "nobles": ["aristocrats", "lords", "gentry", "nobility"], "throne": ["royal seat", "seat of power"], "prose": ["ordinary writing", "non-poetic writing"]};
Object.keys(CIV_SYN).forEach(k=>{ SYNONYMS[k] = [...new Set([...(SYNONYMS[k]||[]), ...CIV_SYN[k]])]; });
const FR_SYN = {
  "courageux": ["brave", "vaillant", "intrépide"],
  "la guerre": ["le conflit", "les hostilités"],
  "les massacres": ["les tueries", "les carnages"],
  "les événements": ["les faits"],
  "les leaders": ["les chefs"],
  "la grève": ["le débrayage", "l'arrêt de travail"],
  "un accrochage": ["un affrontement", "une escarmouche", "un heurt"],
  "le récit": ["l'histoire", "la narration"],
  "le chef": ["le dirigeant", "le commandant", "le leader"],
  "les parachutistes": ["les paras"],
  "une patrouille": ["une ronde"],
  "les négociations": ["les pourparlers", "les tractations"],
  "provisoire": ["temporaire", "transitoire"],
  "des témoignages": ["les témoignages"],
  "la torture": ["les sévices", "les tortures"],
  "les manifestations": ["les protestations", "les défilés"],
  "condamné à mort": ["condamné à la peine capitale"],
  "fusillé": ["exécuté", "passé par les armes"],
  "la patrie": ["la terre natale"],
  "les crimes": ["les forfaits"],
  "les installations": ["les infrastructures", "les équipements"],
  "la lutte": ["le combat"],
  "la mémoire": ["le souvenir"],
  "un référendum": ["une consultation populaire", "un plébiscite"],
  "tribunal militaire": ["cour martiale"],
  "les dirigeants": ["les responsables"],
  "les politiciens": ["les hommes politiques"],
  "les moudjahidines": ["les moudjahidin", "les moujahidines", "les moudjahid"],
  "les martyrs": ["les chouhada"]
};
function acceptedAnswers(term){
  const set = new Set();
  if(term.lang === 'fr'){
    (ALL_BY_LANG.fr||[]).forEach(t=>{
      if(t.ar.trim() === term.ar.trim()){ const n = frNorm(t.en); set.add(n); set.add(stripArticle(n)); }
    });
    (FR_SYN[term.en.toLowerCase()] || []).forEach(x=>{ const n = frNorm(x); set.add(n); set.add(stripArticle(n)); });
    return set;
  }
  (ALL_BY_LANG.en||[]).forEach(t=>{
    if(t.ar.trim() === term.ar.trim()) set.add(norm(t.en));
  });
  set.add(norm(term.en));
  (SYNONYMS[term.en.toLowerCase()] || []).forEach(s=>set.add(norm(s)));
  return set;
}
let LAST_NEAR = null;
function usNorm(s){ return s.replace(/colour/g,'color').replace(/labour/g,'labor').replace(/flavour/g,'flavor').replace(/humour/g,'humor').replace(/favour/g,'favor').replace(/behaviour/g,'behavior').replace(/(\w)isation\b/g,'$1ization').replace(/(\w)ising\b/g,'$1izing').replace(/(\w)ise\b/g,'$1ize'); }
function levDist(a,b){ const m=a.length,n=b.length; if(!m) return n; if(!n) return m; let p=Array.from({length:n+1},(_,j)=>j); for(let i=1;i<=m;i++){ let c=[i]; for(let j=1;j<=n;j++) c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1)); p=c; } return p[n]; }
// تساهل: أخطاء إملائية بسيطة، مفرد/جمع، الأمريكي/البريطاني، وأداة التعريف
function isCorrectAnswer(term, input){
  LAST_NEAR = null;
  const acc = acceptedAnswers(term), isFr = term.lang === 'fr';
  if(isFr){ const n = frNorm(input); if(acc.has(n) || acc.has(stripArticle(n))) return true; }
  else if(acc.has(norm(input))) return true;
  const prep = isFr ? (x=>stripArticle(frNorm(x))) : (x=>usNorm(norm(x)).replace(/^(the|a|an) /,''));
  const x = prep(input); if(!x) return false;
  const cands = [...acc].map(prep);
  if(cands.includes(x)) return true;
  const others = new Set((ALL_BY_LANG[term.lang]||[]).filter(t=>t.ar.trim()!==term.ar.trim()).map(t=>prep(t.en)));
  if(others.has(x)) return false;
  const alts = isFr ? [x+'s', x.replace(/s$/,''), x+'x', x.replace(/x$/,'')] : [x+'s', x+'es', x.replace(/ies$/,'y'), x.replace(/es$/,''), x.replace(/s$/,'')];
  if(x.length>=3 && cands.some(c=>alts.includes(c))){ LAST_NEAR = term.en; return true; }
  const thr = x.length>=9 ? 2 : (x.length>=5 ? 1 : 0);
  if(thr && cands.some(c=>Math.abs(c.length-x.length)<=thr && levDist(c,x)<=thr)){ LAST_NEAR = term.en; return true; }
  return false;
}
// للجُمل: هل الجملة تحتوي المصطلح (حتى لو كان من عدة كلمات أو مصرّفًا)؟
function containsTerm(text, term){
  const t = norm(text).replace(/[.,!?;:"“”()]/g,' ').replace(/\s+/g,' ');
  const target = norm(term.en);
  if(t.includes(target)) return true;
  if((SYNONYMS[term.en.toLowerCase()]||[]).some(s=>t.includes(norm(s)))) return true;
  if(!target.includes(' ') && target.length >= 5){
    const stem = target.slice(0, Math.max(4, target.length-2));
    return t.split(' ').some(w=>w.startsWith(stem));
  }
  return false;
}
