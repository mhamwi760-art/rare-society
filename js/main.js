/* ============================================================
   Rare Society — site behaviour
   Cart is stored in localStorage. Checkout sends a reservation request only:
   this is a university demo and no payment is ever collected.
   ============================================================ */

const CART_KEY = "rs-bag";
const CUR_KEY = "rs-currency";
let CUR = CURRENCIES[localStorage.getItem(CUR_KEY)] ? localStorage.getItem(CUR_KEY) : "KWD";
const fmt = n => CUR + " " + Math.round(n * CURRENCIES[CUR].rate).toLocaleString("en-US");
const fmtKWD = n => "KWD " + Math.round(n).toLocaleString("en-US");
const money = n => `<span class="money" data-kwd="${n}">${fmt(n)}</span>`;
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const byId = id => PRODUCTS.find(p => p.id === id);

/* ---------------- Cart state ---------------- */
const Cart = {
  items: JSON.parse(localStorage.getItem(CART_KEY) || "[]"),
  save() { localStorage.setItem(CART_KEY, JSON.stringify(this.items)); renderCart(); },
  async add(id, btn) {
    // Pre-owned pieces are one of a kind, so quantity is always 1.
    if (this.items.includes(id)) { toast("This piece is already in your bag"); openCart(); return; }
    this.items.push(id);
    localStorage.setItem(CART_KEY, JSON.stringify(this.items));
    markInBag(id);
    const img = btn?.closest(".product-card")?.querySelector(".card-media img") || btn?.closest(".qv")?.querySelector(".qv-art img");
    await flyToBag(img);
    renderCart(); bumpCount();
    const p = byId(id); toast(`${p.brand} ${p.name} added to your bag`);
  },
  remove(id) {
    this.items = this.items.filter(i => i !== id); this.save();
    $$(`[data-add="${id}"]`).forEach(b => { b.classList.remove("added"); b.textContent = "Add to bag"; });
  },
  clear() {
    this.items = []; this.save();
    $$("[data-add].added").forEach(b => { b.classList.remove("added"); b.textContent = "Add to bag"; });
  },
  total() { return this.items.reduce((s, id) => s + (byId(id)?.price || 0), 0); }
};

/* ---------------- Shared chrome ---------------- */
function injectChrome() {
  const page = document.body.dataset.page;
  const nav = [["index.html", "Home", "home"], ["shop.html", "Shop", "shop"], ["sell.html", "Sell with us", "sell"], ["about.html", "About", "about"], ["contact.html", "Contact", "contact"]];

  document.body.insertAdjacentHTML("afterbegin", `
    <header class="site-header">
      <div class="container header-inner">
        <a href="index.html" class="brand" aria-label="Rare Society home">
          <img src="assets/logo/rare-society-monogram-ivory.svg" alt="" class="brand-mark brand-mark--light">
          <img src="assets/logo/rare-society-monogram-black.svg" alt="" class="brand-mark brand-mark--dark">
          <span class="brand-word">Rare Society</span>
        </a>
        <nav class="main-nav" aria-label="Main">
          ${nav.map(([h, l, k]) => `<a href="${h}" class="${k === page ? "active" : ""}">${l}</a>`).join("")}
        </nav>
        <div class="header-actions">
          ${currencySelect()}
          <button class="icon-btn theme-btn" aria-label="Switch to dark mode" title="Dark mode">
            <svg class="i-moon" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"/></svg>
            <svg class="i-sun" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.3"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
          </button>
          <button class="icon-btn cart-btn" aria-label="Open shopping bag">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M5 8h14l-1 13H6L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>
            <span class="cart-count">0</span>
          </button>
          <button class="icon-btn menu-btn" aria-label="Open menu" aria-expanded="false">
            <span></span><span></span>
          </button>
        </div>
      </div>
    </header>
    <div class="mobile-nav" aria-hidden="true">
      ${nav.map(([h, l]) => `<a href="${h}">${l}</a>`).join("")}
      ${currencySelect("cur-mobile")}
    </div>
    <aside class="cart-drawer" aria-label="Shopping bag" aria-hidden="true">
      <div class="cart-head"><h3>Your Bag</h3><button class="icon-btn cart-close" aria-label="Close bag">✕</button></div>
      <div class="cart-items"></div>
      <div class="cart-foot">
        <div class="cart-row"><span>Subtotal</span><strong class="cart-total">KWD 0</strong></div>
        <p class="fine">Complimentary authentication and insured delivery across Kuwait and the GCC.</p>
        <button class="btn btn-gold btn-block checkout-btn">Proceed to checkout</button>
        <button class="link-btn clear-cart">Clear bag</button>
      </div>
    </aside>
    <div class="scrim"></div>
    <div class="toast" role="status" aria-live="polite"></div>
  `);

  document.body.insertAdjacentHTML("beforeend", `
    <footer class="site-footer">
      <div class="container footer-grid">
        <div>
          <img src="assets/logo/rare-society-logo-ivory.svg" alt="Rare Society: Timeless. Curated. Unique." class="footer-logo">
        </div>
        <div>
          <h4>Explore</h4>
          <a href="shop.html">Shop all</a><a href="shop.html?c=handbags">Handbags</a><a href="shop.html?c=watches">Watches</a><a href="shop.html?c=jewellery">Jewellery</a><a href="shop.html?c=accessories">Accessories</a>
        </div>
        <div>
          <h4>Concierge</h4>
          <a href="sell.html">Sell with us</a><a href="index.html#how">How it works</a><a href="about.html">Authentication</a><a href="contact.html">Book a viewing</a>
        </div>
        <div>
          <h4>Visit</h4>
          <p>By appointment only<br>Kuwait City, Kuwait</p>
          <p>Delivering across the GCC</p>
          <p>hello@raresociety.com</p>
        </div>
      </div>
      <div class="container footer-bottom">
        <span>© ${new Date().getFullYear()} Rare Society · Kuwait &amp; GCC</span>
        <span>Concept website created as a university project. Listings are illustrative. Brand names describe items only; no affiliation is implied. Photography via <a href="https://unsplash.com" target="_blank" rel="noopener" style="display:inline">Unsplash</a>.</span>
      </div>
    </footer>
    <div class="modal" aria-hidden="true" role="dialog" aria-modal="true"><div class="modal-card"></div></div>
  `);

  $(".cart-btn").addEventListener("click", openCart);
  $(".theme-btn").addEventListener("click", toggleTheme); syncThemeBtn();
  $$(".cur-select").forEach(s => s.addEventListener("change", e => setCurrency(e.target.value)));
  $(".cart-close").addEventListener("click", closeAll);
  $(".scrim").addEventListener("click", closeAll);
  $(".clear-cart").addEventListener("click", () => Cart.clear());
  $(".checkout-btn").addEventListener("click", demoCheckout);
  $(".menu-btn").addEventListener("click", toggleMenu);
  $(".modal").addEventListener("click", e => { if (e.target.classList.contains("modal") || e.target.closest(".modal-close")) closeModal(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") { closeAll(); closeModal(); } });

  const header = $(".site-header");
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 40);
  onScroll(); window.addEventListener("scroll", onScroll, { passive: true });

  // Delegated add-to-cart / quick view
  document.addEventListener("click", e => {
    const add = e.target.closest("[data-add]");
    if (add) { e.preventDefault(); Cart.add(add.dataset.add, add); }
    const view = e.target.closest("[data-view]");
    if (view && !add) { e.preventDefault(); quickView(view.dataset.view); }
    const cmp = e.target.closest("[data-compare]");
    if (cmp) { e.preventDefault(); e.stopPropagation(); Compare.toggle(cmp.dataset.compare); return; }
    const rm = e.target.closest("[data-remove]");
    if (rm) Cart.remove(rm.dataset.remove);
  });
}

function toggleMenu() {
  const open = document.body.classList.toggle("menu-open");
  $(".menu-btn").setAttribute("aria-expanded", open);
  $(".mobile-nav").setAttribute("aria-hidden", !open);
}
function openCart() {
  document.body.classList.add("cart-open");
  $(".cart-drawer").setAttribute("aria-hidden", "false");
}
function closeAll() {
  document.body.classList.remove("cart-open", "menu-open");
  $(".cart-drawer")?.setAttribute("aria-hidden", "true");
  $(".mobile-nav")?.setAttribute("aria-hidden", "true");
}
function bumpCount() {
  const c = $(".cart-count"), b = $(".cart-btn");
  [c, b].forEach(el => { el.classList.remove("bump", "shake"); void el.offsetWidth; });
  c.classList.add("bump"); b.classList.add("shake");
  const ring = document.createElement("span"); ring.className = "bag-ring"; b.appendChild(ring);
  ring.addEventListener("animationend", () => ring.remove());
}

/* Photo lifts off the card, arcs up and drops into the bag icon. */
function flyToBag(img) {
  const target = $(".cart-btn");
  if (!img || !target || reduceMotion || !img.animate) return Promise.resolve();
  const r = img.getBoundingClientRect(), t = target.getBoundingClientRect();
  const size = Math.min(r.width, r.height, 260);
  const x0 = r.left + r.width / 2 - size / 2, y0 = r.top + r.height / 2 - size / 2;
  const dx = t.left + t.width / 2 - (x0 + size / 2), dy = t.top + t.height / 2 - (y0 + size / 2);
  const fly = document.createElement("div");
  fly.className = "fly-img";
  fly.style.cssText = `left:${x0}px;top:${y0}px;width:${size}px;height:${size}px;background-image:url("${img.currentSrc || img.src}")`;
  document.body.appendChild(fly);
  const peakY = y0 + dy * .45;
  const lift = Math.max(0, Math.min(180, Math.abs(dy) * 0.5 + 80, peakY - 20));
  const anim = fly.animate([
    { transform: "translate(0,0) scale(1) rotate(0deg)", borderRadius: "2px", opacity: 1, boxShadow: "0 20px 50px rgba(0,0,0,.25)" },
    { transform: "translate(0,-14px) scale(1.06) rotate(-2deg)", borderRadius: "6px", opacity: 1, offset: .15 },
    { transform: `translate(${dx * .45}px,${dy * .45 - lift}px) scale(.5) rotate(-10deg)`, borderRadius: "30%", opacity: 1, offset: .55 },
    { transform: `translate(${dx}px,${dy}px) scale(.08) rotate(8deg)`, borderRadius: "50%", opacity: .4, boxShadow: "0 0 0 rgba(0,0,0,0)" }
  ], { duration: 1000, easing: "cubic-bezier(.55,0,.25,1)", fill: "forwards" });
  // trailing sparkles
  const sparks = setInterval(() => {
    const b = fly.getBoundingClientRect(); if (!b.width) return;
    const s = document.createElement("i"); s.className = "spark"; s.style.setProperty("--r", Math.random());
    s.style.left = b.left + b.width / 2 + "px"; s.style.top = b.top + b.height / 2 + "px";
    document.body.appendChild(s); s.addEventListener("animationend", () => s.remove());
  }, 55);
  return anim.finished.then(() => { clearInterval(sparks); fly.remove(); });
}
function markInBag(id) {
  $$(`[data-add="${id}"]`).forEach(b => {
    b.classList.add("added");
    if (b.classList.contains("add-btn")) b.innerHTML = `<span class="tick">✓</span> In your bag`;
    else b.textContent = "In your bag";
  });
}

/* ---------------- Currency ---------------- */
function currencySelect(extra = "") {
  return `<label class="cur ${extra}"><span class="sr-only">Currency</span><select class="cur-select" aria-label="Currency">
    ${Object.entries(CURRENCIES).map(([k, v]) => `<option value="${k}" ${k === CUR ? "selected" : ""}>${k}</option>`).join("")}
  </select></label>`;
}
function setCurrency(code) {
  if (!CURRENCIES[code]) return;
  CUR = code; localStorage.setItem(CUR_KEY, code);
  $$(".cur-select").forEach(s => s.value = code);
  $$(".money").forEach(el => {
    el.classList.remove("flip"); void el.offsetWidth;
    el.textContent = fmt(+el.dataset.kwd); el.classList.add("flip");
  });
  renderCart();
  toast(`Prices now shown in ${CURRENCIES[code].name}${code === "KWD" ? "" : " (approximate)"}`);
}

function renderCart() {
  const wrap = $(".cart-items"); if (!wrap) return;
  const count = Cart.items.length;
  $(".cart-count").textContent = count;
  $(".cart-count").classList.toggle("show", count > 0);
  $(".cart-total").textContent = fmt(Cart.total());
  $(".checkout-btn").disabled = count === 0;
  $(".clear-cart").style.display = count ? "" : "none";
  wrap.innerHTML = count ? Cart.items.map(id => {
    const p = byId(id); if (!p) return "";
    return `<div class="cart-item">
      <div class="cart-thumb">${productArt(p, 200, 220, "80px")}</div>
      <div class="cart-info">
        <span class="eyebrow">${esc(p.brand)}</span>
        <p>${esc(p.name)}</p>
        <span class="muted">${p.condition} · ${p.year}</span>
        <strong>${money(p.price)}</strong>
      </div>
      <button class="link-btn" data-remove="${p.id}" aria-label="Remove ${esc(p.name)}">Remove</button>
    </div>`;
  }).join("") : `<div class="cart-empty">
      <img src="assets/logo/rare-society-monogram-gold.svg" alt="" width="64">
      <p>Your bag is empty.</p>
      <a href="shop.html" class="btn btn-outline">Discover the collection</a>
    </div>`;
}

function demoCheckout() {
  const total = Cart.total(), n = Cart.items.length;
  const ref = "RS-" + Math.random().toString(36).slice(2, 8).toUpperCase();
  closeAll();
  openModal(`
    <button class="modal-close icon-btn" aria-label="Close">✕</button>
    <div class="modal-centre">
      <img src="assets/logo/rare-society-monogram-gold.svg" alt="" width="70">
      <h2>Reservation request received</h2>
      <p class="lead">Thank you. A Rare Society concierge will contact you shortly to confirm availability, share authentication paperwork and arrange a private viewing or insured delivery.</p>
      <div class="summary-box">
        <div><span>Reference</span><strong>${ref}</strong></div>
        <div><span>Pieces</span><strong>${n}</strong></div>
        <div><span>Total</span><strong>${fmt(total)}</strong></div>
      </div>
      <p class="demo-note">No payment is taken online. Every purchase is confirmed personally by our concierge.</p>
      <button class="btn btn-gold modal-close">Continue browsing</button>
    </div>`);
  Cart.clear();
}

/* ---------------- Modal / quick view ---------------- */
function openModal(html) {
  const m = $(".modal"); $(".modal-card", m).innerHTML = html;
  m.classList.add("open"); m.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}
function closeModal() {
  const m = $(".modal"); if (!m) return;
  m.classList.remove("open"); m.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}
function quickView(id) {
  const p = byId(id); if (!p) return;
  const saving = p.retail ? Math.round((1 - p.price / p.retail) * 100) : null;
  openModal(`
    <button class="modal-close icon-btn" aria-label="Close">✕</button>
    <div class="qv">
      <div class="qv-art" data-zoom="${p.id}">${productArt(p, 900, 1000, "(max-width: 860px) 100vw, 50vw")}<span class="zoom-hint"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4M11 8v6M8 11h6"/></svg>Tap to zoom</span></div>
      <div class="qv-info">
        <span class="eyebrow">${esc(p.brand)} · ${CATEGORIES[p.category].label}</span>
        <h2>${esc(p.name)}</h2>
        <div class="qv-price">${money(p.price)} ${saving ? `<span class="muted">Est. retail ${money(p.retail)} · save ${saving}%</span>` : `<span class="muted">Rare piece · price on market value</span>`}</div>
        <p>${esc(p.details)}</p>
        <dl class="specs">
          <div><dt>Condition</dt><dd>${p.condition}</dd></div>
          <div><dt>Year</dt><dd>${p.year}</dd></div>
          <div><dt>Reference</dt><dd>${p.id.toUpperCase()}</dd></div>
          <div><dt>Authenticated</dt><dd>Yes, in-house</dd></div>
        </dl>
        ${Cart.items.includes(p.id) ? `<button class="btn btn-gold btn-block added" data-add="${p.id}">In your bag</button>` : `<button class="btn btn-gold btn-block" data-add="${p.id}">Add to bag</button>`}
        <button class="btn btn-outline btn-block qv-cmp${Compare.has(p.id) ? " on" : ""}" data-compare="${p.id}" style="margin-top:10px">${Compare.has(p.id) ? "Remove from compare" : "Add to compare"}</button>
        <p class="fine">Insured delivery across Kuwait and the GCC · Private viewing on request</p>
      </div>
    </div>`);
}

/* ---------------- Product cards ---------------- */
function cardHTML(p, i = 0) {
  return `<article class="product-card reveal" style="--d:${(i % 4) * 80}ms">
    <a href="#" class="card-media" data-view="${p.id}" aria-label="View ${esc(p.brand)} ${esc(p.name)}">
      ${productArt(p)}
      <span class="badge">${p.condition}</span>
      <span class="quick">Quick view</span>
    </a>
    <button class="cmp-btn${Compare.has(p.id) ? " on" : ""}" data-compare="${p.id}" aria-pressed="${Compare.has(p.id)}" title="Compare"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M7 4v16M17 4v16M3 8h8M13 16h8"/></svg><span>Compare</span></button>
    <div class="card-body">
      <span class="eyebrow">${esc(p.brand)}</span>
      <h3><a href="#" data-view="${p.id}">${esc(p.name)}</a></h3>
      <div class="card-foot">
        <span class="price">${money(p.price)}</span>
        <button class="add-btn${Cart.items.includes(p.id) ? " added" : ""}" data-add="${p.id}" aria-label="Add ${esc(p.name)} to bag">${Cart.items.includes(p.id) ? `<span class="tick">✓</span> In your bag` : "Add to bag"}</button>
      </div>
    </div>
  </article>`;
}

/* ---------------- Page: home ---------------- */
function initHome() {
  const grid = $("#featured-grid");
  if (grid) { grid.innerHTML = PRODUCTS.filter(p => p.featured).slice(0, 8).map(cardHTML).join(""); }
  $$(".cat-tile").forEach(t => {
    const c = t.dataset.cat, p = PRODUCTS.find(x => x.category === c && x.featured) || PRODUCTS.find(x => x.category === c);
    const holder = $(".cat-art", t); if (holder) holder.innerHTML = productArt(p, 700, 1000, "(max-width: 1080px) 50vw, 25vw");
    const n = $(".cat-count", t); if (n) n.textContent = PRODUCTS.filter(x => x.category === c).length + " pieces";
  });
  // count-up stats
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; io.unobserve(e.target);
    const el = e.target, end = +el.dataset.count, dur = 1600, t0 = performance.now();
    const step = t => { const k = Math.min(1, (t - t0) / dur); el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))).toLocaleString() + (el.dataset.suffix || ""); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }), { threshold: .6 });
  $$("[data-count]").forEach(el => io.observe(el));
}

/* ---------------- Page: shop ---------------- */
function initShop() {
  const grid = $("#shop-grid"); if (!grid) return;
  const params = new URLSearchParams(location.search);
  const state = { cat: params.get("c") || "all", brand: "all", sort: "featured", q: "" };

  const brands = [...new Set(PRODUCTS.map(p => p.brand))].sort();
  $("#brand-filter").innerHTML = `<option value="all">All maisons</option>` + brands.map(b => `<option>${esc(b)}</option>`).join("");

  $$(".chip").forEach(ch => {
    ch.classList.toggle("active", ch.dataset.cat === state.cat);
    ch.addEventListener("click", () => {
      state.cat = ch.dataset.cat;
      $$(".chip").forEach(c => c.classList.toggle("active", c === ch));
      history.replaceState(null, "", state.cat === "all" ? "shop.html" : `shop.html?c=${state.cat}`);
      draw();
    });
  });
  $("#brand-filter").addEventListener("change", e => { state.brand = e.target.value; draw(); });
  $("#sort").addEventListener("change", e => { state.sort = e.target.value; draw(); });
  $("#search").addEventListener("input", e => { state.q = e.target.value.trim().toLowerCase(); draw(); });

  function draw() {
    let list = PRODUCTS.filter(p =>
      (state.cat === "all" || p.category === state.cat) &&
      (state.brand === "all" || p.brand === state.brand) &&
      (!state.q || (p.brand + " " + p.name).toLowerCase().includes(state.q)));
    if (state.sort === "low") list.sort((a, b) => a.price - b.price);
    if (state.sort === "high") list.sort((a, b) => b.price - a.price);
    if (state.sort === "new") list.sort((a, b) => b.year - a.year);
    if (state.sort === "featured") list.sort((a, b) => (b.featured | 0) - (a.featured | 0));
    $("#result-count").textContent = `${list.length} ${list.length === 1 ? "piece" : "pieces"}`;
    $("#shop-title").textContent = state.cat === "all" ? "The Collection" : CATEGORIES[state.cat].label;
    grid.innerHTML = list.length ? list.map(cardHTML).join("") : `<p class="empty">No pieces match your search. Our concierge can source it for you. <a href="contact.html">Make a request</a>.</p>`;
    observeReveals();
  }
  draw();
}

/* ---------------- Page: sell ---------------- */
function initSell() {
  const form = $("#consign-form");
  const calc = $("#calc-price");
  if (calc) {
    const out = () => {
      const v = Math.max(0, +calc.value || 0);
      const rate = v >= 5000 ? .15 : v >= 1000 ? .20 : .25;
      $("#calc-rate").textContent = Math.round(rate * 100) + "%";
      $("#calc-fee").textContent = fmtKWD(v * rate);
      $("#calc-you").textContent = fmtKWD(v * (1 - rate));
    };
    calc.addEventListener("input", out); out();
  }
  const photos = $("#photos");
  if (photos) photos.addEventListener("change", () => {
    const list = $("#photo-list"); list.innerHTML = "";
    [...photos.files].slice(0, 6).forEach(f => {
      const url = URL.createObjectURL(f);
      list.insertAdjacentHTML("beforeend", `<img src="${url}" alt="Preview of ${esc(f.name)}">`);
    });
  });
  if (form) form.addEventListener("submit", e => {
    e.preventDefault();
    if (!validate(form)) return;
    const d = Object.fromEntries(new FormData(form));
    const ref = "RS-C" + Math.floor(10000 + Math.random() * 89999);
    openModal(`
      <button class="modal-close icon-btn" aria-label="Close">✕</button>
      <div class="modal-centre">
        <img src="assets/logo/rare-society-monogram-gold.svg" alt="" width="70">
        <h2>Thank you, ${esc(d.name.split(" ")[0])}</h2>
        <p class="lead">Your ${esc(d.brand)} ${esc(d.category.toLowerCase())} submission has been received. A concierge will contact you within 24 hours to arrange an evaluation.</p>
        <div class="summary-box"><div><span>Submission</span><strong>${ref}</strong></div><div><span>Next step</span><strong>Evaluation</strong></div></div>
        <button class="btn btn-gold modal-close">Close</button>
      </div>`);
    form.reset(); $("#photo-list").innerHTML = "";
  });
}

/* ---------------- Page: contact ---------------- */
function initContact() {
  const form = $("#contact-form"); if (!form) return;
  form.addEventListener("submit", e => {
    e.preventDefault(); if (!validate(form)) return;
    form.innerHTML = `<div class="form-done"><img src="assets/logo/rare-society-monogram-gold.svg" alt="" width="56"><h3>Message received</h3><p>Our concierge will reply within one business day.</p></div>`;
  });
}

function validate(form) {
  let ok = true;
  $$("[required]", form).forEach(f => {
    const bad = !f.value.trim() || (f.type === "email" && !/^\S+@\S+\.\S+$/.test(f.value)) || (f.type === "checkbox" && !f.checked);
    f.closest(".field")?.classList.toggle("invalid", bad);
    if (bad && ok) { f.focus(); ok = false; }
  });
  if (!ok) toast("Please complete the highlighted fields");
  return ok;
}

/* ---------------- Effects ---------------- */
let toastTimer;
function toast(msg) {
  const t = $(".toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
}
let revealIO;
function observeReveals() {
  revealIO ||= new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); revealIO.unobserve(e.target); } }), { threshold: .12, rootMargin: "0px 0px -40px 0px" });
  $$(".reveal:not(.in)").forEach(el => revealIO.observe(el));
}
function parallax() {
  const els = $$("[data-parallax]"); if (!els.length || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const run = () => { const y = window.scrollY; els.forEach(el => el.style.transform = `translate3d(0, ${y * +el.dataset.parallax}px, 0)`); };
  window.addEventListener("scroll", () => requestAnimationFrame(run), { passive: true });
}

/* ---------------- Dark mode ---------------- */
function toggleTheme() {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.classList.add("theme-anim");
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem("rs-theme", next); } catch (e) {}
  syncThemeBtn();
  setTimeout(() => document.documentElement.classList.remove("theme-anim"), 700);
}
function syncThemeBtn() {
  const dark = document.documentElement.dataset.theme === "dark", b = $(".theme-btn");
  if (!b) return;
  b.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
  b.title = dark ? "Light mode" : "Dark mode";
}

/* ---------------- Compare ---------------- */
const CMP_KEY = "rs-compare", CMP_MAX = 3;
const Compare = {
  ids: (() => { try { return JSON.parse(localStorage.getItem(CMP_KEY) || "[]").filter(id => byId(id)); } catch (e) { return []; } })(),
  has(id) { return this.ids.includes(id); },
  save() { try { localStorage.setItem(CMP_KEY, JSON.stringify(this.ids)); } catch (e) {} renderCompareBar(); syncCompareButtons(); },
  toggle(id) {
    if (this.has(id)) { this.ids = this.ids.filter(i => i !== id); }
    else {
      if (this.ids.length >= CMP_MAX) { toast(`You can compare up to ${CMP_MAX} pieces. Remove one first.`); pulseBar(); return; }
      this.ids.push(id); pulseBar();
    }
    this.save();
    if ($(".modal.open .cmp-table")) { this.ids.length ? openCompare() : closeModal(); }
  },
  clear() { this.ids = []; this.save(); }
};
function syncCompareButtons() {
  $$("[data-compare]").forEach(b => {
    const on = Compare.has(b.dataset.compare);
    b.classList.toggle("on", on); b.setAttribute("aria-pressed", on);
    if (b.classList.contains("qv-cmp")) b.textContent = on ? "Remove from compare" : "Add to compare";
  });
}
function pulseBar() { const b = $(".cmp-bar"); if (!b) return; b.classList.remove("pulse"); void b.offsetWidth; b.classList.add("pulse"); }
function renderCompareBar() {
  let bar = $(".cmp-bar");
  if (!bar) {
    document.body.insertAdjacentHTML("beforeend", `<div class="cmp-bar" role="region" aria-label="Compare"><div class="cmp-slots"></div><div class="cmp-actions"><span class="cmp-label"></span><button class="btn btn-gold cmp-go">Compare</button><button class="link-btn cmp-clear">Clear</button></div></div>`);
    bar = $(".cmp-bar");
    $(".cmp-go", bar).addEventListener("click", openCompare);
    $(".cmp-clear", bar).addEventListener("click", () => Compare.clear());
  }
  const n = Compare.ids.length;
  bar.classList.toggle("show", n > 0);
  document.body.classList.toggle("has-cmp", n > 0);
  $(".cmp-label", bar).textContent = n < 2 ? "Pick at least 2 pieces" : `${n} pieces selected`;
  $(".cmp-go", bar).disabled = n < 2;
  $(".cmp-slots", bar).innerHTML = [...Array(CMP_MAX)].map((_, i) => {
    const p = byId(Compare.ids[i]);
    return p ? `<div class="cmp-slot filled"><img src="${imgUrl(p, 120, 120)}" alt=""><div><span class="eyebrow">${esc(p.brand)}</span><p>${esc(p.name)}</p></div><button class="cmp-x" data-compare="${p.id}" aria-label="Remove ${esc(p.name)} from compare">✕</button></div>`
             : `<div class="cmp-slot cmp-empty"><span>+</span> Add a piece</div>`;
  }).join("");
}
function openCompare() {
  const items = Compare.ids.map(byId).filter(Boolean);
  if (items.length < 2) return;
  const best = Math.min(...items.map(p => p.price));
  const row = (label, fn) => `<tr><th scope="row">${label}</th>${items.map(p => `<td>${fn(p)}</td>`).join("")}</tr>`;
  openModal(`
    <button class="modal-close icon-btn" aria-label="Close">✕</button>
    <div class="cmp-wrap">
      <span class="eyebrow">Side by side</span>
      <h2>Compare pieces</h2>
      <div class="scroll"><table class="cmp-table" style="--n:${items.length}">
        <thead><tr><th></th>${items.map(p => `<th scope="col"><div class="cmp-img">${productArt(p, 500, 540, "220px")}</div><span class="eyebrow">${esc(p.brand)}</span><h3>${esc(p.name)}</h3><button class="link-btn" data-compare="${p.id}">Remove</button></th>`).join("")}</tr></thead>
        <tbody>
          ${row("Price", p => `<strong class="cmp-price">${money(p.price)}</strong>${p.price === best ? ` <span class="cmp-tag">Best price</span>` : ""}`)}
          ${row("Est. retail", p => p.retail ? money(p.retail) : "Not available")}
          ${row("You save", p => p.retail ? `${Math.round((1 - p.price / p.retail) * 100)}%` : "–")}
          ${row("Category", p => CATEGORIES[p.category].label)}
          ${row("Condition", p => p.condition)}
          ${row("Year", p => p.year)}
          ${row("Details", p => `<span class="cmp-details">${esc(p.details)}</span>`)}
          ${row("Reference", p => p.id.toUpperCase())}
          <tr><th></th>${items.map(p => `<td>${Cart.items.includes(p.id) ? `<button class="btn btn-gold btn-block added" data-add="${p.id}">In your bag</button>` : `<button class="btn btn-gold btn-block" data-add="${p.id}">Add to bag</button>`}</td>`).join("")}</tr>
        </tbody>
      </table></div>
    </div>`);
}

/* ---------------- Photo zoom (quick view) ---------------- */
function initZoom() {
  const setOrigin = (box, x, y) => {
    const r = box.getBoundingClientRect(), img = box.querySelector("img");
    img.style.transformOrigin = `${Math.max(0, Math.min(100, (x - r.left) / r.width * 100))}% ${Math.max(0, Math.min(100, (y - r.top) / r.height * 100))}%`;
  };
  const sharpen = box => {
    const img = box.querySelector("img"), p = byId(box.dataset.zoom);
    if (p && !img.dataset.hi) { img.dataset.hi = 1; img.srcset = ""; img.src = imgUrl(p, 1600, 1780); }
  };
  document.addEventListener("click", e => {
    const box = e.target.closest(".qv-art"); if (!box) return;
    const on = box.classList.toggle("zoomed");
    if (on) { sharpen(box); setOrigin(box, e.clientX, e.clientY); }
  });
  document.addEventListener("mousemove", e => {
    const box = e.target.closest(".qv-art.zoomed"); if (box) setOrigin(box, e.clientX, e.clientY);
  });
  document.addEventListener("touchmove", e => {
    const box = e.target.closest(".qv-art.zoomed"); if (!box || e.touches.length > 1) return;
    e.preventDefault(); setOrigin(box, e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: false });
}

/* ---------------- Boot ---------------- */
document.addEventListener("DOMContentLoaded", () => {
  injectChrome();
  renderCart(); renderCompareBar();
  initHome(); initShop(); initSell(); initContact();
  observeReveals(); if (innerWidth > 860) parallax(); initZoom();
  requestAnimationFrame(() => document.body.classList.add("loaded"));
  window.addEventListener("storage", e => { if (e.key === CART_KEY) { Cart.items = JSON.parse(e.newValue || "[]"); renderCart(); } });
});
