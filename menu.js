/* =====================================================================
   CENOVNIK (cene za Železnik; za Zemun vidi LOKALI ispod)
   Ovde se menjaju cene i stavke menija. Svaka stavka:
     n: naziv,  p: cena u dinarima,  v: količina (nije obavezno),
     d: opis (nije obavezno),
     img: fotografija, npr. "img/meni/espresso.webp" (nije obavezno)
   Kategorija sa photos: false prikazuje kartice bez fotografija.
   Posle izmene sačuvaj fajl; sajt sam napravi kartice.
   Zatim pokreni:  node tools/render-menu.mjs
   da se isti meni upiše i u index.html (za Google i AI pretragu).
   ===================================================================== */
const MENU = [
  {
    id: "kafa", label: "Kafa", icon: "kafa",
    groups: [
      { title: "Kafa", items: [
        { n: "Domaća kafa", p: "110", img: "img/meni/domaca-kafa.webp" },
        { n: "Espresso / special", p: "125 / 155", img: "img/meni/espresso-special.webp" },
        { n: "Dupli espresso", p: "200 / 240", img: "img/meni/dupli-espresso.webp" },
        { n: "Macchiato", p: "135", img: "img/meni/macchiato.webp" },
        { n: "Espresso sa mlekom", p: "140", img: "img/meni/espresso-sa-mlekom.webp" },
        { n: "Cappuccino", p: "155", img: "img/meni/cappuccino.webp" },
        { n: "Coffee latte", p: "170", img: "img/meni/coffee-latte.webp" },
        { n: "Nescafe", p: "170", img: "img/meni/nescafe.webp" },
        { n: "Molinari decafe", p: "155", img: "img/meni/molinari-decafe.webp" },
      ] },
      { title: "Dodaci uz kafu", kind: "addons", items: [
        { n: "Mleko", p: "20", icon: "mleko", img: "img/meni/mleko.webp" },
        { n: "Sojino mleko", p: "25", icon: "soja", img: "img/meni/sojino-mleko.webp" },
        { n: "Šlag", p: "35", icon: "slag", img: "img/meni/slag.webp" },
      ] },
    ],
  },
  {
    id: "specijaliteti", label: "Specijaliteti od kafe", icon: "specijaliteti",
    groups: [
      { title: "Specijaliteti od kafe", items: [
        { n: "Irish coffee", p: "290", d: "žuti šećer, Jameson, espresso, slatka pavlaka, muskatni orah", img: "img/meni/irish-coffee.webp" },
        { n: "Mocha", p: "350", d: "espresso, topla čokolada, mleko, šlag", img: "img/meni/mocha.webp" },
        { n: "Ice coffee", p: "275", d: "espresso, led, mleko, sladoled od vanile, šlag", img: "img/meni/ice-coffee.webp" },
        { n: "Nutella coffee", p: "295", d: "espresso, nutela, mleko, nesquick", img: "img/meni/nutella-coffee.webp" },
        { n: "Caramel ice", p: "255", d: "karamela, espresso, mleko", img: "img/meni/caramel-ice.webp" },
      ] },
    ],
  },
  {
    id: "topli", label: "Topli napici", icon: "topli",
    groups: [
      { title: "Topli napici", items: [
        { n: "Čajevi", p: "165", d: "selekcija čajeva", img: "img/meni/cajevi.webp" },
        { n: "Topla čokolada", p: "180", d: "crna i bela", img: "img/meni/topla-cokolada.webp" },
        { n: "Nesquick", p: "160", img: "img/meni/nesquick.webp" },
      ] },
    ],
  },
  {
    id: "hladni", label: "Hladni napici", icon: "hladni",
    groups: [
      { title: "Sveže ceđeni sokovi", items: [
        { n: "Pomorandža", v: "0,3", p: "230", img: "img/meni/pomorandza.webp" },
        { n: "Limunada", v: "0,3", p: "200", img: "img/meni/limunada.webp" },
        { n: "Limunana", v: "0,3", p: "210", img: "img/meni/limunana.webp" },
        { n: "Grejp", v: "0,3", p: "235", img: "img/meni/grejp.webp" },
        { n: "Vitamin mix", v: "0,3", p: "265", d: "limun, pomorandža, grejp", img: "img/meni/vitamin-mix.webp" },
        { n: "Malina", v: "0,2", p: "290", img: "img/meni/malina.webp" },
      ] },
      { title: "Šejkovi", items: [
        { n: "Plazma", v: "0,3", p: "275", d: "mleko, slatka pavlaka, plazma, šlag", img: "img/meni/plazma.webp" },
        { n: "Plazma-banana", v: "0,3", p: "285", d: "mleko, slatka pavlaka, plazma, banana, šlag", img: "img/meni/plazma-banana.webp" },
        { n: "Oreo", v: "0,3", p: "295", d: "mleko, sladoled vanila, oreo, čokolada ili nesquick", img: "img/meni/oreo.webp" },
      ] },
      { title: "Smuti", items: [
        { n: "Spicy peachy", v: "0,3", p: "305", d: "breskva, đumbir, pomorandža, med", img: "img/meni/spicy-peachy.webp" },
        { n: "Pinky", v: "0,3", p: "305", d: "malina, ananas, med, soda", img: "img/meni/pinky.webp" },
        { n: "Blueberry", v: "0,3", p: "305", d: "borovnica, sladoled vanila, banana, jabuka", img: "img/meni/blueberry.webp" },
      ] },
      { title: "Domaći ledeni čajevi", items: [
        { n: "Passion fruit", v: "0,3", p: "245", d: "sirup od čaja, ceđeni limun, pire od marakuje", img: "img/meni/passion-fruit.webp" },
        { n: "Strawberry", v: "0,3", p: "245", d: "sirup od čaja, ceđeni limun, pire od jagode", img: "img/meni/strawberry.webp" },
      ] },
    ],
  },
  {
    id: "sokovi", label: "Sokovi i voda", icon: "sokovi",
    groups: [
      { title: "Bezalkoholna pića", items: [
        { n: "Cockta", v: "0,25", p: "175", img: "img/meni/cockta.webp" },
        { n: "Coca Cola / Coca Cola Zero", v: "0,25", p: "170", img: "img/meni/coca-cola-coca-cola-zero.webp" },
        { n: "Schweppes", v: "0,25", p: "170", d: "tonic, bitter lemon", img: "img/meni/schweppes.webp" },
        { n: "Fanta orange", v: "0,25", p: "170", img: "img/meni/fanta-orange.webp" },
        { n: "Sprite", v: "0,25", p: "170", img: "img/meni/sprite.webp" },
        { n: "Negazirani sokovi", v: "0,2", p: "180", d: "jabuka, jagoda, breskva, pomorandža, borovnica", img: "img/meni/negazirani-sokovi.webp" },
        { n: "Ice tea", v: "0,2", p: "180", img: "img/meni/ice-tea.webp" },
        { n: "Orangina", v: "0,25", p: "190", img: "img/meni/orangina.webp" },
        { n: "Red Bull", v: "0,25", p: "310", img: "img/meni/red-bull.webp" },
        { n: "Cedevita", v: "0,3", p: "155", d: "pomorandža, limun", img: "img/meni/cedevita.webp" },
      ] },
      { title: "Mineralne vode", items: [
        { n: "Rosa negazirana", v: "0,33", p: "135", img: "img/meni/rosa-negazirana.webp" },
        { n: "Römerquelle gazirana", v: "0,33", p: "145", img: "img/meni/romerquelle-gazirana.webp" },
        { n: "Römerquelle limunska trava", v: "0,33", p: "150", img: "img/meni/romerquelle-limunska-trava.webp" },
      ] },
    ],
  },
  {
    id: "pivo-vino", label: "Pivo, vino i cider", icon: "pivo", photos: false,
    groups: [
      { title: "Piva", items: [
        { n: "Točeno Bavaria", v: "0,25", p: "150" },
        { n: "Točeno Bavaria", v: "0,5", p: "210" },
        { n: "Stella Artois", v: "0,33", p: "295" },
        { n: "Hoegaarden", v: "0,33", p: "295" },
        { n: "Corona Extra", v: "0,35", p: "320" },
      ] },
      { title: "Vina", items: [
        { n: "Aleksić Bonaca", v: "0,15", p: "345" },
        { n: "Aleksić Barbara", v: "0,15", p: "325" },
        { n: "Aleksić Kardaš", v: "0,15", p: "355" },
        { n: "Prosecco", v: "0,15", p: "315" },
      ] },
      { title: "Cider", items: [
        { n: "Somersby", v: "0,33", p: "260" },
      ] },
    ],
  },
  {
    id: "zestoka", label: "Žestoka pića", icon: "zestoka", photos: false,
    groups: [
      { title: "Viski", items: [
        { n: "Jack Daniel's", v: "0,03", p: "305" },
        { n: "Jameson", v: "0,03", p: "265" },
        { n: "Chivas 12", v: "0,03", p: "315" },
        { n: "Gentleman Jack", v: "0,03", p: "415" },
        { n: "Jack Daniel's Single Barrel", v: "0,03", p: "470" },
        { n: "Johnnie Walker Black Label", v: "0,03", p: "420" },
        { n: "Johnnie Walker Double Black", v: "0,03", p: "455" },
      ] },
      { title: "Alkoholna pića", items: [
        { n: "Martell V.S.O.P.", v: "0,03", p: "320" },
        { n: "Vodka Absolut", v: "0,03", p: "235" },
        { n: "Gin Beefeater", v: "0,03", p: "235" },
        { n: "Tekila Olmeca Blanco", v: "0,03", p: "240" },
        { n: "Rum Havana Club 3", v: "0,03", p: "235" },
        { n: "Jägermeister", v: "0,03", p: "210" },
        { n: "Campari", v: "0,03", p: "210" },
        { n: "Baileys", v: "0,03", p: "220" },
        { n: "Martini Bianco", v: "0,03", p: "205" },
      ] },
      { title: "Rakije", items: [
        { n: "Šljiva", v: "0,03", p: "210", d: "Monogram" },
        { n: "Kajsija", v: "0,03", p: "240", d: "Monogram" },
        { n: "Dunja", v: "0,03", p: "240", d: "Monogram" },
        { n: "Medovača", v: "0,03", p: "220", d: "Monogram" },
        { n: "Viljamovka", v: "0,03", p: "230", d: "Monogram" },
        { n: "Rakija od vina, Muskat Ottonel", v: "0,03", p: "220", d: "Volos Natura" },
        { n: "Rakija od jabuke", v: "0,03", p: "220", d: "Volos Natura" },
        { n: "Rakija od kajsije", v: "0,03", p: "220", d: "Volos Natura" },
      ] },
    ],
  },
  {
    id: "kokteli", label: "Kokteli", icon: "kokteli", photos: false,
    groups: [
      { title: "Kokteli", items: [
        { n: "Hugo spritz", p: "405" },
        { n: "Aperol spritz", p: "405" },
        { n: "Negroni", p: "420" },
        { n: "Cosmopolitan", p: "410" },
        { n: "Mojito", p: "450" },
      ] },
    ],
  },
];

/* ---------- LOKALI ----------
   Cene iznad su za Železnik. Za Zemun se svaka cena množi sa "faktor"
   i zaokružuje na 5 din (110 → 145). Promeni faktor ako se promeni razlika. */
const LOKALI = {
  zeleznik: { naziv: "Železnik", faktor: 1 },
  zemun: { naziv: "Zemun", faktor: 1.3 },
};

// "125 / 155" at a location: every number times the factor, rounded to 5 din.
function cenaZa(p, lokal) {
  const f = (LOKALI[lokal] || LOKALI.zeleznik).faktor;
  if (f === 1) return String(p);
  return String(p).split("/").map((x) => {
    const n = Number(x.trim());
    return Number.isNaN(n) ? x.trim() : String(Math.round((n * f) / 5) * 5);
  }).join(" / ");
}

/* ---------- line icons (24×24, drawn with the text colour) ---------- */
const MENU_ICONS = {
  kafa: '<path d="M4 10h12v3a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M16 11h1.5a2.5 2.5 0 0 1 0 5H15.4"/><path d="M3 21h16"/><path d="M8 3c-.8 1 .8 2 0 3M11.5 3c-.8 1 .8 2 0 3"/>',
  specijaliteti: '<path d="M5 12h11v2a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5z"/><path d="M16 13h1.3a2.2 2.2 0 0 1 0 4.4H15"/><path d="M5.6 12a3 3 0 0 1 2.1-3.6 3 3 0 0 1 5.3-.9 3 3 0 0 1 2.6 4.5"/><path d="M4 21.5h14"/>',
  topli: '<path d="M5 8h11v8a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z"/><path d="M16 10h1.5a2.5 2.5 0 0 1 0 5H16"/><path d="M10 3.5v7.5"/><rect x="8.5" y="11" width="3" height="3.4" rx=".5"/>',
  hladni: '<path d="M6 7h12l-1.5 13.1a1 1 0 0 1-1 .9h-7a1 1 0 0 1-1-.9z"/><path d="M13 7l2-4h3"/><path d="M6.6 12h10.8"/>',
  sokovi: '<path d="M12 3.5c3 3.8 6 7.2 6 10.5a6 6 0 0 1-12 0c0-3.3 3-6.7 6-10.5z"/><path d="M9 14.5a3 3 0 0 0 2.5 2.8"/>',
  pivo: '<path d="M5 8h10v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z"/><path d="M15 10h2a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-2"/><path d="M4.6 8.2A2.5 2.5 0 0 1 7.5 5a2.7 2.7 0 0 1 4.6.3A2.4 2.4 0 0 1 15.4 8"/><path d="M8.5 12v5.5M11.5 12v5.5"/>',
  zestoka: '<path d="M5 6h14l-1.6 13.2a2 2 0 0 1-2 1.8H8.6a2 2 0 0 1-2-1.8z"/><path d="M6.1 11h11.8"/>',
  kokteli: '<path d="M4 4h16l-8 8.5z"/><path d="M12 12.5V20M8 20.5h8"/><path d="M15.5 4l3-2.5"/>',
  zrna: '<ellipse cx="9" cy="14" rx="3.6" ry="5" transform="rotate(-35 9 14)"/><path d="M6.6 10.6c2 1.8.7 4.8 4.4 6.6"/><ellipse cx="17" cy="11" rx="3" ry="4.2" transform="rotate(25 17 11)"/><path d="M15.6 7.5c1.6 1.5.2 4 2.6 6.8"/><path d="M13 2.5c-.8 1 .8 2 0 3"/>',
  dodatak: '<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>',
  mleko: '<path d="M8 3.5h7l-1 3 2.5 3.2V19a2 2 0 0 1-2 2H8.5a2 2 0 0 1-2-2V9.7L9 6.5z"/><path d="M6.6 11h9.9"/>',
  soja: '<path d="M5 19.5C5 11 10 6 19 4.5 18 13.5 13 19 5 19.5z"/><path d="M5 19.5c3-4.2 6-7.2 9.5-9.5"/>',
  slag: '<path d="M4.5 19.5h15"/><path d="M6 19.5c-1.3-2.6.4-5 3.2-5-1.2-2.2.6-4.6 2.6-4.4-.3-1.9.5-3.4 2-4.6.9 1.6 1.4 3.2.6 4.7 2 .3 3 2.4 1.6 4.3 2.4.2 3.3 2.8 2 5"/>',
};

/* ---------- builds the tabs and cards (no need to edit below) ---------- */
// Pure markup builder: used in the browser and by tools/render-menu.mjs, which writes
// the same menu into index.html so search engines and AI tools see it without JavaScript.
function buildMenuHTML() {
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const icon = (id, cls = "") => `<svg class="micon ${cls}" viewBox="0 0 24 24" aria-hidden="true">${MENU_ICONS[id] || ""}</svg>`;
  const price = (p) => `<span class="mcard__price"><span data-p="${esc(p)}">${esc(p)}</span> <small>din</small></span>`;

  const card = (it, cat) => {
    const media = cat.photos === false ? "" : `<div class="mcard__media${it.img ? "" : " mcard__media--empty"}">${
      it.img
        ? `<img src="${esc(it.img)}" alt="${esc(it.n)}" loading="lazy" decoding="async"${it.pos ? ` style="object-position:${esc(it.pos)}"` : ""}>`
        : icon(cat.icon, "mcard__placeholder")
    }</div>`;
    return `<article class="mcard${media ? "" : " mcard--text"}">
      ${media}
      <div class="mcard__body">
        <div class="mcard__head"><h4 class="mcard__name">${esc(it.n)}</h4>${price(it.p)}</div>
        ${it.v ? `<p class="mcard__size">${esc(it.v)} l</p>` : ""}
        ${it.d ? `<p class="mcard__desc">${esc(it.d)}</p>` : ""}
      </div>
    </article>`;
  };

  const addons = (g) => `<div class="maddons">
      <p class="maddons__title">${icon("dodatak")}${esc(g.title)}</p>
      <ul class="maddons__list">${g.items.map((it) => `<li>${it.img ? `<img class="maddons__img" src="${esc(it.img)}" alt="" width="48" height="48" loading="lazy" decoding="async">` : icon(it.icon)}<span><b>${esc(it.n)}</b><span data-p="${esc(it.p)}">${esc(it.p)}</span> din</span></li>`).join("")}</ul>
    </div>`;

  const tabs = MENU.map((c, i) =>
    `<button class="mtab${i ? "" : " is-active"}" type="button" role="tab" id="tab-${c.id}" aria-controls="panel-${c.id}" aria-selected="${!i}" tabindex="${i ? -1 : 0}">${icon(c.icon)}<span>${esc(c.label)}</span></button>`
  ).join("");

  const panels = MENU.map((c, i) => {
    const body = c.groups.map((g) => {
      if (g.kind === "addons") return addons(g);
      const sub = g.title !== c.label ? `<h4 class="mgroup">${esc(g.title)}</h4>` : "";
      return `${sub}<div class="mgrid${c.photos === false ? " mgrid--text" : ""}">${g.items.map((it) => card(it, c)).join("")}</div>`;
    }).join("");
    return `<section class="mpanel" role="tabpanel" id="panel-${c.id}" aria-labelledby="tab-${c.id}" tabindex="-1"${i ? " hidden" : ""}>
      <div class="mpanel__head"><h3 class="mpanel__title">${esc(c.label)}</h3><span class="mpanel__line"></span>${icon("zrna", "mpanel__deco")}</div>
      ${body}
    </section>`;
  }).join("");

  return { tabs, panels, esc, icon };
}

(() => {
  if (typeof document === "undefined") return;
  const tabsEl = document.getElementById("menuTabs");
  const panelsEl = document.getElementById("menuPanels");
  const barEl = document.getElementById("menuBar");
  if (!tabsEl || !panelsEl) return;
  // Always rebuilt from MENU, so the price list above is what guests see.
  const { tabs: tabsHTML, panels: panelsHTML, esc, icon } = buildMenuHTML();
  tabsEl.innerHTML = tabsHTML;
  panelsEl.innerHTML = panelsHTML;

  const tabs = [...tabsEl.querySelectorAll(".mtab")];

  // Phones: one button with the current category opens the full list (see .menu__pick in styles.css).
  const pick = document.createElement("button");
  pick.type = "button";
  pick.className = "menu__pick";
  pick.setAttribute("aria-expanded", "false");
  pick.setAttribute("aria-controls", "menuTabs");
  if (barEl) barEl.insertBefore(pick, tabsEl);
  const setPick = (tab) => {
    const c = MENU.find((x) => `tab-${x.id}` === tab.id);
    pick.innerHTML = `${icon(c.icon)}<span class="menu__pick-label"><small>Kategorija</small>${esc(c.label)}</span><svg class="micon menu__pick-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>`;
    pick.setAttribute("aria-label", `Kategorija: ${c.label}. Promeni kategoriju`);
  };
  const openList = (on) => {
    if (!barEl) return;
    barEl.classList.toggle("is-open", on);
    pick.setAttribute("aria-expanded", String(on));
    if (on) (tabs.find((t) => t.classList.contains("is-active")) || tabs[0]).focus({ preventScroll: true });
  };
  pick.addEventListener("click", () => openList(!barEl.classList.contains("is-open")));
  document.addEventListener("click", (e) => { if (barEl && !barEl.contains(e.target)) openList(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && barEl?.classList.contains("is-open")) { openList(false); pick.focus(); }
  });
  setPick(tabs[0]);
  const reduce = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Keep the chosen tab visible in the sideways-scrolling row (phones).
  const centerTab = (tab) => {
    if (tabsEl.scrollWidth <= tabsEl.clientWidth) return;
    const off = tab.getBoundingClientRect().left - tabsEl.getBoundingClientRect().left;
    tabsEl.scrollTo({ left: tabsEl.scrollLeft + off - (tabsEl.clientWidth - tab.offsetWidth) / 2, behavior: reduce() ? "auto" : "smooth" });
  };

  // Bring the start of the chosen category up under the sticky category bar.
  const scrollToPanel = (panel) => {
    // Ignore the entry animation's slide (translateY) so the target is where the panel will rest.
    const shift = new DOMMatrixReadOnly(getComputedStyle(panel).transform).m42 || 0;
    const panelY = panel.getBoundingClientRect().top - shift + window.scrollY;
    const barTop = barEl ? parseFloat(getComputedStyle(barEl).top || 0) : 0;
    const barBottom = barEl ? barEl.getBoundingClientRect().height + barTop : 0;
    const target = panelY - barBottom - 12;
    if (Math.abs(target - window.scrollY) < 8) return;
    window.scrollTo({ top: target, behavior: reduce() ? "auto" : "smooth" });
  };

  const select = (tab, { focus = false, scroll = true } = {}) => {
    tabs.forEach((t) => {
      const on = t === tab;
      t.classList.toggle("is-active", on);
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      const p = document.getElementById(t.getAttribute("aria-controls"));
      p.hidden = !on;
      p.classList.remove("is-entering");
      if (on) { void p.offsetWidth; p.classList.add("is-entering"); }
    });
    setPick(tab);
    const wasOpen = barEl?.classList.contains("is-open");
    if (wasOpen && !focus) { openList(false); pick.focus({ preventScroll: true }); }
    if (focus) tab.focus({ preventScroll: true });
    centerTab(tab);
    if (scroll) scrollToPanel(document.getElementById(tab.getAttribute("aria-controls")));
  };

  tabs.forEach((t, i) => {
    t.addEventListener("click", () => select(t));
    t.addEventListener("keydown", (e) => {
      const n = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (n === undefined) return;
      e.preventDefault();
      select(tabs[(n + tabs.length) % tabs.length], { focus: true, scroll: false });
    });
  });

  // Links elsewhere on the page (footer) that open a category: <a href="#meni" data-menu-cat="kafa">
  document.querySelectorAll("[data-menu-cat]").forEach((a) => {
    a.addEventListener("click", (e) => {
      const tab = document.getElementById(`tab-${a.dataset.menuCat}`);
      if (!tab) return;
      e.preventDefault();
      select(tab);
    });
  });

  // Location switch: same drinks, prices for the chosen place (Železnik by default).
  const locBtns = [...document.querySelectorAll("[data-lokal]")];
  const locNote = document.getElementById("menuLokal");
  const setLokal = (lokal) => {
    locBtns.forEach((b) => {
      const on = b.dataset.lokal === lokal;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", String(on));
    });
    panelsEl.querySelectorAll("[data-p]").forEach((el) => { el.textContent = cenaZa(el.dataset.p, lokal); });
    panelsEl.classList.remove("is-repriced");
    void panelsEl.offsetWidth;
    panelsEl.classList.add("is-repriced");
    if (locNote) locNote.textContent = `Cene za lokal ${lokal === "zemun" ? "u Zemunu" : "u Železniku"}.`;
  };
  locBtns.forEach((b) => b.addEventListener("click", () => setLokal(b.dataset.lokal)));

  // Mark the bar once it sticks, for its shadow.
  if (barEl && "IntersectionObserver" in window) {
    const sentinel = document.createElement("div");
    sentinel.className = "menu__sentinel";
    barEl.before(sentinel);
    new IntersectionObserver(([en]) => barEl.classList.toggle("is-stuck", !en.isIntersecting && en.boundingClientRect.top < 0))
      .observe(sentinel);
  }
})();
