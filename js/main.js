/* ============================================================
   Rare Society — site behaviour
   Cart is stored in localStorage. There is NO real checkout:
   this is a university demo and no payment is ever collected.
   ============================================================ */

const CART_KEY = "rs-demo-cart";
const fmt = n => "KWD " + n.toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 3 });
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const byId = id => PRODUCTS.find(p => p.id === id);

/* ---------------- Cart state ---------------- */
const Cart = {
  items: JSON.parse(localStorage.getItem(CART_KEY) || "[]"),
  save() { localStorage.setItem(CART_KEY, JSON.stringify(this.items)); renderCart(); },
  add(id) {
    // Pre-owned pieces are one of a kind, so quantity is always 1.
    if (this.items.includes(id)) { toast("This piece is already in your bag"); openCart(); return; }
    this.items.push(id); this.save();
    const p = byId(id); toast(`${p.brand} ${p.name} added to your bag`);
    bumpCount();
  },
  remove(id) { this.items = this.items.filter(i => i !== id); this.save(); },
  clear() { this.items = []; this.save(); },
  total() { return this.items.reduce((s, id) => s + (byId(id)?.price || 0), 0); }
};

/* ---------------- Shared chrome ---------------- */
function injectChrome() {
  const page = document.body.dataset.page;
  const nav = [["index.html", "Home", "home"], ["shop.html", "Shop", "shop"], ["sell.html", "Sell with us", "sell"], ["about.html", "About", "about"], ["contact.html", "Contact", "contact"]];

  document.body.insertAdjacentHTML("afterbegin", `
    <div class="demo-bar" role="note"><span class="long">University student project · Demo website only · Listings are fictional and no payments are taken</span><span class="short">Student project · Demo only · No real sales</span></div>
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
    </div>
    <aside class="cart-drawer" aria-label="Shopping bag" aria-hidden="true">
      <div class="cart-head"><h3>Your Bag</h3><button class="icon-btn cart-close" aria-label="Close bag">✕</button></div>
      <div class="cart-items"></div>
      <div class="cart-foot">
        <div class="cart-row"><span>Subtotal</span><strong class="cart-total">KWD 0</strong></div>
        <p class="fine">Complimentary authentication and insured delivery within Kuwait.</p>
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
          <p>hello@raresociety.example</p>
        </div>
      </div>
      <div class="container footer-bottom">
        <span>© ${new Date().getFullYear()} Rare Society · Student project for academic purposes</span>
        <span>Brand names describe items only. No affiliation with any brand is implied.</span>
      </div>
    </footer>
    <div class="modal" aria-hidden="true" role="dialog" aria-modal="true"><div class="modal-card"></div></div>
  `);

  $(".cart-btn").addEventListener("click", openCart);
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
    if (add) { e.preventDefault(); Cart.add(add.dataset.add); }
    const view = e.target.closest("[data-view]");
    if (view && !add) { e.preventDefault(); quickView(view.dataset.view); }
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
  const c = $(".cart-count"); c.classList.remove("bump"); void c.offsetWidth; c.classList.add("bump");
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
      <div class="cart-thumb">${productArt(p)}</div>
      <div class="cart-info">
        <span class="eyebrow">${esc(p.brand)}</span>
        <p>${esc(p.name)}</p>
        <span class="muted">${p.condition} · ${p.year}</span>
        <strong>${fmt(p.price)}</strong>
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
      <p class="lead">Thank you. In a live service, a Rare Society concierge would now contact you to arrange authentication paperwork, viewing and insured delivery.</p>
      <div class="summary-box">
        <div><span>Reference</span><strong>${ref}</strong></div>
        <div><span>Pieces</span><strong>${n}</strong></div>
        <div><span>Total</span><strong>${fmt(total)}</strong></div>
      </div>
      <p class="demo-note">This is a student demo. No order has been placed and no payment has been taken.</p>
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
      <div class="qv-art">${productArt(p)}</div>
      <div class="qv-info">
        <span class="eyebrow">${esc(p.brand)} · ${CATEGORIES[p.category].label}</span>
        <h2>${esc(p.name)}</h2>
        <div class="qv-price">${fmt(p.price)} ${saving ? `<span class="muted">Est. retail ${fmt(p.retail)} · save ${saving}%</span>` : `<span class="muted">Price on rarity</span>`}</div>
        <p>${esc(p.details)}</p>
        <dl class="specs">
          <div><dt>Condition</dt><dd>${p.condition}</dd></div>
          <div><dt>Year</dt><dd>${p.year}</dd></div>
          <div><dt>Reference</dt><dd>${p.id.toUpperCase()}</dd></div>
          <div><dt>Authenticated</dt><dd>Yes, in-house</dd></div>
        </dl>
        <button class="btn btn-gold btn-block" data-add="${p.id}">Add to bag</button>
        <p class="fine">Demo listing for a university project. Illustration only.</p>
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
    <div class="card-body">
      <span class="eyebrow">${esc(p.brand)}</span>
      <h3><a href="#" data-view="${p.id}">${esc(p.name)}</a></h3>
      <div class="card-foot">
        <span class="price">${fmt(p.price)}</span>
        <button class="add-btn" data-add="${p.id}" aria-label="Add ${esc(p.name)} to bag">Add to bag</button>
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
    const holder = $(".cat-art", t); if (holder) holder.innerHTML = productArt(p);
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
      $("#calc-fee").textContent = fmt(Math.round(v * rate));
      $("#calc-you").textContent = fmt(Math.round(v * (1 - rate)));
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
        <p class="lead">Your ${esc(d.brand)} ${esc(d.category.toLowerCase())} submission has been received. A concierge would contact you within 24 hours to arrange an evaluation.</p>
        <div class="summary-box"><div><span>Submission</span><strong>${ref}</strong></div><div><span>Next step</span><strong>Evaluation</strong></div></div>
        <p class="demo-note">Student demo: nothing was sent or stored.</p>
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
    form.innerHTML = `<div class="form-done"><img src="assets/logo/rare-society-monogram-gold.svg" alt="" width="56"><h3>Message received</h3><p>Our concierge would reply within one business day. (Demo: nothing was sent.)</p></div>`;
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

/* ---------------- Boot ---------------- */
document.addEventListener("DOMContentLoaded", () => {
  injectChrome();
  renderCart();
  initHome(); initShop(); initSell(); initContact();
  observeReveals(); parallax();
  requestAnimationFrame(() => document.body.classList.add("loaded"));
  window.addEventListener("storage", e => { if (e.key === CART_KEY) { Cart.items = JSON.parse(e.newValue || "[]"); renderCart(); } });
});
