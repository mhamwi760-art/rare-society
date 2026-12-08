/* ============================================================
   Rare Society — demo catalogue
   STUDENT PROJECT: every listing below is fictional sample data.
   Prices are illustrative only. Brand names are used as text to
   describe the type of item; no affiliation is implied.
   ============================================================ */

const PRODUCTS = [
  // ---------- Handbags ----------
  { id: "rs-101", brand: "Chanel", name: "Classic Flap Medium, Caviar", category: "handbags", price: 2450, retail: 3350, condition: "Excellent", year: 2021, details: "Black caviar leather, gold-tone hardware. Box, dust bag and authenticity card included.", art: { type: "flap", color: "#141414", hw: "#c9a961" }, featured: true },
  { id: "rs-102", brand: "Hermès", name: "Birkin 30, Togo", category: "handbags", price: 9800, retail: null, condition: "Pristine", year: 2022, details: "Gold Togo leather with palladium hardware. Full set with receipt copy.", art: { type: "birkin", color: "#a8743f", hw: "#d8d8d8" }, featured: true },
  { id: "rs-103", brand: "Hermès", name: "Kelly 28 Sellier, Epsom", category: "handbags", price: 8600, retail: null, condition: "Excellent", year: 2020, details: "Noir Epsom leather, gold hardware. Shoulder strap, clochette, lock and keys.", art: { type: "kelly", color: "#1b1b1b", hw: "#c9a961" } },
  { id: "rs-104", brand: "Louis Vuitton", name: "Neverfull MM, Canvas", category: "handbags", price: 520, retail: 690, condition: "Very Good", year: 2019, details: "Coated canvas with natural leather trim. Light patina on handles.", art: { type: "tote", color: "#6b4a2f", hw: "#c9a961", trim: "#c99b6d" } },
  { id: "rs-105", brand: "Louis Vuitton", name: "Capucines MM", category: "handbags", price: 1650, retail: 2150, condition: "Pristine", year: 2023, details: "Taurillon leather in cream with signature closure. Strap included.", art: { type: "top", color: "#e9e1d2", hw: "#c9a961" }, featured: true },
  { id: "rs-106", brand: "Dior", name: "Lady Dior Medium, Cannage", category: "handbags", price: 1450, retail: 2000, condition: "Excellent", year: 2021, details: "Black lambskin with cannage stitching and pale gold charms.", art: { type: "lady", color: "#151515", hw: "#d6b77a" }, featured: true },
  { id: "rs-107", brand: "Dior", name: "Saddle Bag", category: "handbags", price: 980, retail: 1350, condition: "Very Good", year: 2020, details: "Oblique jacquard with leather trim. Adjustable strap.", art: { type: "saddle", color: "#2b3446", hw: "#c9a961" } },
  { id: "rs-108", brand: "Chanel", name: "Boy Bag Old Medium", category: "handbags", price: 1700, retail: 2300, condition: "Excellent", year: 2018, details: "Burgundy calfskin with ruthenium hardware.", art: { type: "flap", color: "#5c1a24", hw: "#8d8d8d" } },

  // ---------- Watches ----------
  { id: "rs-201", brand: "Rolex", name: "Submariner Date 41mm", category: "watches", price: 4600, retail: null, condition: "Excellent", year: 2022, details: "Oystersteel, black Cerachrom bezel. Box and warranty card.", art: { type: "dive", color: "#0f0f10", hw: "#cfd2d6" }, featured: true },
  { id: "rs-202", brand: "Rolex", name: "Datejust 41, Wimbledon", category: "watches", price: 3550, retail: null, condition: "Very Good", year: 2019, details: "Steel and white gold fluted bezel, slate dial with green numerals.", art: { type: "round", color: "#4a4f55", hw: "#cfd2d6", accent: "#2f6b45" } },
  { id: "rs-203", brand: "Rolex", name: "Cosmograph Daytona", category: "watches", price: 9200, retail: null, condition: "Pristine", year: 2023, details: "Oystersteel with white dial. Full set, unworn condition.", art: { type: "chrono", color: "#f2f0ea", hw: "#cfd2d6" } },
  { id: "rs-204", brand: "Cartier", name: "Santos Medium", category: "watches", price: 2150, retail: 2550, condition: "Excellent", year: 2021, details: "Steel case and bracelet with QuickSwitch leather strap.", art: { type: "square", color: "#f4f1ea", hw: "#cfd2d6" } },
  { id: "rs-205", brand: "Cartier", name: "Tank Must Large", category: "watches", price: 950, retail: 1150, condition: "Very Good", year: 2022, details: "Steel case, silver dial, black alligator-effect strap.", art: { type: "tank", color: "#f4f1ea", hw: "#cfd2d6" } },
  { id: "rs-206", brand: "Patek Philippe", name: "Nautilus, Blue Dial", category: "watches", price: 39000, retail: null, condition: "Excellent", year: 2018, details: "Steel case and integrated bracelet. Extract from the archives available.", art: { type: "naut", color: "#1d2f4f", hw: "#cfd2d6" }, featured: true },
  { id: "rs-207", brand: "Patek Philippe", name: "Calatrava, Rose Gold", category: "watches", price: 9500, retail: null, condition: "Pristine", year: 2020, details: "18k rose gold case, ivory dial, brown leather strap.", art: { type: "round", color: "#f3ead9", hw: "#d4a17a" } },

  // ---------- Jewellery ----------
  { id: "rs-301", brand: "Cartier", name: "Love Bracelet, Yellow Gold", category: "jewellery", price: 2050, retail: 2700, condition: "Excellent", year: 2020, details: "18k yellow gold, size 17. Screwdriver and certificate included.", art: { type: "bangle", color: "#d4af6a", hw: "#d4af6a" }, featured: true },
  { id: "rs-302", brand: "Cartier", name: "Juste un Clou Bracelet", category: "jewellery", price: 2600, retail: 3200, condition: "Pristine", year: 2022, details: "18k rose gold, size 16. Box and papers.", art: { type: "nail", color: "#d9a58a", hw: "#d9a58a" } },
  { id: "rs-303", brand: "Van Cleef & Arpels", name: "Vintage Alhambra, 10 Motifs", category: "jewellery", price: 6100, retail: 7500, condition: "Excellent", year: 2019, details: "Yellow gold with onyx motifs. Full set.", art: { type: "clover", color: "#121212", hw: "#d4af6a" }, featured: true },
  { id: "rs-304", brand: "Van Cleef & Arpels", name: "Sweet Alhambra Bracelet", category: "jewellery", price: 620, retail: 790, condition: "Very Good", year: 2021, details: "Yellow gold with carnelian motifs.", art: { type: "clover", color: "#b2402a", hw: "#d4af6a", small: true } },
  { id: "rs-305", brand: "Tiffany & Co.", name: "T Wire Bracelet", category: "jewellery", price: 480, retail: 620, condition: "Excellent", year: 2022, details: "18k rose gold, medium. Pouch and box.", art: { type: "bangle", color: "#e0b08f", hw: "#e0b08f", open: true } },
  { id: "rs-306", brand: "Tiffany & Co.", name: "HardWear Link Necklace", category: "jewellery", price: 1200, retail: 1500, condition: "Pristine", year: 2023, details: "18k yellow gold graduated links.", art: { type: "chain", color: "#d4af6a", hw: "#d4af6a" } },

  // ---------- Accessories ----------
  { id: "rs-401", brand: "Hermès", name: "Carré 90 Silk Scarf", category: "accessories", price: 160, retail: 210, condition: "Pristine", year: 2023, details: "Twill silk, hand-rolled edges. Boxed.", art: { type: "scarf", color: "#c65a2e", hw: "#efd9a7" } },
  { id: "rs-402", brand: "Hermès", name: "Reversible Belt, 32mm", category: "accessories", price: 280, retail: 360, condition: "Excellent", year: 2021, details: "Black / gold leather, brushed gold buckle. Size 85.", art: { type: "belt", color: "#141414", hw: "#c9a961" } },
  { id: "rs-403", brand: "Cartier", name: "Signature C Sunglasses", category: "accessories", price: 210, retail: 300, condition: "Very Good", year: 2020, details: "Gold-finish metal frame, brown gradient lenses.", art: { type: "glasses", color: "#5a3b26", hw: "#c9a961" } },
  { id: "rs-404", brand: "Chanel", name: "Pearl & Crystal Brooch", category: "accessories", price: 420, retail: null, condition: "Excellent", year: 2019, details: "Gold-tone metal with glass pearls and crystals.", art: { type: "brooch", color: "#f1ece2", hw: "#c9a961" } }
];

const CATEGORIES = {
  handbags:    { label: "Handbags",    blurb: "Chanel, Hermès, Louis Vuitton, Dior" },
  watches:     { label: "Watches",     blurb: "Rolex, Cartier, Patek Philippe" },
  jewellery:   { label: "Jewellery",   blurb: "Cartier, Van Cleef & Arpels, Tiffany & Co." },
  accessories: { label: "Accessories", blurb: "Selected designer pieces" }
};

/* ------------------------------------------------------------
   Product illustrations: hand-drawn SVGs so the demo uses no
   real brand photography or logos.
   ------------------------------------------------------------ */
function productArt(p) {
  const a = p.art, c = a.color, hw = a.hw, id = p.id;
  const light = isLight(c);
  const PALETTE = {
    handbags:    { soft: ["#f7e9e2", "#e9cdbf"], deep: ["#5a1d2a", "#2c0c14"] },
    watches:     { soft: ["#eef1f4", "#cdd6de"], deep: ["#1d3150", "#0c1729"] },
    jewellery:   { soft: ["#eaf0e6", "#c9d8c6"], deep: ["#165244", "#09281f"] },
    accessories: { soft: ["#f8edd6", "#e8d2a5"], deep: ["#3a2a1c", "#170f09"] }
  };
  const tone = PALETTE[p.category] || PALETTE.handbags;
  const bg = light ? tone.deep : tone.soft;
  const stroke = light ? "rgba(0,0,0,.18)" : "rgba(255,255,255,.08)";
  const shade = `url(#sh-${id})`;
  let body = "";

  switch (a.type) {
    case "flap":
      body = `
        <path d="M70 120 Q70 108 82 108 H218 Q230 108 230 120 V228 Q230 240 218 240 H82 Q70 240 70 228Z" fill="${c}"/>
        ${quilt(70,108,160,132,c)}
        <path d="M70 120 Q70 108 82 108 H218 Q230 108 230 120 V178 Q150 196 70 178Z" fill="${c}" stroke="${stroke}"/>
        ${quilt(70,108,160,72,c)}
        <rect x="136" y="168" width="28" height="18" rx="3" fill="${hw}"/>
        <path d="M95 108 C95 40 205 40 205 108" fill="none" stroke="${hw}" stroke-width="4" stroke-dasharray="7 3"/>
        <rect x="70" y="108" width="160" height="132" rx="12" fill="${shade}"/>`;
      break;
    case "birkin": case "kelly":
      body = `
        <path d="M110 112 C110 60 190 60 190 112" fill="none" stroke="${c}" stroke-width="12"/>
        <path d="M60 128 L240 128 L232 244 Q231 252 222 252 H78 Q69 252 68 244Z" fill="${c}"/>
        <path d="M60 128 L240 128 L236 168 Q150 182 64 168Z" fill="${c}" stroke="${stroke}" stroke-width="2"/>
        ${a.type === "birkin" ? `<rect x="88" y="150" width="124" height="8" rx="2" fill="${c}" stroke="${stroke}"/>` : `<path d="M120 150 h60" stroke="${stroke}" stroke-width="10"/>`}
        <rect x="140" y="146" width="20" height="16" rx="3" fill="${hw}"/>
        <circle cx="150" cy="172" r="6" fill="${hw}"/>
        <rect x="140" y="176" width="20" height="24" rx="4" fill="${hw}" opacity=".9"/>
        <path d="M60 128 L240 128 L232 244 Q231 252 222 252 H78 Q69 252 68 244Z" fill="${shade}"/>`;
      break;
    case "tote":
      body = `
        <path d="M105 110 C105 50 135 50 135 110 M165 110 C165 50 195 50 195 110" fill="none" stroke="${a.trim}" stroke-width="7"/>
        <path d="M52 110 H248 L230 250 H70Z" fill="${c}"/>
        ${monoPattern(52,110,196,140)}
        <path d="M52 110 H248 L246 124 H54Z" fill="${a.trim}"/>
        <path d="M52 110 H248 L230 250 H70Z" fill="${shade}"/>`;
      break;
    case "top":
      body = `
        <path d="M112 118 C112 64 188 64 188 118" fill="none" stroke="${c}" stroke-width="10"/>
        <path d="M112 118 C112 64 188 64 188 118" fill="none" stroke="rgba(0,0,0,.12)" stroke-width="10"/>
        <rect x="66" y="118" width="168" height="128" rx="10" fill="${c}"/>
        <path d="M66 128 Q66 118 76 118 H224 Q234 118 234 128 V166 H66Z" fill="${c}" stroke="rgba(0,0,0,.1)"/>
        <rect x="120" y="156" width="60" height="18" rx="4" fill="none" stroke="${hw}" stroke-width="5"/>
        <rect x="66" y="118" width="168" height="128" rx="10" fill="${shade}"/>`;
      break;
    case "lady":
      body = `
        <path d="M108 120 C108 66 192 66 192 120" fill="none" stroke="${c}" stroke-width="10"/>
        <path d="M70 120 H230 L224 244 Q223 252 214 252 H86 Q77 252 76 244Z" fill="${c}"/>
        ${cannage(70,120,160,132)}
        <g fill="${hw}"><circle cx="206" cy="146" r="4"/><rect x="194" y="150" width="9" height="9"/><circle cx="211" cy="162" r="6" fill="none" stroke="${hw}" stroke-width="2"/></g>
        <path d="M70 120 H230 L224 244 Q223 252 214 252 H86 Q77 252 76 244Z" fill="${shade}"/>`;
      break;
    case "saddle":
      body = `
        <path d="M80 110 C120 50 220 60 232 130" fill="none" stroke="${c}" stroke-width="7"/>
        <path d="M70 120 C70 96 120 92 150 104 C190 92 238 104 236 150 C234 210 200 252 140 252 C92 252 70 218 70 180Z" fill="${c}"/>
        ${monoPattern(70,96,166,156,true)}
        <rect x="172" y="110" width="22" height="12" rx="3" fill="${hw}"/>
        <path d="M70 120 C70 96 120 92 150 104 C190 92 238 104 236 150 C234 210 200 252 140 252 C92 252 70 218 70 180Z" fill="${shade}"/>`;
      break;
    case "dive": case "round": case "chrono": case "naut":
      body = watchRound(a);
      break;
    case "square": case "tank":
      body = watchSquare(a);
      break;
    case "bangle":
      body = `
        <ellipse cx="150" cy="160" rx="88" ry="62" fill="none" stroke="${c}" stroke-width="20"/>
        <ellipse cx="150" cy="160" rx="88" ry="62" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="2" transform="translate(0 -8)"/>
        ${a.open ? `<rect x="226" y="148" width="30" height="24" fill="${bg[0]}"/>
           <rect x="226" y="140" width="10" height="40" rx="3" fill="${c}"/>` :
          [0,1,2,3,4,5].map(i => { const t = i/6*Math.PI*2; return `<circle cx="${150+88*Math.cos(t)}" cy="${160+62*Math.sin(t)}" r="4" fill="rgba(0,0,0,.25)"/>`; }).join("")}`;
      break;
    case "nail":
      body = `
        <path d="M70 170 A80 64 0 1 1 214 206" fill="none" stroke="${c}" stroke-width="12"/>
        <path d="M214 206 L250 236" stroke="${c}" stroke-width="12" stroke-linecap="round"/>
        <path d="M62 162 L84 182" stroke="${c}" stroke-width="22" stroke-linecap="round"/>
        <path d="M70 170 A80 64 0 1 1 214 206" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="2"/>`;
      break;
    case "clover": {
      const n = a.small ? 1 : 5;
      let g = `<path d="M40 70 Q150 300 260 70" fill="none" stroke="${hw}" stroke-width="2"/>`;
      for (let i = 0; i < n; i++) {
        const t = n === 1 ? 0.5 : (i + 0.5) / n;
        const x = 40 + 220 * t, y = 70 + 2 * t * (1 - t) * 230 * 0.95;
        g += clover(x, y, a.small ? 40 : 24, c, hw);
      }
      body = g;
      break;
    }
    case "chain": {
      let g = "";
      for (let i = 0; i < 9; i++) {
        const t = i / 8, x = 50 + 200 * t, y = 80 + 4 * t * (1 - t) * 130;
        const s = 1 - Math.abs(t - .5) * .8;
        g += `<rect x="${x-14*s}" y="${y-10*s}" width="${28*s}" height="${20*s}" rx="${10*s}" fill="none" stroke="${c}" stroke-width="${6*s}" transform="rotate(${(t-.5)*-60} ${x} ${y})"/>`;
      }
      body = g;
      break;
    }
    case "scarf":
      body = `
        <g transform="rotate(-8 150 160)">
          <rect x="62" y="72" width="176" height="176" fill="${c}"/>
          <rect x="74" y="84" width="152" height="152" fill="none" stroke="${hw}" stroke-width="3"/>
          <circle cx="150" cy="160" r="44" fill="none" stroke="${hw}" stroke-width="3"/>
          <circle cx="150" cy="160" r="26" fill="${hw}" opacity=".6"/>
          ${[0,1,2,3,4,5,6,7].map(i=>`<path d="M150 160 L${150+70*Math.cos(i*Math.PI/4)} ${160+70*Math.sin(i*Math.PI/4)}" stroke="${hw}" stroke-width="2" opacity=".7"/>`).join("")}
          <rect x="62" y="72" width="176" height="176" fill="${shade}"/>
        </g>`;
      break;
    case "belt":
      body = `
        <path d="M40 200 C60 120 240 120 260 200" fill="none" stroke="${c}" stroke-width="22"/>
        <rect x="118" y="118" width="64" height="44" rx="4" fill="none" stroke="${hw}" stroke-width="10"/>
        <rect x="145" y="118" width="10" height="44" fill="${hw}"/>`;
      break;
    case "glasses":
      body = `
        <path d="M60 140 H240" stroke="${hw}" stroke-width="4"/>
        <ellipse cx="102" cy="168" rx="44" ry="36" fill="${c}" opacity=".85" stroke="${hw}" stroke-width="5"/>
        <ellipse cx="198" cy="168" rx="44" ry="36" fill="${c}" opacity=".85" stroke="${hw}" stroke-width="5"/>
        <path d="M140 160 Q150 150 160 160" fill="none" stroke="${hw}" stroke-width="4"/>
        <ellipse cx="88" cy="156" rx="14" ry="7" fill="rgba(255,255,255,.25)"/>
        <ellipse cx="184" cy="156" rx="14" ry="7" fill="rgba(255,255,255,.25)"/>`;
      break;
    case "brooch":
      body = `
        <circle cx="150" cy="160" r="70" fill="none" stroke="${hw}" stroke-width="6"/>
        ${[...Array(12)].map((_, i) => { const t = i / 12 * Math.PI * 2; return `<circle cx="${150 + 70 * Math.cos(t)}" cy="${160 + 70 * Math.sin(t)}" r="11" fill="${c}" stroke="rgba(0,0,0,.15)"/>`; }).join("")}
        <circle cx="150" cy="160" r="22" fill="${hw}"/>
        <circle cx="150" cy="160" r="12" fill="${c}"/>`;
      break;
  }

  return `<svg viewBox="0 0 300 320" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustration of ${esc(p.brand)} ${esc(p.name)}">
    <defs>
      <radialGradient id="bg-${id}" cx="50%" cy="38%" r="75%"><stop offset="0" stop-color="${bg[0]}"/><stop offset="1" stop-color="${bg[1]}"/></radialGradient>
      <linearGradient id="sh-${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient>
    </defs>
    <rect width="300" height="320" fill="url(#bg-${id})"/>
    <ellipse cx="150" cy="270" rx="100" ry="10" fill="#000" opacity=".12"/>
    ${body}
  </svg>`;
}

function watchRound(a) {
  const c = a.color, hw = a.hw, dial = c;
  const lightDial = isLight(c);
  const mark = lightDial ? "#222" : "#eee";
  let ticks = "";
  for (let i = 0; i < 12; i++) {
    const t = i / 12 * Math.PI * 2, x1 = 150 + 46 * Math.sin(t), y1 = 160 - 46 * Math.cos(t), x2 = 150 + 54 * Math.sin(t), y2 = 160 - 54 * Math.cos(t);
    ticks += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${a.accent || mark}" stroke-width="${i % 3 ? 3 : 5}"/>`;
  }
  const bezel = a.type === "dive" ? `<circle cx="150" cy="160" r="70" fill="#111"/>${[...Array(60)].map((_, i) => i % 5 ? "" : `<rect x="148.5" y="94" width="3" height="${i ? 6 : 9}" fill="#ddd" transform="rotate(${i * 6} 150 160)"/>`).join("")}` :
    a.type === "naut" ? `<path d="M150 88 Q222 88 222 160 Q222 232 150 232 Q78 232 78 160 Q78 88 150 88Z" fill="${hw}"/>` :
    `<circle cx="150" cy="160" r="70" fill="${hw}"/>${a.accent ? [...Array(48)].map((_, i) => `<rect x="149" y="91" width="2" height="8" fill="rgba(0,0,0,.2)" transform="rotate(${i * 7.5} 150 160)"/>`).join("") : ""}`;
  const strap = a.type === "round" && a.hw === "#d4a17a" ? "#5b3a22" : hw;
  const subs = a.type === "chrono" ? `<circle cx="128" cy="164" r="12" fill="none" stroke="#222" stroke-width="2"/><circle cx="172" cy="164" r="12" fill="none" stroke="#222" stroke-width="2"/><circle cx="150" cy="186" r="12" fill="none" stroke="#222" stroke-width="2"/>` : "";
  const stripes = a.type === "naut" ? [...Array(10)].map((_, i) => `<line x1="100" y1="${125 + i * 8}" x2="200" y2="${125 + i * 8}" stroke="rgba(0,0,0,.25)" stroke-width="2"/>`).join("") : "";
  return `
    <rect x="114" y="10" width="72" height="90" rx="6" fill="${strap}"/>
    <rect x="114" y="220" width="72" height="90" rx="6" fill="${strap}"/>
    ${strap === hw ? [...Array(6)].map((_, i) => `<line x1="114" y1="${20 + i * 14}" x2="186" y2="${20 + i * 14}" stroke="rgba(0,0,0,.15)"/><line x1="114" y1="${232 + i * 14}" x2="186" y2="${232 + i * 14}" stroke="rgba(0,0,0,.15)"/>`).join("") : ""}
    <rect x="216" y="152" width="12" height="16" rx="3" fill="${hw}"/>
    ${bezel}
    <circle cx="150" cy="160" r="58" fill="${dial}"/>
    ${stripes}${ticks}${subs}
    <line x1="150" y1="160" x2="150" y2="122" stroke="${mark}" stroke-width="4" stroke-linecap="round"/>
    <line x1="150" y1="160" x2="182" y2="170" stroke="${mark}" stroke-width="3" stroke-linecap="round"/>
    <circle cx="150" cy="160" r="4" fill="${hw}"/>
    <circle cx="150" cy="160" r="70" fill="none" stroke="rgba(255,255,255,.25)" stroke-width="2"/>
    <path d="M100 120 A64 64 0 0 1 170 98" fill="none" stroke="rgba(255,255,255,.25)" stroke-width="5" stroke-linecap="round"/>`;
}

function watchSquare(a) {
  const c = a.color, hw = a.hw, tank = a.type === "tank";
  const strap = tank ? "#161616" : hw;
  let roman = "";
  const pts = [[150, 112], [184, 124], [196, 160], [184, 196], [150, 208], [116, 196], [104, 160], [116, 124]];
  pts.forEach(([x, y]) => roman += `<rect x="${x - 2}" y="${y - 6}" width="4" height="12" fill="#222" transform="rotate(${Math.atan2(y - 160, x - 150) * 180 / Math.PI + 90} ${x} ${y})"/>`);
  return `
    <rect x="118" y="10" width="64" height="100" rx="6" fill="${strap}"/>
    <rect x="118" y="210" width="64" height="100" rx="6" fill="${strap}"/>
    ${tank ? "" : [...Array(6)].map((_, i) => `<line x1="118" y1="${20 + i * 15}" x2="182" y2="${20 + i * 15}" stroke="rgba(0,0,0,.15)"/><line x1="118" y1="${222 + i * 15}" x2="182" y2="${222 + i * 15}" stroke="rgba(0,0,0,.15)"/>`).join("")}
    <rect x="${tank ? 96 : 86}" y="${tank ? 90 : 96}" width="${tank ? 108 : 128}" height="${tank ? 140 : 128}" rx="${tank ? 8 : 22}" fill="${hw}"/>
    ${tank ? "" : [[96, 106], [194, 106], [96, 204], [194, 204]].map(([x, y]) => `<circle cx="${x + 5}" cy="${y + 5}" r="4" fill="#9aa0a6"/>`).join("")}
    <rect x="${tank ? 114 : 102}" y="${tank ? 104 : 112}" width="${tank ? 72 : 96}" height="${tank ? 112 : 96}" rx="${tank ? 3 : 12}" fill="${c}"/>
    ${roman}
    <line x1="150" y1="160" x2="150" y2="130" stroke="#1d3a7a" stroke-width="3" stroke-linecap="round"/>
    <line x1="150" y1="160" x2="172" y2="168" stroke="#1d3a7a" stroke-width="3" stroke-linecap="round"/>
    <rect x="${tank ? 204 : 214}" y="152" width="10" height="16" rx="2" fill="${hw}"/>
    <circle cx="${tank ? 214 : 224}" cy="160" r="5" fill="#2a4fa8"/>`;
}

function quilt(x, y, w, h, c) {
  const s = 26; let d = "";
  for (let i = -h; i < w + h; i += s) { d += `M${x + i} ${y} L${x + i + h} ${y + h} M${x + i + h} ${y} L${x + i} ${y + h} `; }
  return `<clipPath id="q${x}${y}${h}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12"/></clipPath><path d="${d}" stroke="rgba(255,255,255,.09)" stroke-width="2" clip-path="url(#q${x}${y}${h})"/>`;
}
function cannage(x, y, w, h) {
  const s = 24; let d = "";
  for (let i = 0; i <= w; i += s) for (let j = 0; j <= h; j += s) d += `M${x + i} ${y + j} m-5 0 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0 `;
  let l = "";
  for (let i = -h; i < w + h; i += s) l += `M${x + i} ${y} L${x + i + h} ${y + h} M${x + i + h} ${y} L${x + i} ${y + h} `;
  return `<clipPath id="cn"><path d="M70 120 H230 L224 244 Q223 252 214 252 H86 Q77 252 76 244Z"/></clipPath><g clip-path="url(#cn)"><path d="${l}" stroke="rgba(255,255,255,.1)" stroke-width="2"/></g>`;
}
function monoPattern(x, y, w, h, curvy) {
  let g = ""; const s = 28;
  for (let i = 0; i < w; i += s) for (let j = 0; j < h; j += s) {
    const ox = x + i + ((j / s) % 2 ? s / 2 : 0), oy = y + j + 14;
    g += (i + j) % (s * 2) === 0 ? `<circle cx="${ox}" cy="${oy}" r="4" fill="none" stroke="rgba(230,200,150,.35)" stroke-width="1.5"/>` : `<path d="M${ox - 4} ${oy} L${ox} ${oy - 4} L${ox + 4} ${oy} L${ox} ${oy + 4}Z" fill="rgba(230,200,150,.3)"/>`;
  }
  const id = "mp" + x + y + w;
  return `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${curvy ? 60 : 0}"/></clipPath><g clip-path="url(#${id})">${g}</g>`;
}
function clover(x, y, r, c, hw) {
  const k = r * 0.5;
  return `<g transform="translate(${x} ${y})">
    ${[[0, -k], [k, 0], [0, k], [-k, 0]].map(([dx, dy]) => `<circle cx="${dx}" cy="${dy}" r="${k * 1.02}" fill="${hw}"/>`).join("")}
    ${[[0, -k], [k, 0], [0, k], [-k, 0]].map(([dx, dy]) => `<circle cx="${dx * 0.9}" cy="${dy * 0.9}" r="${k * 0.78}" fill="${c}"/>`).join("")}
    <circle r="${k * 0.5}" fill="${c}"/>
    ${[...Array(16)].map((_, i) => { const t = i / 16 * Math.PI * 2; return `<circle cx="${Math.cos(t) * k * 1.75}" cy="${Math.sin(t) * k * 1.75}" r="${r * 0.04}" fill="${hw}" opacity=".0"/>`; }).join("")}
  </g>`;
}
function isLight(hex) {
  const n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  return (r * 299 + g * 587 + b * 114) / 1000 > 150;
}
function esc(s) { return String(s).replace(/[&<>"]/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch])); }
