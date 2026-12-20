/* متولّد من ../index.html — بحث الموقع الحالي */
function norm(s){return String(s||"").trim().replace(/ة/g,"ه").replace(/[أإآ]/g,"ا").replace(/ى/g,"ي").replace(/\s+/g," ")}
const fold = s => norm(s).toLowerCase();
/* بحث بالعربي في أسماء إنجليزي (25/11، طلبه): قاموس كلمات شائعة + مطابقة بالصوت (هيكل الحروف الساكنة: شامبو ≈ SHAMPOO) */
const AR2EN = {
  "شمس":["sunscreen","sun screen","spf","aquasun","sun kids"],"واقي":["sunscreen","sun screen","spf","aquasun","sun kids"],"مرطب":["moist","lotion","cream"],"ترطيب":["moist","lotion"],"غسول":["wash","clean","foam"],
  "صابون":["soap","bar"],"معجون":["toothpaste","tooth","paste"],"اسنان":["tooth","oral","dent"],"فرشه":["brush"],"بلسم":["conditioner"],
  "شعر":["hair","shampoo"],"جسم":["body"],"وجه":["face"],"بشره":["skin","cream","serum"],"عرق":["roll","deodorant","spray","stick"],"مزيل":["deodorant","roll","spray","stick"],
  "عطر":["perfume","mist","splash","spray"],"عطور":["perfume","mist","splash"],"حلاقه":["shav","razor","gillette","venus"],"ماكينه":["razor","gillette"],"موس":["razor","gillette"],
  "فوط":["pad","always","molped","sani","maxi"],"نسائيه":["pad","always","molped"],"مناديل":["tissue","wipes","wibes"],"حفاض":["pampers","molfix","pants","diaper","joy","sani"],"حفاضات":["pampers","molfix","pants","diaper","joy","sani"],
  "اطفال":["baby","johnson","pampers","molfix"],"طفل":["baby","johnson"],"مكياج":["makeup","lip","mascara","yolo","pretty"],"روج":["lip","lipstick"],"اظافر":["nail","acetone","polish"],
  "حشرات":["raid","insect","off"],"بعوض":["raid","insect","off"],"صبغه":["color","bigen","henna"],"حنه":["henna"],"كريم":["cream"],"سيروم":["serum"],"جل":["gel"],
  "استحمام":["shower","gel","soap"],"فازلين":["vaseline"],"قطن":["cotton"],"لاصق":["plast","plaster","glue"],"شريط":["plast","tape"],"رموش":["lash"],"عسل":["honey"]
};
const AR_BR = {
  // ماركات
  eva: "ايفا, إيفا", limitless: "ليمتلس, ليميتلس, ليمتليس", loreal: "لوريال, لوريل", roche: "روش, لاروش, لا روش", garnier: "جارنييه, جارنير, غارنييه, غارنير, جارنيه",
  vatika: "فاتيكا, فاتيكه", hero: "هيرو", signal: "سيجنال, سغنال, سجنال", vaseline: "فازلين, فاسلين", vaselline: "فازلين", sensodyne: "سنسوداين, سينسوداين, سنسودين",
  nivea: "نيفيا, نيڤيا, نيفيه", alice: "اليس, أليس", molfix: "مولفيكس, مولفكس, مولفيكيس", pampers: "بامبرز, بامبرس, بمبرز", nebula: "نيبولا, نبولا",
  dove: "دوف, داف", vichy: "فيشي, فيشى", sunsilk: "صانسيلك, سانسيلك, سنسيلك, صن سيلك", cerave: "سيرافي, سيرا في, سيرافى", beesline: "بيزلين, بي لاين, بيس لاين",
  gillette: "جيليت, جيلت, جيلات, جيليته", gillitte: "جيليت", venus: "فينوس, فيونس", dettol: "ديتول, ديتل", pantene: "بانتين, بانتن", palmers: "بالمرز, بالمرس",
  clear: "كلير, كلييير", always: "اولويز, أولويز, اوالويز, أولويز", molped: "مولبد, مولبيد, مولبيت", johnsons: "جونسون, جونسونز, جونسن", johnson: "جونسون, جونسونز", lux: "لوكس, لكس",
  mood: "مود", dabur: "دابر, دابور", isis: "ايزيس, إيزيس", capixy: "كابيكسي, كابيكسى", clary: "كلاري, كلارى", fogg: "فوج, فوجي, فوغ", axe: "اكس, أكس", rexona: "ريكسونا, ركسونا",
  zak: "زاك", lifebuoy: "لايف بوي, لايفبوي", tresemme: "تريسمي, تريسيمي", eucerin: "يوسيرين, يوسرين", bioderma: "بيوديرما, بيودرما", neutrogena: "نيتروجينا, نيوتروجينا",
  ordinary: "اورديناري, اوردينري, ذا اورديناري, اوردنري", colgate: "كولجيت, كولغيت, كلجيت", closeup: "كلوز اب, كلوزاب", parodontax: "بارودونتاكس, بارادونتاكس", veet: "فيت", yolo: "يولو",
  eveline: "ايفلين, إيفلين", sudocrem: "سودوكريم, سودكريم", cicaplast: "سيكابلاست, سيكا بلاست", effaclar: "افاكلار, إفاكلار", anthelios: "انثيليوس, أنثيليوس",
  bebelac: "ببيلاك, بيبيلاك", cerelac: "سيريلاك, سيرلاك", aptamil: "ابتاميل, أبتاميل", nestogen: "نستوجين, نيستوجين", pediasure: "بيدياشور, بيدياشيور", tempo: "تمبو, تيمبو",
  fine: "فاين", handy: "هاندي", joy: "جوي", huggies: "هاجيز, هجيز", sani: "ساني", tampax: "تامباكس, تامبكس", cantu: "كانتو", penduline: "بندولين, بنديولين",
  elvive: "الفيف, ألفيف", head: "هيد", shoulders: "شولدرز", fructis: "فركتيس, فروكتيس", vera: "فيرا", aloe: "الو, ألو, الوفيرا", argan: "ارجان, أرجان, ارجن", coconut: "جوز هند, كوكونت, كوكوناتس",
  almond: "لوز", shea: "شيا", keratin: "كيراتين", collagen: "كولاجين, كولاجن", retinol: "ريتينول", niacinamide: "نياسيناميد", hyaluronic: "هيالورونيك", glycolic: "جليكوليك",
  starville: "ستارفيل", luna: "لونا", bobana: "بوبانا", alejon: "اليجون", vacation: "فاكيشن", kolagra: "كولاجرا", babi: "بابي", qualita: "كواليتا", shaan: "شان",
  infinity: "انفينيتي", bionnex: "بيونكس", bio: "بيو", dermactive: "ديرماكتيف", fiancee: "فيانسيه, فيانسي", dear: "دير", bless: "بلس", kiki: "كيكي", vebix: "فيبكس",
  seropipe: "سيروبايب", drakon: "دراكون", amanda: "اماندا", lab: "لاب", avuva: "افوفا", sweetal: "سويتال", glamy: "جلامي", spire: "سباير", nunu: "نونو", sanosan: "سانوسان",
  sheglam: "شيجلام", hiet: "هايت", casanova: "كازانوفا", enchanteur: "انشانتور, إنشانتور", ingram: "انجرام", sensoderm: "سنسوديرم", bonita: "بونيتا", kleen: "كلين",
  cetaphil: "سيتافيل, سيتافل", bepanthen: "بيبانثين", uriage: "يورياج", frida: "فريدا", mustela: "موستيلا", wibes: "وايبس",
  wips: "وايبس", sekem: "سيكم", olay: "اولاي, أولاي", camay: "كامي, كاماي", nuxe: "نوكس", maybelline: "مايبيلين, ميبيلين", rimmel: "ريميل",
  essence: "اسنس, إسنس", catrice: "كاتريس", kiko: "كيكو", flormar: "فلورمار", pretty: "بريتي", glade: "جليد", raid: "ريد, ريـد", off: "اوف, أوف", mach: "ماك",
  // مكملات (26/11): كلمات مميزة كفاية نرد عليها بأكتر 3 مبيعاً
  omega: "اوميجا, أوميجا, اوميغا, اوميجا 3", zinc: "زنك", magnesium: "ماغنسيوم, ماجنسيوم, مغنيسيوم, ماجنيسيوم", centrum: "سنتروم, سنترم", melatonin: "ميلاتونين, ميلاتونن, ميلاتونين",
  calcium: "كالسيوم, كالسيم", iron: "حديد", biotin: "بيوتين", probiotic: "بروبيوتيك, بروبيوتك", ginseng: "جنسنج, جينسنج", collagen_: "كولاجين", d3: "د3, دي3, دي 3", b12: "ب12, بي12, بي 12",
  redoxon: "ريدوكسون", now: "ناو"
};
/* (26/11) أسماء ماركات عربي ← إنجليزي (نفس قاموس سيرفر الكومنتات) داخل بحث الموقع */
for(const [lat, ars] of Object.entries(AR_BR)){
  for(const a of ars.split(",")){
    const k = norm(a.trim()).replace(/^ال/,""); if(!k || k.includes(" ")) continue;
    (AR2EN[k] = AR2EN[k] || []).push(lat.replace(/_+$/,""));
  }
}
const ARL = {"ب":"b","ت":"t","ث":"s","ج":"j","ح":"","خ":"k","د":"t","ذ":"s","ر":"r","ز":"s","س":"s","ش":"S","ص":"s","ض":"t","ط":"t","ظ":"s","غ":"j","ف":"f","ق":"k","ك":"k","ل":"l","م":"m","ن":"n","ه":""};
function skAr(w){ let s = ""; for(const c of w) s += ARL[c] || ""; return s.replace(/(.)\1+/g,"$1"); }
function skEn(w){
  w = w.toLowerCase().replace(/[^a-z]/g,"").replace(/sh|ch/g,"S").replace(/ph/g,"f").replace(/th/g,"t").replace(/ck/g,"k").replace(/c(?=[eiy])/g,"s").replace(/c/g,"k").replace(/q/g,"k").replace(/x/g,"ks");
  return w.replace(/[aeiouywh]/g,"").replace(/v/g,"f").replace(/p/g,"b").replace(/[gj]/g,"j").replace(/d/g,"t").replace(/z/g,"s").replace(/(.)\1+/g,"$1");
}
const hasAr = w => /[ء-ي]/.test(w);
function pSk(p){
  if(!p._sk){ const ws = (p.name||"").split(/[^A-Za-z]+/).filter(Boolean).map(skEn);
    p._sk = ws.filter(Boolean); p._tails = ws.map((_,i)=>ws.slice(i).join("")); }   /* من أول أي كلمة لآخر الاسم ملزوق: لاروش = LA ROCHE */
  return p._sk; }
function skHit(s, p){
  pSk(p);
  return p._tails.some(t=>t.startsWith(s));   /* أول حرف أو اتنين كفاية: «لار» تطلع لاروش */
}
function wordHit(w, hay, p){
  if(hay.includes(w)) return true;
  if(!hasAr(w)) return false;
  const base = w.replace(/^ال/,"");
  if(base!==w && hay.includes(base)) return true;
  let alts = AR2EN[base] || AR2EN[base.replace(/ات$/,"")];
  if(!alts && base.length>=2){ const k = Object.keys(AR2EN).find(k=>k.startsWith(base)); if(k) alts = AR2EN[k]; }   /* «شام» وهو لسه بيكتب */
  if(alts && alts.some(a=>hay.includes(a))) return true;
  const s = skAr(base);
  if(!s) return true;
  return skHit(s, p);
}
/* (20/12) أسماء أدوية: من غير مطابقة بالصوت — «بانادول» كانت بتطلّع BUNDLE */
const MEDS = /^(بنادول|بانادول|بروفين|بروفن|كتافلام|كاتافلام|كونجستال|كومتركس|انتينال|اوجمنتين|فلاجيل|ديكلوفين|فولتارين|ادول|نوفالدول|بنزول|زيرتك|كلاريتين|انتودين|موتيليوم|بسكوبان|سبازمو|ريفو|اسبوسيد|كيتولاك|بريكسان|مضاد)/;
function stkHit(w, p){
  if(!p._lt){ p._low = fold(p.name); p._lt = p._low.split(/[^a-z0-9]+/).filter(Boolean); p._at = p._low.split(/[^؀-ۿ0-9]+/).filter(Boolean); }
  if(/^\d+$/.test(w)) return p._lt.includes(w) || p._at.includes(w);
  const base = w.replace(/^ال/,"");
  const alts = [w, base];
  if(hasAr(w)){
    let al = AR2EN[base] || AR2EN[base.replace(/ات$/,"")];
    if(!al && base.length>=3){ const k = Object.keys(AR2EN).find(k=>k.startsWith(base)); if(k) al = AR2EN[k]; }
    if(al) alts.push(...al);
  }
  for(const a of alts){
    if(!hasAr(a)){ if(p._lt.some(x=>x.startsWith(a)) || (a.length>3 && p._low.includes(a))) return true; }
    else if(p._at.some(x=>x.startsWith(a))) return true;
  }
  if(hasAr(w) && !AR2EN[base] && !MEDS.test(base)){ const sk = skAr(base); if(sk.length>=3){ pSk(p); return p._tails.some(t=>t===sk); } }
  return false;
}
const MILK_CODES = {"MILK-HERO-1":"25986","MILK-HERO-2":"26011","MILK-SENSE-1":"49868","MILK-SENSE-2":"49872","MILK-SENSE-3":"49867","MILK-DEFENSE-1":"30633","MILK-DEFENSE-2":"49869","MILK-DEFENSE-3":"30635","MILK-S26-1":"48972","MILK-S26-2":"64767","MILK-S26-3":"49082","MILK-BEBELAC-1":"1430","MILK-BEBELAC-2":"44692","MILK-BEBELAC-3":"52763"};
