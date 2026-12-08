/* ============================================================
   Rare Society: catalogue
   Concept website for a university project. Listings and prices
   are illustrative. Photography from Unsplash (Unsplash License);
   photographers are credited on the About page.
   ============================================================ */

const PRODUCTS = [
  // ---------- Handbags ----------
  { id: "rs-101", brand: "Chanel", name: "Gabrielle Hobo, Beige & Black", category: "handbags", price: 2450, retail: 3350, condition: "Excellent", year: 2021, details: "Beige quilted calfskin with black trim and a double chain strap in mixed-tone metal. Dust bag and authenticity card included.", img: "1586413595198-1840407316e9", featured: true },
  { id: "rs-102", brand: "Chanel", name: "Classic Flap Medium, Black", category: "handbags", price: 2650, retail: 3350, condition: "Very Good", year: 2019, details: "Black leather with turn-lock closure. Light wear to corners, structure excellent.", img: "1590739225287-bd31519780c3" },
  { id: "rs-103", brand: "Chanel", name: "Quilted Tote with Charm", category: "handbags", price: 1850, retail: 2400, condition: "Excellent", year: 2022, details: "Beige quilted leather with gold-tone chain handles and signature charm.", img: "1758171692659-024183c2c272" },
  { id: "rs-104", brand: "Hermès", name: "Kelly 25, Rouge", category: "handbags", price: 7900, retail: null, condition: "Pristine", year: 2022, details: "Rouge leather with gold hardware. Lock, keys, clochette and shoulder strap. Full set.", img: "1584917865442-de89df76afd3", featured: true },
  { id: "rs-105", brand: "Louis Vuitton", name: "Monogram Top-Handle Bag", category: "handbags", price: 690, retail: 920, condition: "Very Good", year: 2018, details: "Monogram canvas with natural cowhide trim and brass hardware. Even patina on handles.", img: "1691480288782-142b953cf664", featured: true },
  { id: "rs-106", brand: "Louis Vuitton", name: "Monogram Handbag on Stand", category: "handbags", price: 1290, retail: 1650, condition: "Excellent", year: 2023, details: "Structured monogram top-handle with leather trim. Strap and dust bag included.", img: "1753718605172-86d37d27596d" },
  { id: "rs-107", brand: "Louis Vuitton", name: "Damier Graphite Pochette", category: "handbags", price: 420, retail: 560, condition: "Excellent", year: 2021, details: "Damier Graphite canvas clutch with zip closure. Perfect for evenings.", img: "1529025530948-67e8a5c69b58" },
  { id: "rs-108", brand: "Dior", name: "Lady Dior Medium, Rouge", category: "handbags", price: 1550, retail: 2100, condition: "Excellent", year: 2021, details: "Cannage-stitched leather with pale gold D.I.O.R. charms and detachable strap.", img: "1603009135528-7ad60fc1ffe4", featured: true },
  { id: "rs-109", brand: "Dior", name: "Top-Handle Bowling Bag", category: "handbags", price: 1180, retail: 1600, condition: "Pristine", year: 2023, details: "Pale grey leather with tonal stitching and silver hardware.", img: "1646243371362-f4261325d031" },
  { id: "rs-110", brand: "Gucci", name: "GG Marmont Shoulder Bag", category: "handbags", price: 520, retail: 760, condition: "Excellent", year: 2022, details: "Black matelassé chevron leather with antique gold Double G.", img: "1548036328-c9fa89d128fa" },

  // ---------- Watches ----------
  { id: "rs-201", brand: "Rolex", name: "Submariner Date 41mm", category: "watches", price: 4600, retail: null, condition: "Excellent", year: 2022, details: "Oystersteel with black Cerachrom bezel. Box and warranty card.", img: "1662384197911-e82189f4dc60", featured: true },
  { id: "rs-202", brand: "Rolex", name: "Submariner Date, Blue Two-Tone", category: "watches", price: 5900, retail: null, condition: "Very Good", year: 2020, details: "Yellow Rolesor with royal blue dial and bezel. Serviced 2025.", img: "1670404160620-a3a86428560e" },
  { id: "rs-203", brand: "Rolex", name: "Datejust 41, Everose Rolesor", category: "watches", price: 4950, retail: null, condition: "Excellent", year: 2021, details: "Steel and Everose gold with chocolate dial and fluted bezel.", img: "1600003014755-ba31aa59c4b6" },
  { id: "rs-204", brand: "Rolex", name: "Datejust 36, Diamond Dial", category: "watches", price: 5400, retail: null, condition: "Pristine", year: 2023, details: "Two-tone Jubilee bracelet, diamond-set dial and bezel. Full set.", img: "1773414685933-bfc3ccf89a3c" },
  { id: "rs-205", brand: "Rolex", name: "Oyster Perpetual 41, Blue", category: "watches", price: 2850, retail: null, condition: "Pristine", year: 2023, details: "Bright blue dial on Oyster bracelet. Unworn with box and card.", img: "1760541791863-424a4af5de1c" },
  { id: "rs-206", brand: "Patek Philippe", name: "Nautilus, Blue Dial", category: "watches", price: 39000, retail: null, condition: "Excellent", year: 2018, details: "Steel case and integrated bracelet with horizontally embossed blue dial.", img: "1626624386327-5204714bae9f", featured: true },
  { id: "rs-207", brand: "Cartier", name: "Santos de Cartier Medium", category: "watches", price: 2150, retail: 2550, condition: "Excellent", year: 2021, details: "Steel case and bracelet with QuickSwitch system.", img: "1687040481503-3595ef7b5672" },
  { id: "rs-208", brand: "Cartier", name: "Santos-Dumont Large", category: "watches", price: 1750, retail: 2150, condition: "Very Good", year: 2020, details: "Steel case, silvered Roman dial, black leather strap.", img: "1773414686135-cffd9fbe3590" },
  { id: "rs-209", brand: "Cartier", name: "Baignoire, Oval", category: "watches", price: 2400, retail: 3000, condition: "Excellent", year: 2022, details: "Oval case with Roman numerals and black leather strap.", img: "1759406069569-efb854b3410b" },
  { id: "rs-210", brand: "Omega", name: "Seamaster Planet Ocean Chrono", category: "watches", price: 1950, retail: 2700, condition: "Excellent", year: 2019, details: "Steel with blue ceramic bezel and chronograph complication.", img: "1523170335258-f5ed11844a49" },

  // ---------- Jewellery ----------
  { id: "rs-301", brand: "Tiffany & Co.", name: "Solitaire Diamond Ring", category: "jewellery", price: 3900, retail: 5100, condition: "Pristine", year: 2023, details: "Round brilliant diamond in platinum six-prong setting. Certificate included.", img: "1552234914-13f6e51124ec", featured: true },
  { id: "rs-302", brand: "Tiffany & Co.", name: "Diamond Line Bracelet", category: "jewellery", price: 2700, retail: 3600, condition: "Excellent", year: 2021, details: "Rose gold bracelet set with brilliant-cut diamonds.", img: "1611591437281-460bfbe1220a" },
  { id: "rs-303", brand: "Tiffany & Co.", name: "Pearl Strand Necklace", category: "jewellery", price: 880, retail: 1150, condition: "Excellent", year: 2020, details: "Graduated cultured pearls with 18k gold clasp. Boxed.", img: "1515562141207-7a88fb7ce338" },
  { id: "rs-304", brand: "Cartier", name: "Gold & Diamond Bangle Stack", category: "jewellery", price: 4200, retail: 5600, condition: "Excellent", year: 2022, details: "Set of 18k yellow gold bangles, two with pavé diamonds.", img: "1611107683227-e9060eccd846", featured: true },
  { id: "rs-305", brand: "Cartier", name: "Pavé Diamond Rings, Set of Three", category: "jewellery", price: 3100, retail: 4000, condition: "Pristine", year: 2023, details: "18k yellow gold with pavé diamond bands. Size 52.", img: "1543294001-f7cd5d7fb516" },
  { id: "rs-306", brand: "Cartier", name: "Gold Chain Bracelet", category: "jewellery", price: 1150, retail: 1500, condition: "Excellent", year: 2021, details: "18k yellow gold link bracelet with lobster clasp.", img: "1602173574767-37ac01994b2a" },
  { id: "rs-307", brand: "Van Cleef & Arpels", name: "Emerald Pendant", category: "jewellery", price: 5200, retail: 6800, condition: "Excellent", year: 2020, details: "Step-cut emerald pendant on 18k yellow gold chain.", img: "1599643477877-530eb83abc8e" },
  { id: "rs-308", brand: "Van Cleef & Arpels", name: "Coloured Gemstone Cocktail Rings", category: "jewellery", price: 2950, retail: null, condition: "Very Good", year: 2018, details: "A pair of 18k gold rings set with sapphire, tourmaline and citrine.", img: "1592317295760-5c1f677dfc78" },
  { id: "rs-309", brand: "Tiffany & Co.", name: "Diamond Tennis Bracelet", category: "jewellery", price: 4600, retail: 6100, condition: "Pristine", year: 2022, details: "Platinum bracelet with round and marquise diamonds.", img: "1573408301185-9146fe634ad0" },

  // ---------- Accessories ----------
  { id: "rs-401", brand: "Cartier", name: "Santos Sunglasses, Red Case", category: "accessories", price: 240, retail: 330, condition: "Excellent", year: 2022, details: "Gold-finish metal frame with brown lenses. Original red case.", img: "1732139637227-ff5c7522fd9d", featured: true },
  { id: "rs-402", brand: "Cartier", name: "Première Aviator Sunglasses", category: "accessories", price: 210, retail: 300, condition: "Very Good", year: 2020, details: "Gold-finish aviator frame with gradient lenses.", img: "1589642380614-4a8c2147b857" },
  { id: "rs-403", brand: "Hermès", name: "Reversible Belt, Vert", category: "accessories", price: 290, retail: 380, condition: "Excellent", year: 2021, details: "Green leather strap with polished gold buckle. Size 85.", img: "1752386223406-b3d94092d790" },
  { id: "rs-404", brand: "Louis Vuitton", name: "Leather Belt, Cognac", category: "accessories", price: 160, retail: 230, condition: "Very Good", year: 2019, details: "Cognac calf leather with palladium buckle. Size 90.", img: "1624222247344-550fb60583dc" }
];

const CATEGORIES = {
  handbags:    { label: "Handbags",    blurb: "Chanel, Hermès, Louis Vuitton, Dior" },
  watches:     { label: "Watches",     blurb: "Rolex, Cartier, Patek Philippe" },
  jewellery:   { label: "Jewellery",   blurb: "Cartier, Van Cleef & Arpels, Tiffany & Co." },
  accessories: { label: "Accessories", blurb: "Selected designer pieces" }
};

/* Photo for a product, served from the Unsplash CDN at the size needed. */
function imgUrl(p, w = 700, h = 760) {
  return `https://images.unsplash.com/photo-${p.img}?w=${w}&h=${h}&fit=crop&crop=entropy&auto=format&q=72`;
}
/* Whole photo, uncropped, for the full-screen zoom viewer. */
function imgFull(p, w = 1600) {
  return `https://images.unsplash.com/photo-${p.img}?w=${w}&fit=max&auto=format&q=80`;
}
function productArt(p, w = 700, h = 760, sizes = "(max-width: 560px) 50vw, (max-width: 1080px) 50vw, 25vw") {
  const r = h / w, set = [360, 560, 760].filter(x => x <= w * 1.1).map(x => `${imgUrl(p, x, Math.round(x * r))} ${x}w`).join(", ");
  return `<img src="${imgUrl(p, w, h)}" srcset="${set}" sizes="${sizes}" alt="${esc(p.brand)} ${esc(p.name)}" loading="lazy" decoding="async" onload="this.classList.add('ready');this.closest('.card-media,.cat-tile')?.classList.add('loaded')" onerror="this.classList.add('ready')">`;
}
function esc(s) { return String(s).replace(/[&<>"]/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch])); }

/* ------------------------------------------------------------
   Currencies. KWD is the base price. GCC currencies are pegged
   or near-pegged to the US dollar, so fixed rates stay close.
   ------------------------------------------------------------ */
const CURRENCIES = {
  KWD: { rate: 1,     name: "Kuwaiti Dinar" },
  SAR: { rate: 12.19, name: "Saudi Riyal" },
  AED: { rate: 11.94, name: "UAE Dirham" },
  QAR: { rate: 11.83, name: "Qatari Riyal" },
  BHD: { rate: 1.222, name: "Bahraini Dinar" },
  OMR: { rate: 1.250, name: "Omani Rial" },
  USD: { rate: 3.25,  name: "US Dollar" }
};
