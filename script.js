/* =========================================================
   PEARL Laptop - السكربت المشترك للصفحتين
   ========================================================= */

/* ---------- 1) الإعدادات ---------- */
const CONFIG = {
  whatsapp: "963988701803",            // 0988701803 بالصيغة الدولية
  phone: "0988701803",
  facebook: "https://facebook.com",    // يمكنك وضع رابط صفحة المحل هنا
  address: "السويداء - الشارع المحوري، مقابل حلويات خضير، فوق بيت الغوفر"
};

/* ---------- 2) الأجهزة ----------
   أول 6 أجهزة تظهر في الصفحة الرئيسية، والكل يظهر في all-laptops.html
   image: مسار صورة الجهاز (مثل "images/e5470.jpg")، وإن تُرك فارغاً أو لم يوجد الملف يظهر رسم بديل
   category: study | design | gaming */
const CATEGORIES = { all:"الكل", gaming:"ألعاب", design:"تصميم ومونتاج", study:"دراسة وأعمال" };

const LAPTOPS = [
  { name:"Dell Latitude E5470", category:"study", image:"",
    summary:"جهاز أعمال متين للدراسة والمكتب",
    cpu:"Intel Core i5-6300U (الجيل السادس)", ram:"8GB DDR4", storage:"256GB SSD",
    gpu:"Intel HD Graphics 520", screen:"14 إنش Full HD (1920×1080)",
    condition:"مستعمل - بحالة ممتازة", extras:"شاحن", note:"" },
  { name:"HP ProBook 450 G2", category:"study", image:"",
    summary:"شاشة واسعة للاستخدام اليومي والدراسة",
    cpu:"Intel Core i5-5200U (الجيل الخامس)", ram:"8GB DDR3L", storage:"256GB SSD",
    gpu:"Intel HD Graphics 5500", screen:"15.6 إنش HD (1366×768)",
    condition:"مستعمل - بحالة جيدة جداً", extras:"شاحن", note:"" },
  { name:"Dell Precision 5590", category:"design", image:"",
    summary:"محطة عمل للمصممين والمهندسين والمونتاج",
    cpu:"Intel Core i7", ram:"32GB", storage:"1TB SSD NVMe",
    gpu:"NVIDIA RTX (فئة احترافية)", screen:"15.6 إنش",
    condition:"يُحدد حسب القطعة المتوفرة", extras:"شاحن",
    note:"مواصفات مبدئية، يرجى تأكيدها معنا عبر واتساب قبل الطلب." },
  { name:"Lenovo ThinkPad T480", category:"study", image:"",
    summary:"خفيف وعملي مع لوحة مفاتيح مريحة",
    cpu:"Intel Core i5-8350U (الجيل الثامن)", ram:"16GB DDR4", storage:"512GB SSD",
    gpu:"Intel UHD Graphics 620", screen:"14 إنش Full HD (1920×1080)",
    condition:"مستعمل - بحالة ممتازة", extras:"شاحن + حقيبة", note:"" },
  { name:"ASUS TUF Gaming F15", category:"gaming", image:"",
    summary:"أداء قوي للألعاب والتصميم",
    cpu:"Intel Core i5-11400H (الجيل 11)", ram:"16GB DDR4", storage:"512GB SSD NVMe",
    gpu:"NVIDIA GeForce RTX 3050 - 4GB", screen:"15.6 إنش Full HD بتردد 144Hz",
    condition:"جديد", extras:"شاحن أصلي + ماوس", note:"" },
  { name:"Dell XPS 15 9570", category:"design", image:"",
    summary:"شاشة دقيقة وأداء مناسب للتصميم والمونتاج",
    cpu:"Intel Core i7-8750H (6 أنوية)", ram:"16GB DDR4", storage:"512GB SSD NVMe",
    gpu:"NVIDIA GeForce GTX 1050 Ti - 4GB", screen:"15.6 إنش Full HD",
    condition:"مستعمل - بحالة ممتازة", extras:"شاحن أصلي", note:"" },

  { name:"Lenovo Legion 5 15", category:"gaming", image:"",
    summary:"لابتوب ألعاب بتبريد ممتاز",
    cpu:"AMD Ryzen 5 4600H", ram:"16GB DDR4", storage:"512GB SSD NVMe",
    gpu:"NVIDIA GeForce GTX 1650 Ti - 4GB", screen:"15.6 إنش Full HD بتردد 120Hz",
    condition:"مستعمل - بحالة ممتازة", extras:"شاحن أصلي", note:"" },
  { name:"HP Victus 16", category:"gaming", image:"",
    summary:"ألعاب وتصميم بشاشة كبيرة",
    cpu:"Intel Core i5-11400H", ram:"16GB DDR4", storage:"512GB SSD NVMe",
    gpu:"NVIDIA GeForce RTX 3050 - 4GB", screen:"16.1 إنش Full HD بتردد 144Hz",
    condition:"جديد", extras:"شاحن أصلي + حقيبة", note:"" },
  { name:"HP ZBook Studio G5", category:"design", image:"",
    summary:"محطة عمل نحيفة للتصميم ثلاثي الأبعاد",
    cpu:"Intel Core i7-8850H", ram:"32GB DDR4", storage:"512GB SSD NVMe",
    gpu:"NVIDIA Quadro P1000 - 4GB", screen:"15.6 إنش Full HD",
    condition:"مستعمل - بحالة جيدة جداً", extras:"شاحن أصلي", note:"" },
  { name:"HP EliteBook 840 G5", category:"study", image:"",
    summary:"نحيف وأنيق لرجال الأعمال والطلاب",
    cpu:"Intel Core i5-8350U", ram:"16GB DDR4", storage:"256GB SSD NVMe",
    gpu:"Intel UHD Graphics 620", screen:"14 إنش Full HD",
    condition:"مستعمل - بحالة ممتازة", extras:"شاحن", note:"" },
  { name:"Dell Latitude 7490", category:"study", image:"",
    summary:"خفيف الوزن وبطارية جيدة للتنقل",
    cpu:"Intel Core i7-8650U", ram:"16GB DDR4", storage:"512GB SSD NVMe",
    gpu:"Intel UHD Graphics 620", screen:"14 إنش Full HD",
    condition:"مستعمل - بحالة ممتازة", extras:"شاحن", note:"" },
  { name:"Acer Aspire 5 A515", category:"study", image:"",
    summary:"اقتصادي وسريع للدراسة والمهام اليومية",
    cpu:"Intel Core i5-1135G7 (الجيل 11)", ram:"8GB DDR4", storage:"512GB SSD NVMe",
    gpu:"Intel Iris Xe Graphics", screen:"15.6 إنش Full HD",
    condition:"جديد", extras:"شاحن أصلي", note:"" }
];

const ACCESSORIES = [
  { name:"حقائب لابتوب", desc:"حقائب يد وظهر بمقاسات متعددة تحمي جهازك.",
    icon:'<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M9 8V5h6v3M3 13h18"/>' },
  { name:"شواحن أصلية", desc:"شواحن أصلية مناسبة لمختلف أنواع الأجهزة.",
    icon:'<path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4"/>' },
  { name:"ماوسات", desc:"ماوسات سلكية ولاسلكية للعمل والألعاب.",
    icon:'<rect x="6" y="3" width="12" height="18" rx="6"/><path d="M12 7v4"/>' },
  { name:"فلاشات", desc:"ذواكر فلاش بسعات متنوعة لحفظ ونقل ملفاتك.",
    icon:'<rect x="7" y="9" width="10" height="12" rx="2"/><path d="M9 9V3h6v6M11 6h.01M13 6h.01"/>' }
];

/* ---------- عروض الكريسماس والأعياد ----------
   base: اسم جهاز موجود في LAPTOPS تماماً (تؤخذ منه المواصفات)
   oldPrice / newPrice: الأسعار (أرقام) - الأسعار هنا أمثلة، عدّلها
   badge: الشارة الذهبية على البطاقة | gift: الهدية (تُضاف إلى الملحقات) */
const OFFER_CURRENCY = "$";
const OFFERS = [
  { base:"Lenovo ThinkPad T480", oldPrice:320, newPrice:270,
    badge:"خصم خاص + حقيبة وماوس هدية", gift:"حقيبة وماوس هدية" },
  { base:"ASUS TUF Gaming F15", oldPrice:850, newPrice:760,
    badge:"خصم العيد + ماوس ألعاب هدية", gift:"ماوس ألعاب هدية" },
  { base:"Dell XPS 15 9570", oldPrice:620, newPrice:540,
    badge:"خصم خاص + حقيبة وماوس هدية", gift:"حقيبة وماوس هدية" }
].map(o => {
  const b = LAPTOPS.find(l => l.name === o.base) ||
    { name:o.base, category:"study", image:"", summary:"", cpu:"-", ram:"-", storage:"-", gpu:"-", screen:"-", condition:"-", extras:"" };
  return { ...b, ...o,
    title: `عرض الكريسماس - ${b.name}`,
    extras: [b.extras, o.gift].filter(Boolean).join(" + "),
    note: "عرض لفترة محدودة وحتى نفاد الكمية. الأسعار قابلة للتأكيد عبر واتساب." };
});

// احذف أي خدمة لا يقدمها المركز أو أضف غيرها
const SERVICES = [
  { icon:"🔍", name:"فحص وتشخيص الأعطال", desc:"تحديد سبب المشكلة قبل البدء بالإصلاح." },
  { icon:"🖥️", name:"تبديل الشاشات", desc:"استبدال الشاشات المكسورة أو المتضررة." },
  { icon:"⚡", name:"ترقية الرام والهارد", desc:"تسريع جهازك بتركيب SSD وزيادة الذاكرة." },
  { icon:"🌀", name:"تنظيف وتبريد", desc:"تنظيف المراوح وتغيير المعجون الحراري." },
  { icon:"💿", name:"أنظمة وبرامج", desc:"تثبيت أنظمة التشغيل والتعريفات والبرامج." },
  { icon:"🔋", name:"بطاريات ولوحات مفاتيح", desc:"تبديل البطاريات ولوحات المفاتيح ومداخل الشحن." }
];

/* ---------- 3) أدوات ---------- */
const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const waLink = msg => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
const priceMsg = name => `مرحباً مركز اللؤلؤة، أود السؤال عن سعر اللابتوب: ${name}\nهل هو متوفر حالياً؟`;
const waIcon = '<svg><use href="#i-wa"/></svg>';
const money = n => `<bdi class="en">${n}${OFFER_CURRENCY}</bdi>`;
const offPct = o => Math.round((1 - o.newPrice / o.oldPrice) * 100);
const offerMsg = o => `مرحباً مركز اللؤلؤة، أريد الاستفادة من ${o.title}\nالسعر بعد الخصم: ${o.newPrice}${OFFER_CURRENCY} (بدل ${o.oldPrice}${OFFER_CURRENCY})\n${o.gift ? "مع " + o.gift + "\n" : ""}هل العرض ما زال متوفراً؟`;
const msgFor = (l, kind) => kind === "o" ? offerMsg(l) : priceMsg(l.name);

/* الأيقونات والتدرجات المشتركة */
document.body.insertAdjacentHTML("afterbegin", `
<svg xmlns="http://www.w3.org/2000/svg" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true">
  <defs>
    <linearGradient id="metal" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#d7d7dc"/><stop offset="1" stop-color="#4a4a52"/></linearGradient>
    <radialGradient id="glowR" cx=".5" cy=".5" r=".6"><stop stop-color="#ff1e27" stop-opacity=".9"/><stop offset="1" stop-color="#ff1e27" stop-opacity="0"/></radialGradient>
  </defs>
  <symbol id="i-wa" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" d="M12 2.8a9.2 9.2 0 0 0-7.9 13.9L2.8 21.2l4.6-1.2A9.2 9.2 0 1 0 12 2.8Z"/><path fill="currentColor" d="M8.6 7.3c.4 0 .6 0 .8.5l.9 2.1c.1.3 0 .5-.2.8l-.6.7c.9 1.7 2.2 2.9 4 3.7l.7-.9c.2-.3.5-.3.8-.2l2 1c.3.1.4.3.4.5 0 1.1-.9 2.1-2 2.2-1.2.2-3.2-.2-5.5-2.1-2.1-1.9-3.1-3.7-3-5.2.1-1.5 1.1-3.1 1.7-3.1Z"/></symbol>
  <symbol id="i-fb" viewBox="0 0 24 24"><path fill="currentColor" d="M14 22v-8h3l.5-3.5H14V8.3c0-1 .4-1.8 1.9-1.8h1.8V3.3S16.3 3 15 3c-2.8 0-4.5 1.7-4.5 4.7v2.8h-3V14h3v8Z"/></symbol>
  <symbol id="i-pin" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.8" d="M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5" fill="currentColor"/></symbol>
  <symbol id="i-copy" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></g></symbol>
  <symbol id="i-phone" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/></symbol>
</svg>`);

/* رسم بديل للجهاز (يظهر عند عدم وجود صورة) */
function laptopSVG(cat){
  const scenes = {
    gaming:`<circle cx="160" cy="84" r="46" fill="url(#glowR)"/><path d="M78 118l34-34 30 20 38-44 34 34 22-14" fill="none" stroke="#ff1e27" stroke-width="3.5" stroke-linejoin="round"/><circle cx="160" cy="84" r="7" fill="#fff"/>`,
    design:`<rect x="82" y="44" width="30" height="82" rx="4" fill="#e50914"/><rect x="122" y="66" width="30" height="60" rx="4" fill="#fff"/><rect x="162" y="52" width="30" height="74" rx="4" fill="#8b8b94"/><circle cx="224" cy="68" r="17" fill="none" stroke="#ff1e27" stroke-width="5"/><rect x="204" y="100" width="40" height="8" rx="4" fill="#ff1e27"/>`,
    study:`<rect x="80" y="36" width="160" height="12" rx="3" fill="#e50914"/><rect x="80" y="62" width="120" height="7" rx="3" fill="#fff" opacity=".85"/><rect x="80" y="80" width="150" height="7" rx="3" fill="#8b8b94"/><rect x="80" y="98" width="100" height="7" rx="3" fill="#8b8b94"/><rect x="80" y="116" width="135" height="7" rx="3" fill="#8b8b94"/>`
  };
  const led = cat === "gaming" ? `<rect x="40" y="178" width="240" height="2.5" rx="1.2" fill="#ff1e27"/>` : "";
  return `<svg class="laptop" viewBox="0 0 320 200" aria-hidden="true">
    <rect x="48" y="12" width="224" height="150" rx="10" fill="url(#metal)"/>
    <rect x="55" y="19" width="210" height="136" rx="5" fill="#0b0b0e"/>
    ${scenes[cat] || scenes.study}
    <path d="M18 162h284l-8 13c-2 3-5 5-9 5H35c-4 0-7-2-9-5Z" fill="url(#metal)"/>
    <rect x="132" y="162" width="56" height="5" rx="2.5" fill="#3b3b42"/>${led}
  </svg>`;
}

function thumb(l){
  const art = laptopSVG(l.category);
  if(!l.image) return art;
  const holder = document.createElement("div");
  holder.innerHTML = `<img class="photo" src="${esc(l.image)}" alt="${esc(l.name)}" loading="lazy" onerror="this.outerHTML=window.__art('${l.category}')">`;
  return holder.innerHTML;
}
window.__art = laptopSVG;

/* ---------- 4) الشعار ---------- */
$$(".brand-logo, .logo-img").forEach(img => {
  const fail = () => {
    if(img.classList.contains("logo-img")) img.closest(".logo-wrap").classList.add("no-logo");
    img.style.display = "none";
  };
  img.addEventListener("error", fail);
  if(img.complete && img.naturalWidth === 0) fail();
});

/* ---------- 5) بطاقات الأجهزة ---------- */
const page = document.body.dataset.page;
const gridEl = $("#grid");
let activeCat = "all";

function cardHTML(l, i, kind = "l"){
  const o = kind === "o";
  return `
  <article class="card${o ? " offer" : ""}" data-i="${i}" data-kind="${kind}">
    <div class="thumb">
      <span class="tag">${esc(CATEGORIES[l.category] || "")}</span>
      ${o ? `<span class="off" aria-label="خصم ${offPct(l)} بالمئة">-${offPct(l)}%</span>` : ""}
      ${thumb(l)}
      ${o ? `<span class="ribbon">🎁 ${esc(l.badge)}</span>` : ""}
    </div>
    <div class="card-body">
      <h3><bdi>${esc(l.name)}</bdi></h3>
      ${o ? `<div class="price-row"><span class="new">${money(l.newPrice)}</span><s class="old">${money(l.oldPrice)}</s></div>` : ""}
      <ul class="specs">
        <li>المعالج <b><bdi>${esc(l.cpu)}</bdi></b></li>
        <li>الرام <b><bdi>${esc(l.ram)}</bdi></b></li>
        <li>الهارد <b><bdi>${esc(l.storage)}</bdi></b></li>
      </ul>
      <div class="card-actions">
        <button class="btn btn-outline" type="button" aria-label="تفاصيل ${esc(l.name)}">التفاصيل</button>
        <a class="btn btn-wa" target="_blank" rel="noopener" href="${esc(waLink(msgFor(l, kind)))}">${waIcon} ${o ? "اطلب العرض عبر واتساب" : "اطلب الآن عبر واتساب"}</a>
      </div>
    </div>
  </article>`;
}

function renderLaptops(){
  if(!gridEl) return;
  if(page === "home"){
    gridEl.innerHTML = LAPTOPS.slice(0,6).map(cardHTML).join("");
    return;
  }
  const q = ($("#search")?.value || "").trim().toLowerCase();
  const list = LAPTOPS.map((l,i) => ({l,i})).filter(({l}) =>
    (activeCat === "all" || l.category === activeCat) &&
    [l.name,l.cpu,l.ram,l.storage,l.gpu,l.screen,l.summary].join(" ").toLowerCase().includes(q));
  gridEl.innerHTML = list.map(({l,i}) => cardHTML(l,i)).join("");
  $("#empty").hidden = list.length > 0;
  $("#count").textContent = `عدد الأجهزة المعروضة: ${list.length}`;
}

const offersEl = $("#offersGrid");
if(offersEl){
  try { offersEl.innerHTML = OFFERS.map((o,i) => cardHTML(o, i, "o")).join(""); }
  catch(err){ console.error(err); }
}

try { renderLaptops(); }
catch(err){ console.error(err); if(gridEl) gridEl.innerHTML = '<p class="empty">تعذّر تحميل الأجهزة، حدّث الصفحة.</p>'; }

if($("#chips")){
  $("#chips").innerHTML = Object.entries(CATEGORIES).map(([k,v]) =>
    `<button class="chip${k==="all"?" active":""}" data-cat="${k}" aria-pressed="${k==="all"}">${v}</button>`).join("");
  const setCat = cat => {
    activeCat = CATEGORIES[cat] ? cat : "all";
    $$(".chip").forEach(c => { const on = c.dataset.cat === activeCat; c.classList.toggle("active", on); c.setAttribute("aria-pressed", on); });
    renderLaptops();
  };
  $("#chips").addEventListener("click", e => { const c = e.target.closest(".chip"); if(c) setCat(c.dataset.cat); });
  $("#search")?.addEventListener("input", renderLaptops);
  setCat(location.hash.slice(1));   // مثال: all-laptops.html#gaming
}

/* ---------- 6) النافذة المنبثقة ---------- */
const overlay = $("#overlay");
let lastFocus = null;

function openModal(l, opener, kind = "l"){
  lastFocus = opener;
  const o = kind === "o";
  const pb = $("#mPrice");
  if(pb){
    pb.hidden = !o;
    pb.innerHTML = o ? `<span class="new">${money(l.newPrice)}</span> <s class="old">${money(l.oldPrice)}</s> <span class="off-pill">خصم ${offPct(l)}%</span><div class="gift">🎁 ${esc(l.badge)}</div>` : "";
  }
  if($("#mWaText")) $("#mWaText").textContent = o ? "اطلب العرض عبر واتساب" : "اسأل عن السعر عبر واتساب";
  $("#mTitle").textContent = l.name;
  $("#mSummary").textContent = l.summary;
  $("#mThumb").innerHTML = thumb(l);
  $("#mNote").textContent = l.note;
  $("#mNote").hidden = !l.note;
  const rows = [["المعالج",l.cpu],["الرام",l.ram],["الهارد",l.storage],["كرت الشاشة",l.gpu],["الشاشة",l.screen],["الحالة",l.condition],["الملحقات",l.extras]];
  $("#mSpecs").innerHTML = rows.map(([k,v]) => `<div class="row"><dt>${k}</dt><dd><bdi>${esc(v)}</bdi></dd></div>`).join("");
  $("#mWa").href = waLink(msgFor(l, kind));
  overlay.classList.add("open");
  overlay.setAttribute("aria-hidden","false");
  document.body.classList.add("locked");
  $("#modal").scrollTop = 0;
  setTimeout(() => $("#close").focus(), 60);
}
function closeModal(){
  overlay.classList.remove("open");
  overlay.setAttribute("aria-hidden","true");
  document.body.classList.remove("locked");
  if(lastFocus) lastFocus.focus({preventScroll:true});
}
[gridEl, offersEl].forEach(g => g?.addEventListener("click", e => {
  if(e.target.closest("a")) return;   // زر واتساب لا يفتح النافذة
  const card = e.target.closest(".card");
  if(!card) return;
  const kind = card.dataset.kind;
  openModal((kind === "o" ? OFFERS : LAPTOPS)[card.dataset.i], card.querySelector("button"), kind);
}));
$("#close")?.addEventListener("click", closeModal);
overlay?.addEventListener("click", e => { if(e.target === overlay) closeModal(); });

/* ---------- 7) الإكسسوارات والخدمات (الصفحة الرئيسية) ---------- */
if($("#accList")){
  $("#accList").innerHTML = ACCESSORIES.map(a => `
    <div class="item">
      <div class="icon"><svg viewBox="0 0 24 24">${a.icon}</svg></div>
      <h3>${a.name}</h3>
      <p>${a.desc}</p>
      <a class="btn btn-outline" target="_blank" rel="noopener" href="${esc(waLink(`مرحباً مركز اللؤلؤة، أود السؤال عن سعر وتوفر: ${a.name}`))}">${waIcon} اسأل عن السعر</a>
    </div>`).join("");
}
if($("#srvList")){
  $("#srvList").innerHTML = SERVICES.map(s => `
    <div class="service">
      <i>${s.icon}</i><h3>${s.name}</h3><p>${s.desc}</p>
      <a class="btn btn-wa" target="_blank" rel="noopener" href="${esc(waLink(`مرحباً مركز اللؤلؤة، أحتاج خدمة: ${s.name}\nأرجو التواصل معي لتحديد موعد وتكلفة الصيانة.`))}">${waIcon} اطلب الخدمة عبر واتساب</a>
    </div>`).join("");
  $("#srvSelect").innerHTML = SERVICES.map(s => `<option>${s.name}</option>`).join("") + "<option>خدمة أخرى</option>";
}
$("#form")?.addEventListener("submit", e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(e.target));
  const msg = `مرحباً مركز اللؤلؤة، طلب صيانة:\nالاسم: ${d.name}\nالجهاز: ${d.device}\nالخدمة: ${d.service}\nالمشكلة: ${d.issue}`;
  const url = waLink(msg);
  const w = window.open(url, "_blank");
  if(w) w.opener = null; else location.href = url;
});

/* ---------- 8) الروابط العامة ---------- */
function external(a, url){ a.href = url; a.target = "_blank"; a.rel = "noopener"; }
$$("[data-wa]").forEach(a => external(a, waLink(a.dataset.wa)));
$$("[data-fb]").forEach(a => external(a, CONFIG.facebook));
$$("[data-map]").forEach(a => external(a, "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("الشارع المحوري، السويداء، سوريا")));
$$("[data-tel]").forEach(a => { a.href = "tel:" + CONFIG.phone; });
$$("[data-phone]").forEach(el => { el.textContent = CONFIG.phone; });
$$("[data-address]").forEach(el => { el.textContent = CONFIG.address; });
$$("[data-year]").forEach(el => { el.textContent = new Date().getFullYear(); });

/* ---------- 9) القوائم والتمرير ---------- */
const header = $("#header"), burger = $("#burger"), dropdown = $("#dropdown"), dropBtn = $("#dropBtn");
function setNav(open){
  header.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", open);
  burger.setAttribute("aria-label", open ? "إغلاق القائمة" : "فتح القائمة");
}
function setDrop(open){ dropdown.classList.toggle("open", open); dropBtn.setAttribute("aria-expanded", open); }
burger.addEventListener("click", () => { setDrop(false); setNav(!header.classList.contains("open")); });
dropBtn.addEventListener("click", () => { setNav(false); setDrop(!dropdown.classList.contains("open")); });
$("#links").addEventListener("click", e => { if(e.target.closest("a")) setNav(false); });
$("#contactMenu").addEventListener("click", e => { if(e.target.closest("a")) setDrop(false); });
document.addEventListener("click", e => {
  if(!dropdown.contains(e.target)) setDrop(false);
  if(!header.contains(e.target)) setNav(false);
});

$("#copyAddr").addEventListener("click", async e => {
  const label = e.currentTarget.querySelector("span");
  let ok = false;
  try { await navigator.clipboard.writeText(CONFIG.address); ok = true; }
  catch {
    const t = document.createElement("textarea");
    t.value = CONFIG.address; document.body.appendChild(t); t.select();
    try { ok = document.execCommand("copy"); } catch {}
    t.remove();
  }
  label.textContent = ok ? "تم النسخ ✓" : "تعذّر النسخ";
  setTimeout(() => label.textContent = "نسخ العنوان", 2000);
});

document.addEventListener("keydown", e => {
  if(e.key === "Escape"){
    if(overlay?.classList.contains("open")) closeModal();
    setNav(false); setDrop(false);
  }
  if(e.key === "Tab" && overlay?.classList.contains("open")){
    const f = [...$("#modal").querySelectorAll("a[href],button")];
    const first = f[0], last = f[f.length-1];
    if(!$("#modal").contains(document.activeElement)){ e.preventDefault(); first.focus(); }
    else if(e.shiftKey && document.activeElement === first){ e.preventDefault(); last.focus(); }
    else if(!e.shiftKey && document.activeElement === last){ e.preventDefault(); first.focus(); }
  }
});

const spy = page === "home" ? ["home","offers","laptops","accessories","services","contact"].map(id => document.getElementById(id)).filter(Boolean) : [];
function onScroll(){
  header.classList.toggle("scrolled", scrollY > 20);
  $("#toTop").classList.toggle("show", scrollY > 500);
  if(!spy.length) return;
  let current = "home";
  spy.forEach(s => { if(s.getBoundingClientRect().top <= 140) current = s.id; });
  if(innerHeight + scrollY >= document.documentElement.scrollHeight - 4) current = "contact";
  $$(".links a").forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + current));
}
addEventListener("scroll", onScroll, {passive:true});
onScroll();
$("#toTop").addEventListener("click", () => scrollTo({top:0, behavior:"smooth"}));

/* ---------- 10) تساقط الثلج (خفيف ولا يعيق النقر) ---------- */
(function snow(){
  if(matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const KEY = "pearl-snow";
  let on = true;
  try { on = localStorage.getItem(KEY) !== "off"; } catch {}

  const canvas = document.createElement("canvas");
  canvas.className = "snow-canvas";
  canvas.setAttribute("aria-hidden", "true");
  document.body.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  if(!ctx) return;

  const btn = document.createElement("button");
  btn.className = "snow-toggle";
  btn.type = "button";
  btn.textContent = "❄";
  document.body.appendChild(btn);

  let W = 0, H = 0, flakes = [], raf = 0;
  function resize(){
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.min(80, Math.round(W / 18));
    while(flakes.length < n) flakes.push(make(true));
    flakes.length = n;
  }
  function make(anywhere){
    return { x:Math.random()*W, y:anywhere ? Math.random()*H : -8,
             r:1+Math.random()*2.4, vy:.35+Math.random()*.9,
             ph:Math.random()*6.28, a:.3+Math.random()*.5 };
  }
  function frame(){
    ctx.clearRect(0, 0, W, H);
    for(const f of flakes){
      f.y += f.vy; f.ph += .012;
      f.x += Math.sin(f.ph) * .35;
      if(f.y > H + 6){ Object.assign(f, make(false)); }
      ctx.beginPath();
      ctx.fillStyle = `rgba(255,255,255,${f.a})`;
      ctx.arc(f.x, f.y, f.r, 0, 6.283);
      ctx.fill();
    }
    raf = requestAnimationFrame(frame);
  }
  function apply(){
    btn.setAttribute("aria-pressed", on);
    btn.setAttribute("aria-label", on ? "إيقاف تساقط الثلج" : "تشغيل تساقط الثلج");
    btn.title = btn.getAttribute("aria-label");
    btn.classList.toggle("is-off", !on);
    cancelAnimationFrame(raf);
    if(on && !document.hidden) raf = requestAnimationFrame(frame);
    else ctx.clearRect(0, 0, W, H);
  }
  btn.addEventListener("click", () => {
    on = !on;
    try { localStorage.setItem(KEY, on ? "on" : "off"); } catch {}
    apply();
  });
  document.addEventListener("visibilitychange", apply);
  addEventListener("resize", resize);
  resize(); apply();
})();
