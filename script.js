/* ===== THE VELVET BEAN — DARK LUXURY MENU-FIRST ORDERING APP =====
   100% live Supabase parity + tactile animations (embers, sliding tab bar,
   3D card tilt + cursor spotlight, fly-to-tray arc, scroll reveals, float tray). */

/* ---------- 1. MENU DATA (sample mode only) ---------- */
const SAMPLE_CATEGORIES = ["All","Coffee","Tea","Cold Drinks","Snacks","Burgers","Pizza","Desserts"];
const SAMPLE_MENU = [
  {id:1, cat:"Coffee", name:"Velvet Cappuccino", price:180, veg:true, icon:"☕", color:"#C8A46B", img:"assets/hero-espresso.jpg", desc:"Double espresso, silky steamed milk and a thick cap of foam.", long:"Our signature pour: a double shot of slow-roasted Coorg beans, steamed milk and a cocoa-dusted foam cap. Served warm to your table."},
  {id:2, cat:"Coffee", name:"Filter Kaapi", price:120, veg:true, icon:"🫖", color:"#702C35", img:"assets/pour-over-ritual.jpg", desc:"South Indian decoction with frothy milk, served in a steel tumbler.", long:"Strong chicory-blend decoction, hot frothy milk and a good pull between tumbler and dabarah. Sweet, bold and proper."},
  {id:3, cat:"Coffee", name:"Caramel Latte", price:210, veg:true, icon:"🥛", color:"#B98F4D", img:"assets/roasted-beans.jpg", desc:"Smooth latte with house-made salted caramel.", long:"Espresso, steamed milk and a ribbon of salted caramel cooked in our kitchen each morning."},
  {id:4, cat:"Tea", name:"Masala Chai", price:90, veg:true, icon:"🍵", color:"#7A3832", desc:"Ginger, cardamom and tea leaves simmered with milk.", long:"Crushed ginger, green cardamom and strong Assam leaves simmered slowly with full-cream milk."},
  {id:5, cat:"Tea", name:"Darjeeling First Flush", price:140, veg:true, icon:"🫖", color:"#C8A46B", img:"assets/pour-over-ritual.jpg", desc:"Light, floral Darjeeling brewed by the pot.", long:"A delicate pot of Darjeeling with muscatel notes. Serves two cups. Ask for honey on the side."},
  {id:6, cat:"Tea", name:"Lemon Iced Tea", price:130, veg:true, icon:"🍋", color:"#A97A42", desc:"Black tea, fresh lemon and mint over ice.", long:"Cold-brewed black tea with muddled lemon, fresh mint and a hint of jaggery syrup."},
  {id:7, cat:"Cold Drinks", name:"Smoked Espresso Tonic", price:190, veg:true, icon:"🥃", color:"#6E4E2E", img:"assets/night-elixir.jpg", desc:"Chilled double espresso layered over botanical ice and tonic.", long:"Velvety chilled espresso finished with warm aromatics and delicate crema. Crafted for slow evenings."},
  {id:8, cat:"Cold Drinks", name:"Rose Milk Soda", price:110, veg:true, icon:"🌹", color:"#702C35", desc:"Rose syrup, chilled milk and a splash of soda.", long:"A nostalgic fizzy-sweet cooler of rose syrup, cold milk and soda, topped with basil seeds."},
  {id:9, cat:"Cold Drinks", name:"Fresh Lime Soda", price:100, veg:true, icon:"🍹", color:"#9E8254", desc:"Sweet, salted or mixed. Made fizzy to order.", long:"Fresh-pressed lime, soda and your choice of sweet, salted or half-and-half. Mention it in the notes."},
  {id:10, cat:"Snacks", name:"Masala French Fries", price:150, veg:true, icon:"🍟", color:"#B58E4F", desc:"Crisp fries tossed in chaat masala, with tangy dip.", long:"Hand-cut potatoes fried twice and tossed in house chaat masala. Served with tamarind-mint dip."},
  {id:11, cat:"Snacks", name:"Paneer Tikka Sandwich", price:210, veg:true, icon:"🥪", color:"#8C5232", desc:"Grilled paneer, onion and mint chutney on toasted bread.", long:"Tandoor-style paneer, caramelised onions and green chutney pressed in buttered sourdough."},
  {id:12, cat:"Snacks", name:"Chicken Club Sandwich", price:260, veg:false, icon:"🥙", color:"#6E3436", desc:"Triple-decker with grilled chicken, egg and lettuce.", long:"Three slices of toast stacked with grilled chicken, fried egg, tomato, lettuce and mayo."},
  {id:13, cat:"Snacks", name:"Vada Pav Sliders", price:130, veg:true, icon:"🥔", color:"#594233", desc:"Three mini Mumbai-style potato fritter buns.", long:"Spiced potato fritters in soft pav with garlic chutney and a green chilli on the side."},
  {id:14, cat:"Burgers", name:"Classic Veg Burger", price:200, veg:true, icon:"🍔", color:"#9C6038", desc:"Crispy veg patty, cheddar, lettuce and house sauce.", long:"Potato-and-pea patty with a crunchy crust, melted cheddar, pickles, lettuce and our smoky house sauce."},
  {id:15, cat:"Burgers", name:"Smoky Chicken Burger", price:280, veg:false, icon:"🍔", color:"#702C35", desc:"Grilled chicken, smoked cheese and caramelised onions.", long:"Juicy grilled chicken thigh, smoked cheese, caramelised onions and chipotle mayo in a toasted brioche bun."},
  {id:16, cat:"Burgers", name:"Paneer Crunch Burger", price:230, veg:true, icon:"🍔", color:"#C8A46B", desc:"Crumb-fried paneer slab with spicy mayo.", long:"A thick slab of paneer in a golden crumb crust, with jalapeño, slaw and spicy mayo."},
  {id:17, cat:"Pizza", name:"Margherita", price:290, veg:true, icon:"🍕", color:"#A65D37", desc:"Tomato, fresh mozzarella and basil on thin crust.", long:"Hand-stretched 9-inch base, San Marzano-style tomato sauce, fresh mozzarella and basil."},
  {id:18, cat:"Pizza", name:"Farmhouse Veggie", price:340, veg:true, icon:"🍕", color:"#6A3337", desc:"Peppers, olives, mushrooms, corn and onion.", long:"Loaded with capsicum, black olives, mushrooms, sweet corn and red onion over a double layer of cheese."},
  {id:19, cat:"Pizza", name:"Pepperoni Feast", price:390, veg:false, icon:"🍕", color:"#54332A", desc:"Double pepperoni, mozzarella and chilli oil.", long:"Crisp-edged pepperoni, stretchy mozzarella and a finish of hot chilli oil."},
  {id:20, cat:"Desserts", name:"Dark Ganache Tart", price:240, veg:true, icon:"🍫", color:"#38251E", img:"assets/pastry-tart.jpg", desc:"70% cocoa sablé shell filled with glossy dark ganache.", long:"An architectural dark chocolate ganache tart finished with a delicate fleck of edible gold leaf, served on warm stoneware."},
  {id:21, cat:"Desserts", name:"Gulab Jamun Cheesecake", price:240, veg:true, icon:"🍰", color:"#9E643B", desc:"Baked cheesecake with a cardamom-syrup jamun on top.", long:"Creamy baked cheesecake on a biscuit base, crowned with a saffron gulab jamun."},
  {id:22, cat:"Desserts", name:"Cinnamon Churros", price:170, veg:true, icon:"🥖", color:"#C8A46B", desc:"Crisp churros with dark chocolate dip.", long:"Freshly fried, rolled in cinnamon sugar and served with a cup of warm dark chocolate."}
];
let CATEGORIES = SAMPLE_CATEGORIES;
let MENU = SAMPLE_MENU;
const STATUS_KEYS = ["new","preparing","ready","served"];
const ALL_STATUS_KEYS = ["pending","new","preparing","ready","served","rejected"];
const STATUSES = ["Order received","Being prepared","Ready to serve","Served"];
const TAKEAWAY_STATUSES = ["Order received","Being prepared","Ready to collect","Collected"];
const statusList = o => o.table === TAKEAWAY ? TAKEAWAY_STATUSES : STATUSES;
const orderStatusKey = o => ALL_STATUS_KEYS.includes(o.statusKey)
  ? o.statusKey
  : (STATUS_KEYS[o.status] || "new");
const statusLabel = o => {
  const k = orderStatusKey(o);
  if (k === "pending") return "Pending confirmation";
  if (k === "rejected") return "Order rejected";
  return statusList(o)[o.status] || "Order received";
};

/* ---------- 2. STATE ---------- */
let activeCat = "All";
let searchQuery = "";
let vegOnly = false;
let cart = {};
let viewId = null;

const TABLE_COUNT = 20;
const TAKEAWAY = "Takeaway";
const SAMPLE_TABLES = [TAKEAWAY, ...Array.from({length: TABLE_COUNT}, (_, i) => String(i + 1).padStart(2, "0"))];
const tableLabel = t => t === TAKEAWAY ? "Takeaway" : "Table " + t;
let availableTables = [];
let tablesLoaded = false, tablesLoading = false;
let selectedTable = "";

/* ---------- 2b. SUPABASE CONNECTION ---------- */
const LIVE = !CONFIG.USE_SAMPLE_DATA;
let sb = null;
const PROJECT_URL = String(CONFIG.SUPABASE_URL).trim().replace(/\/+$/, "").replace(/\/(rest|auth|realtime|storage|functions)\/v1.*$/i, "");
function configProblem(){
  if (typeof supabase === "undefined") return "The Supabase library did not load. Check your internet connection.";
  if (/YOUR/i.test(PROJECT_URL + CONFIG.SUPABASE_PUBLISHABLE_KEY)) return "config.js still has placeholder values. Add your Supabase URL and publishable key.";
  if (!/^https:\/\//.test(PROJECT_URL)) return "The Supabase URL in config.js should start with https://";
  return "";
}
if (LIVE && !configProblem()){
  sb = supabase.createClient(PROJECT_URL, CONFIG.SUPABASE_PUBLISHABLE_KEY,
    {auth: {persistSession: false, autoRefreshToken: false}});
}

/* ---------- 3. SMALL HELPERS ---------- */
const $ = id => document.getElementById(id);
const money = n => "₹" + n.toLocaleString("en-IN");
const byId = id => MENU.find(m => m.id === id);
const soldOut = m => m.available === false;
const cartCount = () => Object.values(cart).reduce((a, b) => a + b, 0);
const cartTotal = () => Object.entries(cart).reduce((s, [id, q]) => {
  const item = byId(+id);
  return s + (item ? item.price * q : 0);
}, 0);
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const safeColor = c => typeof c === "string" && /^#[0-9A-Fa-f]{6}$/.test(c) ? c : "#C8A46B";
const REDUCED_MOTION = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function toast(msg, ms = 2000){
  const t = $("toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("show"), ms);
}
function friendlyError(err){
  const msg = String((err && err.message) || "");
  if (err && ["22023", "54000"].includes(err.code)) return msg;
  if (!navigator.onLine || /fetch|network|load failed/i.test(msg))
    return "We couldn't reach the cafe's server. Check your connection. If you're unsure whether your order went through, please ask our staff before trying again.";
  return "Something went wrong and your order was not confirmed. Please try again, or ask our staff for help.";
}
function picHTML(item, cls = ""){
  return `<div class="pic ${cls}" style="--c:${safeColor(item.color)}">
    <i class="veg ${item.veg ? "" : "non"}" title="${item.veg ? "Vegetarian" : "Non-vegetarian"}"></i>
    <span>${esc(item.icon)}</span>${item.img ? `<img src="${esc(item.img)}" alt="${esc(item.name)}" loading="lazy" onerror="this.remove()">` : ""}${soldOut(item) ? `<b class="sold-tag">Sold out</b>` : ""}</div>`;
}

/* ---------- 3b. MOTION EFFECTS (embers, sliding tab bar, fly-to-tray, 3D tilt) ---------- */
function startEmbers(){
  const canvas = $("emberCanvas");
  if (!canvas || REDUCED_MOTION) return;
  const ctx = canvas.getContext("2d");
  let w = 0, h = 0;
  const count = 26;
  const particles = Array.from({length: count}, () => ({
    x: Math.random(), y: Math.random(),
    r: 0.7 + Math.random() * 1.9,
    vy: 0.0007 + Math.random() * 0.0018,
    vx: (Math.random() - 0.5) * 0.0006,
    phase: Math.random() * Math.PI * 2,
    alpha: 0.25 + Math.random() * 0.55
  }));
  function resize(){
    const rect = canvas.getBoundingClientRect();
    w = canvas.width = Math.max(1, Math.round(rect.width));
    h = canvas.height = Math.max(1, Math.round(rect.height));
  }
  resize();
  window.addEventListener("resize", resize, {passive: true});
  function frame(t){
    ctx.clearRect(0, 0, w, h);
    for (const p of particles){
      p.y -= p.vy;
      p.x += p.vx + Math.sin(t * 0.0012 + p.phase) * 0.00035;
      if (p.y < -0.05){ p.y = 1.05; p.x = Math.random(); }
      if (p.x < -0.05) p.x = 1.05;
      if (p.x > 1.05) p.x = -0.05;
      const glow = 0.45 + 0.55 * Math.sin(t * 0.002 + p.phase);
      const px = p.x * w, py = p.y * h;
      const grad = ctx.createRadialGradient(px, py, 0, px, py, p.r * 3.4);
      grad.addColorStop(0, `rgba(238, 210, 155, ${p.alpha * glow})`);
      grad.addColorStop(1, "rgba(200, 164, 107, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(px, py, p.r * 3.4, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

function moveTabIndicator(instant = false){
  const nav = $("tabs");
  const ind = $("tabIndicator");
  const active = nav && nav.querySelector(".tab.active");
  if (!ind || !active) return;
  if (instant) ind.style.transition = "none";
  ind.style.width = `${active.offsetWidth - 20}px`;
  ind.style.transform = `translateX(${active.offsetLeft + 10}px)`;
  if (instant){ void ind.offsetWidth; ind.style.transition = ""; }
}

function flyToTray(sourceEl){
  if (REDUCED_MOTION || !sourceEl) return;
  const target = $("cartBtn");
  if (!target) return;
  const a = sourceEl.getBoundingClientRect();
  const b = target.getBoundingClientRect();
  const dot = document.createElement("span");
  dot.className = "fly-dot";
  const sx = a.left + a.width / 2, sy = a.top + a.height / 2;
  const ex = b.left + b.width / 2, ey = b.top + b.height / 2;
  const cx = (sx + ex) / 2, cy = Math.min(sy, ey) - 95;
  dot.style.left = sx + "px";
  dot.style.top = sy + "px";
  document.body.appendChild(dot);
  const start = performance.now();
  const dur = 540;
  function step(now){
    const t = Math.min(1, (now - start) / dur);
    const e = 1 - Math.pow(1 - t, 3);
    const inv = 1 - e;
    const x = inv * inv * sx + 2 * inv * e * cx + e * e * ex;
    const y = inv * inv * sy + 2 * inv * e * cy + e * e * ey;
    dot.style.left = x + "px";
    dot.style.top = y + "px";
    dot.style.transform = `translate(-50%,-50%) scale(${1 - e * 0.45})`;
    dot.style.opacity = String(1 - Math.max(0, (t - 0.78) / 0.22));
    if (t < 1) requestAnimationFrame(step);
    else dot.remove();
  }
  requestAnimationFrame(step);
}

/* Desktop cursor spotlight + subtle 3D tilt on menu cards */
const canHover = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
if (canHover && !REDUCED_MOTION){
  document.addEventListener("pointermove", e => {
    const card = e.target.closest(".card:not(.sold)");
    if (!card) return;
    const r = card.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    const px = (x / r.width) * 100;
    const py = (y / r.height) * 100;
    const ry = ((x / r.width) - 0.5) * 6;
    const rx = (0.5 - (y / r.height)) * 6;
    card.style.setProperty("--mx", px + "%");
    card.style.setProperty("--my", py + "%");
    card.style.setProperty("--rx", rx.toFixed(2) + "deg");
    card.style.setProperty("--ry", ry.toFixed(2) + "deg");
  }, {passive: true});
  document.addEventListener("pointerout", e => {
    const card = e.target.closest(".card");
    if (card && !card.contains(e.relatedTarget)){
      card.style.setProperty("--rx", "0deg");
      card.style.setProperty("--ry", "0deg");
    }
  }, {passive: true});
}

let cardObserver = null;
function observeCards(){
  if (!("IntersectionObserver" in window) || REDUCED_MOTION) return;
  if (cardObserver) cardObserver.disconnect();
  cardObserver = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting){
        en.target.classList.remove("scroll-wait");
        en.target.classList.add("scroll-in");
        cardObserver.unobserve(en.target);
      }
    });
  }, {threshold: 0.08, rootMargin: "0px 0px -24px 0px"});
  document.querySelectorAll("#menu .card").forEach((el, idx) => {
    if (idx >= 8){
      el.classList.add("scroll-wait");
      cardObserver.observe(el);
    }
  });
}

function updateFloatTray(){
  const n = cartCount();
  const bar = $("floatTray");
  if (!bar) return;
  $("ftCount").textContent = n;
  $("ftTotal").textContent = money(cartTotal());
  bar.classList.toggle("show", n > 0 && !document.querySelector(".panel.open"));
}

/* ---------- 4. MENU ---------- */
function renderTabs(instant = false){
  const nav = $("tabs");
  const buttons = CATEGORIES.map(c =>
    `<button class="tab ${c === activeCat ? "active" : ""}" type="button" data-cat="${esc(c)}">${esc(c)}</button>`).join("");
  nav.innerHTML = `<span class="tab-indicator" id="tabIndicator" aria-hidden="true"></span>` + buttons;
  requestAnimationFrame(() => moveTabIndicator(instant));
}
function renderMenu(quiet = false){
  $("menu").classList.toggle("quiet", quiet);
  const q = searchQuery.trim().toLowerCase();
  const items = MENU.filter(m =>
    (activeCat === "All" || m.cat === activeCat) &&
    (!vegOnly || m.veg) &&
    (!q || m.name.toLowerCase().includes(q) || m.desc.toLowerCase().includes(q) || m.cat.toLowerCase().includes(q))
  );
  const titleEl = $("catTitle");
  const nextTitle = activeCat === "All" ? "Today's Menu" : activeCat;
  if (titleEl.textContent !== nextTitle){
    titleEl.textContent = nextTitle;
    titleEl.classList.remove("swap"); void titleEl.offsetWidth; titleEl.classList.add("swap");
  }
  const cntEl = $("itemCount");
  if (cntEl) cntEl.textContent = `${items.length} ${items.length === 1 ? "dish" : "dishes"} available`;
  if (!items.length){
    $("menu").innerHTML = `<div class="state"><p>No dishes match your current selection. Try clearing your filter or search.</p></div>`;
    return;
  }
  $("menu").innerHTML = items.map((m, i) => `
    <article class="card${soldOut(m) ? " sold" : ""}" style="animation-delay:${Math.min(i, 10) * 42}ms">
      <div data-open="${m.id}">${picHTML(m)}</div>
      <div class="info">
        <h3 data-open="${m.id}">${esc(m.name)}</h3>
        <p>${esc(m.desc)}</p>
        <div class="buy">
          <span class="price">${money(m.price)}</span>
          <button class="add" type="button" data-add="${m.id}" ${soldOut(m) ? "disabled" : ""}>${soldOut(m) ? "Sold out" : "Add"}</button>
        </div>
      </div>
    </article>`).join("");
  if (!quiet) observeCards();
}

async function initMenu(){
  if (!LIVE){ MENU = SAMPLE_MENU; CATEGORIES = SAMPLE_CATEGORIES; renderTabs(true); renderMenu(); return; }
  $("tabs").innerHTML = `<span class="tab-indicator" id="tabIndicator" aria-hidden="true"></span>`;
  $("catTitle").textContent = "Today's Menu";
  $("menu").innerHTML = `<div class="state"><div class="ring"></div><p>Loading today's menu…</p></div>`;
  const problem = configProblem();
  try {
    if (problem) throw new Error(problem);
    const items = await fetchMenu();
    activeCat = "All";
    applyMenu(items);
  } catch (err){
    console.error("Menu load failed:", err);
    $("menu").innerHTML = `<div class="state error"><p>${esc(problem || "We couldn't load the menu. Check your connection and try again.")}</p>
      <button class="primary" type="button" data-retry>Try again</button></div>`;
  }
}

async function fetchMenu(){
  const { data, error } = await sb.from("menu_items")
    .select("id,name,description,long_description,price,is_veg,icon,color,image_url,is_available,categories(name,sort_order)")
    .order("sort_order");
  if (error) throw error;
  return data.map(r => ({
    id: r.id, cat: r.categories?.name || "Other", catOrder: r.categories?.sort_order ?? 999, name: r.name, desc: r.description,
    long: r.long_description || r.description, price: Number(r.price), veg: r.is_veg,
    icon: r.icon || "🍽️", color: r.color || "#C8A46B", img: r.image_url, available: r.is_available
  }));
}

let menuLoaded = false;
let cartNotice = {};
let openItemId = null;

function applyMenu(items, quiet = false){
  const old = MENU;
  MENU = items; menuLoaded = true;
  const cats = new Map(MENU.map(m => [m.cat, m.catOrder]));
  CATEGORIES = ["All", ...[...cats.entries()].sort((a, b) => a[1] - b[1]).map(e => e[0])];
  if (!CATEGORIES.includes(activeCat)) activeCat = "All";

  let trayChanged = false;
  Object.keys(cart).forEach(id => {
    const now = byId(+id), before = old.find(m => m.id === +id), q = Number(cart[id]);
    const label = before ? before.name : "An item";
    if (!Number.isInteger(q) || q <= 0){
      delete cart[id]; trayChanged = true;
      cartNotice[id] = `An invalid quantity for ${label} was removed from your tray.`;
    } else if (!now || soldOut(now)){
      delete cart[id]; trayChanged = true;
      cartNotice[id] = `${label} is ${now ? "sold out" : "no longer on the menu"}, so we removed it from your tray.`;
    } else {
      if (q > 20){
        cart[id] = 20; trayChanged = true;
        cartNotice[id] = `${now.name} was adjusted to the maximum of 20 per order.`;
      }
      if (before && now.price !== before.price){
        trayChanged = true;
        cartNotice[id] = `${now.name} now costs ${money(now.price)} (it was ${money(before.price)}).`;
      }
    }
  });

  const scroll = $("tabs").scrollLeft;
  renderTabs(quiet); $("tabs").scrollLeft = scroll;
  if (!MENU.length) $("menu").innerHTML = `<div class="state"><p>Our menu is being updated. Please ask a member of staff.</p></div>`;
  else renderMenu(quiet);
  renderCart();
  if (trayChanged){ updateBadge(); toast("Your tray was updated. Please check it.", 3500); }

  if ($("itemPanel").classList.contains("open")){
    const now = byId(openItemId), before = old.find(m => m.id === openItemId);
    if (!now) closePanels();
    else if (JSON.stringify(now) !== JSON.stringify(before)) openItem(openItemId);
  }
}

let menuRequest = 0, menuApplied = 0;
async function refreshMenu(){
  if (!LIVE || !sb) return;
  const n = ++menuRequest;
  const items = await fetchMenu();
  if (n < menuApplied) return;
  menuApplied = n;
  if (!menuLoaded || JSON.stringify(items) !== JSON.stringify(MENU)) applyMenu(items, menuLoaded);
}
const refreshMenuQuietly = () => {
  if (!document.hidden && !placing) refreshMenu().catch(err => console.error("Menu refresh failed:", err));
};

/* ---------- 5. PANELS ---------- */
function openPanel(id){
  document.querySelectorAll(".panel.open").forEach(p => p.classList.remove("open"));
  $(id).classList.add("open"); $("overlay").classList.add("show");
  updateFloatTray();
}
function closePanels(){
  document.querySelectorAll(".panel.open").forEach(p => p.classList.remove("open"));
  $("overlay").classList.remove("show");
  updateFloatTray();
}

/* ---------- 6. ITEM DETAILS ---------- */
function openItem(id){
  const m = byId(id); if (!m) return;
  let qty = 1;
  openItemId = id;
  const p = $("itemPanel");
  p.innerHTML = `
    <div class="panel-head">
      <div><p class="panel-kicker">${esc(m.cat)}</p><h3>${esc(m.name)}</h3></div>
      <button class="close" data-close type="button" aria-label="Close">×</button>
    </div>
    <div class="panel-body detail">
      ${picHTML(m, "detail-pic")}
      <h4>${esc(m.name)}</h4>
      <p>${esc(m.long)}</p>
      <div class="row">
        <span class="price" style="font-size:1.85rem">${money(m.price)}</span>
        <div class="qty">
          <button type="button" data-q="-1" aria-label="Less">−</button>
          <span id="dQty">1</span>
          <button type="button" data-q="1" aria-label="More">+</button>
        </div>
      </div>
      <button class="primary shimmer-btn" id="dAdd" type="button" ${soldOut(m) ? "disabled" : ""}>${soldOut(m) ? "Sold out" : `Add to tray · ${money(m.price)}`}</button>
    </div>`;
  const upd = () => {
    const qEl = $("dQty");
    qEl.textContent = qty;
    qEl.classList.remove("qty-pop"); void qEl.offsetWidth; qEl.classList.add("qty-pop");
    if (!soldOut(m)) $("dAdd").textContent = `Add to tray · ${money(m.price * qty)}`;
  };
  p.querySelectorAll("[data-q]").forEach(b => b.onclick = () => { qty = Math.min(20, Math.max(1, qty + +b.dataset.q)); upd(); });
  $("dAdd").onclick = () => { addToCart(m.id, qty, $("dAdd")); closePanels(); };
  openPanel("itemPanel");
}

/* ---------- 7. CART ---------- */
function addToCart(id, qty = 1, sourceEl = null){
  const item = byId(id);
  if (!item || soldOut(item)){ toast("Sorry, that item is sold out"); return; }
  const addQty = Math.floor(Number(qty));
  if (!Number.isInteger(addQty) || addQty < 1) return;
  const cur = cart[id] || 0;
  if (cur >= 20){ toast("Maximum 20 of each item per order"); return; }
  const next = cur + addQty;
  cart[id] = Math.min(20, next);
  if (sourceEl){
    flyToTray(sourceEl);
    sourceEl.classList.remove("added"); void sourceEl.offsetWidth; sourceEl.classList.add("added");
    if (sourceEl.classList.contains("add")){
      const orig = "Add";
      sourceEl.textContent = "Added ✓";
      setTimeout(() => { if (!soldOut(item)) sourceEl.textContent = orig; sourceEl.classList.remove("added"); }, 700);
    }
  }
  updateBadge(); renderCart(); updateFloatTray();
  toast(next > 20 ? `${item.name} capped at 20 per order` : `${item.name} added to tray`);
}
function changeQty(id, delta){
  const cur = cart[id] || 0;
  const next = cur + delta;
  if (next <= 0) delete cart[id];
  else if (next > 20){
    if (cur === 20){ toast("Maximum 20 of each item per order"); return; }
    cart[id] = 20;
    toast("Maximum 20 of each item per order");
  } else cart[id] = next;
  updateBadge(); renderCart(); updateFloatTray();
}
function updateBadge(){
  $("cartCount").textContent = cartCount();
  const b = $("cartBtn"); b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump");
}
function renderCart(){
  const ids = Object.keys(cart);
  const notice = Object.values(cartNotice).map(t => `<p class="notice" role="alert">${esc(t)}</p>`).join("");
  if (!ids.length){
    $("cartBody").innerHTML = notice + `<div class="empty"><div class="big">◆</div><p>Your tray is empty.<br>Select a dish from the menu to begin.</p></div>`;
    $("cartFoot").innerHTML = `<button class="primary" type="button" data-close>Browse the menu</button>`;
    return;
  }
  $("cartBody").innerHTML = notice + ids.map((id, i) => { const m = byId(+id), q = cart[id]; return `
    <div class="line" style="animation-delay:${i * 40}ms">
      <div class="mini" style="--c:${safeColor(m.color)}">${m.img ? `<img src="${esc(m.img)}" alt="" onerror="this.remove()">` : ""}${esc(m.icon)}</div>
      <div>
        <b>${esc(m.name)}</b>
        <small>${money(m.price)} each · ${money(m.price * q)}</small><br>
        <button class="remove" type="button" data-remove="${id}">Remove</button>
      </div>
      <div class="qty">
        <button type="button" data-dec="${id}" aria-label="Less">−</button>
        <span>${q}</span>
        <button type="button" data-inc="${id}" aria-label="More">+</button>
      </div>
    </div>`; }).join("");
  const sub = cartTotal();
  $("cartFoot").innerHTML = `
    <div class="sum"><span>Subtotal (${cartCount()} items)</span><span>${money(sub)}</span></div>
    <div class="sum total"><span>Total to pay later</span><span>${money(sub)}</span></div>
    <button class="primary shimmer-btn" id="toCheckout" type="button" style="margin-top:.85rem">Proceed to order</button>
    <button class="secondary" type="button" data-close>Continue browsing</button>`;
}

/* ---------- 8. CHECKOUT ---------- */
function openCheckout(){
  cartNotice = {}; renderCart();
  if (LIVE && !tablesLoaded) loadTables();
  $("custTable").value = availableTables.includes(selectedTable) ? selectedTable : "";
  $("nameErr").hidden = true;
  $("tableErr").hidden = true;
  $("phoneErr").hidden = true;
  $("orderErr").hidden = true;
  $("custTable").classList.remove("invalid");
  $("custPhone").classList.remove("invalid");
  openPanel("checkoutPanel");
  setTimeout(() => $("custName").focus(), 300);
}
let placing = false;
async function placeOrder(e){
  e.preventDefault();
  if (placing) return;
  const name = $("custName").value.trim();
  const phone = $("custPhone").value.replace(/[\s\-()]/g, "");
  const table = $("custTable").value;
  const tableOk = !!table && availableTables.includes(table);
  const phoneOk = /^\+?[0-9]{10,15}$/.test(phone);
  $("nameErr").hidden = !!name;
  $("phoneErr").hidden = phoneOk;
  $("tableErr").textContent = !tablesLoaded && LIVE
    ? "We couldn't load the tables list. Check your connection and try again."
    : !availableTables.length
      ? "No tables are currently available. Please ask our staff."
      : "Please select your table, or choose Takeaway.";
  $("tableErr").hidden = tableOk;
  $("orderErr").hidden = true;
  $("custPhone").classList.toggle("invalid", !phoneOk);
  $("custTable").classList.toggle("invalid", !tableOk);
  if (!name){ $("custName").focus(); return; }
  if (!phoneOk){ $("custPhone").focus(); return; }
  if (!tableOk){ $("custTable").focus(); return; }
  const showTray = () => { renderCart(); openPanel("cartPanel"); };
  if (!cartCount()){ if (Object.keys(cartNotice).length) showTray(); else toast("Your tray is empty"); return; }

  placing = true; $("confirmBtn").disabled = true;
  const note = $("custNote").value.trim();
  try {
    if (LIVE && sb){
      $("confirmBtn").textContent = "Checking your tray…";
      try { await refreshMenu(); }
      catch (err){
        console.error("Menu check failed:", err);
        $("orderErr").textContent = "We couldn't check the latest menu, so your order was not sent. Check your connection and try again.";
        $("orderErr").hidden = false;
        return;
      }
      if (Object.keys(cartNotice).length){ showTray(); return; }
    }
    closePanels(); $("loader").hidden = false;
    const lines = Object.entries(cart).map(([id, q]) => ({id: +id, name: byId(+id).name, price: byId(+id).price, qty: q}));
    const items = lines.map(l => ({item_id: l.id, qty: l.qty}));
    let r;
    if (LIVE){
      if (!sb) throw new Error(configProblem());
      const { data, error } = await sb.rpc("place_order",
        {p_name: name, p_phone: phone, p_table: table, p_notes: note, p_items: items});
      if (error) throw error;
      r = data;
    } else {
      await new Promise(res => setTimeout(res, 1100));
      r = {order_id: null, access_token: null, order_no: "VB-" + (100 + Math.floor(Math.random() * 900)), total: lines.reduce((s, l) => s + l.price * l.qty, 0)};
    }
    const order = {
      id: r.order_id || "sample" + Date.now(), token: r.access_token, no: r.order_no, name, table, note,
      items: lines.map(({name, price, qty}) => ({name, price, qty})),
      total: Number(r.total), at: Date.now(), status: 0, statusKey: "pending", paid: false, bill: false
    };
    putOrder(order);
    cart = {}; updateBadge(); renderCart(); updateFloatTray();
    $("checkoutForm").reset();
    $("custTable").value = selectedTable;
    $("loader").hidden = true;
    prune(); updateOrderBtn(); viewId = order.id; showOrder();
  } catch (err){
    console.error("Order failed:", err);
    $("loader").hidden = true;
    $("orderErr").textContent = friendlyError(err); $("orderErr").hidden = false;
    openPanel("checkoutPanel");
    if (err.code === "22023") refreshMenuQuietlyAfterError(showTray);
  } finally {
    placing = false; $("confirmBtn").disabled = false;
    $("confirmBtn").textContent = "Confirm order";
  }
}

function refreshMenuQuietlyAfterError(showTray){
  refreshMenu().then(() => { if (Object.keys(cartNotice).length) showTray(); })
    .catch(err => console.error("Menu refresh failed:", err));
}

/* ---------- 9. ORDER HISTORY + TRACKING + BILL ---------- */
const ORDER_PREFIX = "vb_o_";
const OLD_KEY = "vb_order";
const unsaved = new Map();
const troubled = new Set();
const statusInFlight = new Set();
const billInFlight = new Set();
const PAID_LIMIT = 20, PAID_MS = 30 * 24 * 3600 * 1000, ACTIVE_MS = 24 * 3600 * 1000;

function isValidOrder(o){
  return !!o && typeof o === "object" && typeof o.id === "string" && o.id.length > 0
    && Array.isArray(o.items) && Number.isFinite(o.at) && Number.isFinite(Number(o.total));
}
function getOrder(id){
  if (unsaved.has(id)) return unsaved.get(id);
  try {
    const raw = JSON.parse(localStorage.getItem(ORDER_PREFIX + id));
    return isValidOrder(raw) ? raw : null;
  } catch { return null; }
}
function putOrder(o){
  if (LIVE){
    try { localStorage.setItem(ORDER_PREFIX + o.id, JSON.stringify(o)); unsaved.delete(o.id); return true; } catch {}
  }
  unsaved.set(o.id, o); return false;
}
function dropOrder(id){ unsaved.delete(id); try { localStorage.removeItem(ORDER_PREFIX + id); } catch {} }
function allOrders(){
  const found = new Map();
  if (LIVE) try {
    Object.keys(localStorage).filter(k => k.startsWith(ORDER_PREFIX)).forEach(k => {
      const o = getOrder(k.slice(ORDER_PREFIX.length));
      if (isValidOrder(o)) found.set(o.id, o);
    });
  } catch {}
  unsaved.forEach((o, id) => { if (isValidOrder(o)) found.set(id, o); });
  return [...found.values()].sort((a, b) => b.at - a.at);
}
function migrate(){
  if (!LIVE) return;
  try {
    const old = JSON.parse(localStorage.getItem(OLD_KEY) || "null");
    if (!old || !old.id || !old.token) return;
    if (getOrder(old.id) || putOrder({status: 0, paid: false, bill: false, ...old})) localStorage.removeItem(OLD_KEY);
  } catch {}
}
function prune(){
  allOrders().filter(o => o.paid).forEach((o, i) => {
    if (i >= PAID_LIMIT || Date.now() - o.at > PAID_MS) dropOrder(o.id);
  });
}
const updateOrderBtn = () => { $("orderBtn").hidden = !allOrders().length; };
const panelOpen = () => $("orderPanel").classList.contains("open");
function redraw(){
  if (!panelOpen()) return;
  const body = $("orderPanel").querySelector(".panel-body");
  const top = body ? body.scrollTop : 0;
  if (viewId && getOrder(viewId)) showOrder(false); else showHistory();
  const nextBody = $("orderPanel").querySelector(".panel-body");
  if (nextBody) nextBody.scrollTop = top;
}
const stateText = o => {
  const k = orderStatusKey(o);
  if (o.gone) return "Not found, please ask our staff";
  if (k === "rejected") return "Rejected";
  if (k === "pending") return "Pending confirmation";
  if (o.paid) return "Paid";
  return `${statusList(o)[o.status]} · ${o.bill ? "Bill requested" : "Unpaid"}`;
};

function showHistory(){
  prune();
  updateOrderBtn();
  viewId = null;
  const list = allOrders();
  $("orderPanel").innerHTML = `
    <div class="panel-head">
      <div><p class="panel-kicker">Guest Ledger</p><h3>My orders</h3></div>
      <button class="close" data-close type="button" aria-label="Close">×</button>
    </div>
    <div class="panel-body">
      ${list.map(o => `<button class="past" type="button" data-order="${esc(o.id)}">
        <span class="row"><b>${esc(o.no)}</b><b>${money(o.total)}</b></span>
        <span>${new Date(o.at).toLocaleString("en-IN", {day: "numeric", month: "short", hour: "numeric", minute: "2-digit"})} · ${esc(tableLabel(o.table))}</span>
        <span class="past-status">${esc(stateText(o))}</span></button>`).join("") || `<p class="hint">No saved orders yet.</p>`}
      ${list.some(o => o.paid) ? `<button class="secondary" type="button" data-clearpaid>Clear paid orders</button>` : ""}
      <button class="secondary" type="button" data-close>Back to menu</button>
    </div>`;
  openPanel("orderPanel");
}
function showOrder(animateNo = true){
  const o = getOrder(viewId); if (!o) return showHistory();
  const takeaway = o.table === TAKEAWAY;
  const k = orderStatusKey(o);
  const isPending = k === "pending";
  const isRejected = k === "rejected";
  const headTitle = o.paid ? "Order complete" : isRejected ? "Order rejected" : isPending ? "Awaiting confirmation" : "Order placed";
  const bodyStatus = isRejected
    ? `<p class="err" style="text-align:center">This order was rejected by the café. Please ask our staff if you have any questions.</p>`
    : isPending
      ? `<p class="notice">Pending confirmation. Our staff will confirm your order shortly.</p>`
      : `<ul class="steps">${statusList(o).map((s, i) =>
          `<li class="${i < o.status ? "done" : i === o.status ? "now" : ""}"><i>${i < o.status ? "✓" : ""}</i>${s}</li>`).join("")}</ul>`;
  const billBlock = o.gone ? `<p class="err">We can't find this order any more. Please ask our staff.</p>`
    : isRejected || isPending ? ""
    : o.paid ? `<p class="notice good">✓ Paid. Thank you — see you again soon.</p>`
    : o.bill ? `<p class="notice good">Bill requested. ${takeaway ? "It will be ready at the counter." : "Our staff will bring it to your table shortly."}</p>`
    : billInFlight.has(o.id) ? `<button class="primary" type="button" data-billreq disabled>Requesting…</button>`
    : `<button class="primary" type="button" data-billreq>Request bill</button>`;
  $("orderPanel").innerHTML = `
    <div class="panel-head">
      <div><p class="panel-kicker">Order Folio</p><h3>${headTitle}</h3></div>
      <button class="close" data-close type="button" aria-label="Close">×</button>
    </div>
    <div class="panel-body">
      <div class="order-no${animateNo ? " pop" : ""}">${esc(o.no)}</div>
      <p class="order-sub">Thank you, ${esc(o.name)} · ${esc(tableLabel(o.table))}</p>
      ${bodyStatus}
      ${troubled.has(o.id) ? `<p class="err">We're having trouble refreshing your status. Still trying…</p>` : ""}
      <div style="border-top:1px solid var(--line);padding-top:.75rem;display:grid;gap:.35rem">
        ${o.items.map(i => `<div class="sum"><span>${i.qty} × ${esc(i.name)}</span><span>${money(i.price * i.qty)}</span></div>`).join("")}
        <div class="sum total"><span>Total</span><span>${money(o.total)}</span></div>
      </div>
      ${o.note ? `<p class="hint"><b>Note:</b> ${esc(o.note)}</p>` : ""}
      ${isRejected ? "" : `<p class="hint">${takeaway ? "Pay at the counter when you collect your order." : "Pay at the table after you eat."} No payment is taken here.</p>`}
      ${LIVE ? "" : `<p class="demo">Sample mode: this order was not sent to a real café. The status advances automatically to demonstrate live tracking.</p>`}
      ${billBlock}
      <button class="secondary" type="button" data-history>All my orders</button>
      <button class="secondary" type="button" data-close>Back to menu</button>
    </div>`;
  openPanel("orderPanel");
}

async function refreshStatus(id){
  const before = getOrder(id);
  if (!before || !LIVE || !sb || statusInFlight.has(id)) return;
  statusInFlight.add(id);
  try {
    const { data, error } = await sb.rpc("track_order", { p_order_id: before.id, p_token: before.token });
    if (error) throw error;
    const o = getOrder(id);
    if (!o) return;
    const hadTrouble = troubled.delete(id);
    const prevKey = orderStatusKey(o);
    const knownStatus = data && ALL_STATUS_KEYS.includes(data.status) ? data.status : prevKey;
    const next = data ? {
      gone: false,
      statusKey: knownStatus,
      status: knownStatus === "pending" || knownStatus === "rejected" ? 0 : Math.max(0, STATUS_KEYS.indexOf(knownStatus)),
      paid: data.payment_status === "paid",
      bill: !!data.bill_requested
    } : { gone: true };
    const changed = Object.keys(next).some(k =>
      k === "status" || k === "statusKey" ? o[k] !== next[k] : !!o[k] !== !!next[k]
    );
    const moved = data && next.statusKey !== prevKey;
    if (changed){
      Object.assign(o, next);
      putOrder(o);
      if (moved && !(panelOpen() && viewId === id)) toast(`${o.no}: ${statusLabel(o)}`);
      if (o.paid) prune();
    }
    if (changed || hadTrouble){ updateOrderBtn(); redraw(); }
  } catch (err){
    console.error("Tracking failed:", err);
    if (getOrder(id) && !troubled.has(id)){ troubled.add(id); redraw(); }
  } finally {
    statusInFlight.delete(id);
  }
}
let polling = false;
async function refreshUnpaid(includeOld = false){
  if (polling || document.hidden) return;
  polling = true;
  try {
    for (const o of allOrders())
      if (!o.paid && !o.gone && orderStatusKey(o) !== "rejected" && (includeOld || o.id === viewId || Date.now() - o.at < ACTIVE_MS)) await refreshStatus(o.id);
  } finally { polling = false; }
}
function openOrder(id){ viewId = id; showOrder(); refreshStatus(id); }
function clearPaid(){
  if (!confirm("Remove all paid orders from this device? Unpaid orders will stay.")) return;
  allOrders().filter(o => o.paid).forEach(o => dropOrder(o.id));
  updateOrderBtn(); showHistory();
}

async function requestBill(){
  const id = viewId, o = getOrder(id);
  const k = o ? orderStatusKey(o) : "";
  if (!o || o.bill || o.paid || o.gone || k === "pending" || k === "rejected" || billInFlight.has(id)) return;
  billInFlight.add(id);
  const btn = document.querySelector("[data-billreq]");
  if (btn){ btn.disabled = true; btn.textContent = "Requesting…"; }
  try {
    if (LIVE){
      const { data, error } = await sb.rpc("request_bill", {p_order_id: o.id, p_token: o.token});
      if (error) throw error;
      if (!data){
        toast("We couldn't request the bill. Please check your order status.", 3500);
        await refreshStatus(id); redraw(); return;
      }
    }
    const latest = getOrder(id); if (!latest) return;
    latest.bill = true; putOrder(latest); toast("Bill requested");
  } catch (err){
    console.error("Bill request failed:", err);
    toast("Couldn't send your bill request. Please try again or ask our staff.", 3500);
  } finally {
    billInFlight.delete(id);
    redraw();
  }
}

function startOrders(){
  migrate(); prune(); updateOrderBtn();
  if (LIVE){
    refreshUnpaid(true);
    setInterval(refreshUnpaid, 5000);
    document.addEventListener("visibilitychange", () => refreshUnpaid());
    window.addEventListener("storage", e => {
      if (e.key && !e.key.startsWith("vb_")) return;
      migrate(); updateOrderBtn(); redraw();
    });
  } else setInterval(() => {
    allOrders().forEach(o => {
      const k = orderStatusKey(o);
      if (k === "rejected") return;
      if (k === "pending"){ o.statusKey = "preparing"; o.status = 1; putOrder(o); return; }
      if (o.status < statusList(o).length - 1){ o.status++; o.statusKey = STATUS_KEYS[o.status]; putOrder(o); }
    });
    redraw();
  }, 7000);
}

/* ---------- 10. EVENTS ---------- */
document.addEventListener("click", e => {
  const t = e.target.closest("[data-cat],[data-open],[data-add],[data-close],[data-inc],[data-dec],[data-remove],[data-billreq],[data-retry],[data-order],[data-history],[data-clearpaid],#toCheckout");
  if (!t) return;
  if (t.dataset.cat){
    activeCat = t.dataset.cat;
    document.querySelectorAll("#tabs .tab").forEach(b => b.classList.toggle("active", b.dataset.cat === activeCat));
    moveTabIndicator(false);
    t.scrollIntoView({behavior: "smooth", inline: "center", block: "nearest"});
    renderMenu();
  }
  else if (t.dataset.open) openItem(+t.dataset.open);
  else if (t.dataset.add) addToCart(+t.dataset.add, 1, t);
  else if (t.hasAttribute("data-close")) closePanels();
  else if (t.dataset.inc) changeQty(+t.dataset.inc, 1);
  else if (t.dataset.dec) changeQty(+t.dataset.dec, -1);
  else if (t.dataset.remove) changeQty(+t.dataset.remove, -cart[t.dataset.remove]);
  else if (t.hasAttribute("data-billreq")) requestBill();
  else if (t.dataset.order) openOrder(t.dataset.order);
  else if (t.hasAttribute("data-history")) showHistory();
  else if (t.hasAttribute("data-clearpaid")) clearPaid();
  else if (t.hasAttribute("data-retry")) initMenu();
  else if (t.id === "toCheckout") openCheckout();
});
$("overlay").onclick = closePanels;
document.addEventListener("keydown", e => { if (e.key === "Escape") closePanels(); });
$("cartBtn").onclick = () => { renderCart(); openPanel("cartPanel"); refreshMenuQuietly(); };
$("floatTray").onclick = () => { renderCart(); openPanel("cartPanel"); refreshMenuQuietly(); };
$("orderBtn").onclick = () => { showHistory(); refreshUnpaid(true); };
$("checkoutForm").addEventListener("submit", placeOrder);

$("menuSearch").addEventListener("input", e => {
  searchQuery = e.target.value;
  renderMenu(true);
});
$("vegToggle").addEventListener("click", e => {
  vegOnly = !vegOnly;
  e.currentTarget.setAttribute("aria-pressed", String(vegOnly));
  renderMenu(false);
});

window.addEventListener("resize", () => moveTabIndicator(true), {passive: true});

function updateTableUI(){
  $("tableChip").innerHTML = selectedTable === TAKEAWAY ? "<b>Takeaway</b>" : `Table <b>${esc(selectedTable || "--")}</b>`;
  $("payHint").textContent = selectedTable === TAKEAWAY
    ? "No payment now. Pay at the counter when you collect your order."
    : "No payment now. You pay at the table after you eat.";
}
function renderTableOptions(placeholder = "Choose a table…"){
  const sel = $("custTable");
  sel.innerHTML = `<option value="">${esc(placeholder)}</option>`
    + availableTables.map(t => `<option value="${esc(t)}">${esc(tableLabel(t))}</option>`).join("");
  if (selectedTable && !availableTables.includes(selectedTable)){
    selectedTable = "";
    updateTableUI();
  }
  sel.value = selectedTable;
}
async function loadTables(){
  if (!LIVE){
    availableTables = [...SAMPLE_TABLES];
    tablesLoaded = true;
    renderTableOptions();
    return;
  }
  if (!sb || tablesLoading) return;
  tablesLoading = true;
  try {
    const { data, error } = await sb.from("dining_tables")
      .select("label,sort_order")
      .eq("is_active", true)
      .order("sort_order");
    if (error) throw error;
    availableTables = (data || []).map(r => r.label).filter(Boolean);
    tablesLoaded = true;
    renderTableOptions(availableTables.length ? "Choose a table…" : "No tables available — ask staff");
  } catch (err){
    console.error("Table load failed:", err);
    availableTables = [];
    tablesLoaded = false;
    renderTableOptions("Couldn't load tables — reopen to retry");
  } finally {
    tablesLoading = false;
  }
}

/* ---------- 11. SCROLL CHROME ---------- */
const header = $("siteHeader");
const progress = $("scrollProgress");
function syncHeaderHeight(){
  if (!header) return;
  document.documentElement.style.setProperty("--header-h", header.offsetHeight + "px");
}
syncHeaderHeight();
window.addEventListener("resize", syncHeaderHeight, {passive: true});
if ("ResizeObserver" in window && header){
  new ResizeObserver(syncHeaderHeight).observe(header);
}
function onScroll(){
  const y = window.scrollY;
  header.classList.toggle("scrolled", y > 18);
  const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  progress.style.width = `${Math.min(100, (y / max) * 100)}%`;
}
window.addEventListener("scroll", onScroll, {passive: true});
onScroll();

/* ---------- 12. START ---------- */
startEmbers();
renderTableOptions(LIVE ? "Loading tables…" : "Choose a table…");
$("custTable").addEventListener("change", e => {
  selectedTable = availableTables.includes(e.target.value) ? e.target.value : "";
  updateTableUI();
  $("tableErr").hidden = !!selectedTable;
  e.target.classList.toggle("invalid", !selectedTable);
});
renderCart();
updateFloatTray();
loadTables();
initMenu();
startOrders();
setInterval(refreshMenuQuietly, 60000);
document.addEventListener("visibilitychange", refreshMenuQuietly);
