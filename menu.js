/* =====================================================================
   CENOVNIK
   Ovde se menjaju cene i stavke menija. Svaka stavka:
     n: naziv,  p: cena u dinarima,  v: količina (nije obavezno),
     d: opis u zagradi (nije obavezno)
   Posle izmene sačuvaj fajl; sajt sam napravi kartice.
   ===================================================================== */
const MENU = [
  {
    id: "kafa", label: "Kafa",
    groups: [
      { title: "Kafa", items: [
        { n: "Domaća kafa", p: "110" },
        { n: "Espresso / special", p: "125 / 155" },
        { n: "Dupli espresso", p: "200 / 240" },
        { n: "Macchiato", p: "135" },
        { n: "Espresso sa mlekom", p: "140" },
        { n: "Cappuccino", p: "155" },
        { n: "Coffee latte", p: "170" },
        { n: "Nescafe", p: "170" },
        { n: "Molinari decafe", p: "155" },
      ] },
      { title: "Dodaci", items: [
        { n: "Mleko", p: "20" },
        { n: "Sojino mleko", p: "25" },
        { n: "Šlag", p: "35" },
      ] },
    ],
  },
  {
    id: "specijaliteti", label: "Specijaliteti od kafe",
    groups: [
      { title: "Specijaliteti od kafe", items: [
        { n: "Irish coffee", p: "290", d: "žuti šećer, Jameson, espresso, slatka pavlaka, muskatni orah" },
        { n: "Mocha", p: "350", d: "espresso, topla čokolada, mleko, šlag" },
        { n: "Ice coffee", p: "275", d: "espresso, led, mleko, sladoled od vanile, šlag" },
        { n: "Nutella coffee", p: "295", d: "espresso, nutela, mleko, nesquick" },
        { n: "Caramel ice", p: "255", d: "karamela, espresso, mleko" },
      ] },
    ],
  },
  {
    id: "topli", label: "Topli napici",
    groups: [
      { title: "Topli napici", items: [
        { n: "Čajevi", p: "165", d: "selekcija čajeva" },
        { n: "Topla čokolada", p: "180", d: "crna i bela" },
        { n: "Nesquick", p: "160" },
      ] },
    ],
  },
  {
    id: "hladni", label: "Hladni napici",
    groups: [
      { title: "Sveže ceđeni sokovi", items: [
        { n: "Pomorandža", v: "0,3", p: "230" },
        { n: "Limunada", v: "0,3", p: "200" },
        { n: "Limunana", v: "0,3", p: "210" },
        { n: "Grejp", v: "0,3", p: "235" },
        { n: "Vitamin mix", v: "0,3", p: "265", d: "limun, pomorandža, grejp" },
        { n: "Malina", v: "0,2", p: "290" },
      ] },
      { title: "Šejkovi", items: [
        { n: "Plazma", v: "0,3", p: "275", d: "mleko, slatka pavlaka, plazma, šlag" },
        { n: "Plazma-banana", v: "0,3", p: "285", d: "mleko, slatka pavlaka, plazma, banana, šlag" },
        { n: "Oreo", v: "0,3", p: "295", d: "mleko, sladoled vanila, oreo, čokolada ili nesquick" },
      ] },
      { title: "Smuti", items: [
        { n: "Spicy peachy", v: "0,3", p: "305", d: "breskva, đumbir, pomorandža, med" },
        { n: "Pinky", v: "0,3", p: "305", d: "malina, ananas, med, soda" },
        { n: "Blueberry", v: "0,3", p: "305", d: "borovnica, sladoled vanila, banana, jabuka" },
      ] },
      { title: "Domaći ledeni čajevi", items: [
        { n: "Passion fruit", v: "0,3", p: "245", d: "sirup od čaja, ceđeni limun, pire od marakuje" },
        { n: "Strawberry", v: "0,3", p: "245", d: "sirup od čaja, ceđeni limun, pire od jagode" },
      ] },
    ],
  },
  {
    id: "sokovi", label: "Sokovi i voda",
    groups: [
      { title: "Bezalkoholna pića", items: [
        { n: "Cockta", v: "0,25", p: "175" },
        { n: "Coca Cola / Coca Cola Zero", v: "0,25", p: "170" },
        { n: "Schweppes", v: "0,25", p: "170", d: "tonic, bitter lemon" },
        { n: "Fanta orange", v: "0,25", p: "170" },
        { n: "Sprite", v: "0,25", p: "170" },
        { n: "Negazirani sokovi", v: "0,2", p: "180", d: "jabuka, jagoda, breskva, pomorandža, borovnica" },
        { n: "Ice tea", v: "0,2", p: "180" },
        { n: "Orangina", v: "0,25", p: "190" },
        { n: "Red Bull", v: "0,25", p: "310" },
        { n: "Cedevita", v: "0,3", p: "155", d: "pomorandža, limun" },
      ] },
      { title: "Mineralne vode", items: [
        { n: "Rosa negazirana", v: "0,33", p: "135" },
        { n: "Römerquelle gazirana", v: "0,33", p: "145" },
        { n: "Römerquelle limunska trava", v: "0,33", p: "150" },
      ] },
    ],
  },
  {
    id: "pivo-vino", label: "Pivo, vino i cider",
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
    id: "zestoka", label: "Žestoka pića",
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
    id: "kokteli", label: "Kokteli",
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

/* ---------- builds the tabs and price cards (no need to edit below) ---------- */
(() => {
  const tabsEl = document.getElementById("menuTabs");
  const panelsEl = document.getElementById("menuPanels");
  if (!tabsEl || !panelsEl) return;
  const COLORS = ["#ff6a2b", "#ffb627", "#e8445a", "#7bc47f", "#c77dff", "#4cc9f0"];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  let k = 0;
  const card = (it) => `<article class="item" style="--c:${COLORS[k++ % COLORS.length]}">
      <div class="item__top"><h4 class="item__name">${esc(it.n)}</h4><span class="price">${esc(it.p)}</span></div>
      ${it.v ? `<span class="item__size">${esc(it.v)} l</span>` : ""}
      ${it.d ? `<p>${esc(it.d)}</p>` : ""}
    </article>`;

  tabsEl.innerHTML = MENU.map((c, i) =>
    `<button class="tab${i ? "" : " is-active"}" type="button" role="tab" id="tab-${c.id}" aria-controls="panel-${c.id}" aria-selected="${!i}" tabindex="${i ? -1 : 0}">${esc(c.label)}</button>`
  ).join("");

  panelsEl.innerHTML = MENU.map((c, i) => {
    k = 0;
    const solo = c.groups.length === 1;
    return `<div class="menu__panel" role="tabpanel" id="panel-${c.id}" aria-labelledby="tab-${c.id}"${i ? " hidden" : ""}>
      ${c.groups.map((g) => `${solo ? "" : `<h3 class="menu__group">${esc(g.title)}</h3>`}
      <div class="menu__grid">${g.items.map(card).join("")}</div>`).join("")}
    </div>`;
  }).join("");

  const tabs = [...tabsEl.querySelectorAll(".tab")];
  const select = (tab, focus) => {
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
    if (focus) tab.focus();
    // On phones the tab row scrolls sideways: keep the chosen tab in view.
    if (tabsEl.scrollWidth > tabsEl.clientWidth) {
      const off = tab.getBoundingClientRect().left - tabsEl.getBoundingClientRect().left;
      tabsEl.scrollTo({ left: tabsEl.scrollLeft + off - (tabsEl.clientWidth - tab.offsetWidth) / 2, behavior: "smooth" });
    }
  };
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => select(t));
    t.addEventListener("keydown", (e) => {
      const n = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (n === undefined) return;
      e.preventDefault();
      select(tabs[(n + tabs.length) % tabs.length], true);
    });
  });
})();
