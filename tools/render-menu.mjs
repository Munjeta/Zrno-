// Writes the price list from menu.js into index.html, so search engines and AI tools
// that don't run JavaScript still see every drink and price.
// Run after every change to the menu:   node tools/render-menu.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = fileURLToPath(new URL("..", import.meta.url));
const SITE = "https://zrno-lovat.vercel.app/";

// Run menu.js without a browser; its page code skips itself when there is no document.
const ctx = vm.createContext({});
vm.runInContext(readFileSync(`${root}menu.js`, "utf8"), ctx, { filename: "menu.js" });
const { tabs, panels } = vm.runInContext("buildMenuHTML()", ctx);
const MENU = vm.runInContext("MENU", ctx);
const LOKALI = vm.runInContext("LOKALI", ctx);
const cenaZa = vm.runInContext("cenaZa", ctx);

// schema.org Menu per location: one section per category, sub-sections for its groups.
const num = (s) => s.split("/").map((x) => Number(x.trim())).filter((n) => !Number.isNaN(n));
const item = (lokal) => (it) => {
  const prices = num(cenaZa(it.p, lokal));
  const desc = [it.v ? `${it.v} l` : "", it.d || ""].filter(Boolean).join(", ");
  return {
    "@type": "MenuItem",
    name: it.n,
    ...(desc ? { description: desc } : {}),
    offers: prices.map((p) => ({ "@type": "Offer", price: String(p), priceCurrency: "RSD" })),
  };
};
const section = (lokal) => (c) => {
  const groups = c.groups.map((g) => ({ "@type": "MenuSection", name: g.title, hasMenuItem: g.items.map(item(lokal)) }));
  return groups.length === 1 && groups[0].name === c.label
    ? groups[0]
    : { "@type": "MenuSection", name: c.label, hasMenuSection: groups };
};
const menuLd = (lokal, id) => ({
  "@type": "Menu",
  "@id": `${SITE}#${id}`,
  name: `Cenovnik Zrno kafe, ${LOKALI[lokal].naziv}`,
  url: `${SITE}#meni`,
  inLanguage: "sr-Latn",
  hasMenuSection: MENU.map(section(lokal)),
});
const ld = {
  "@context": "https://schema.org",
  "@graph": [menuLd("zeleznik", "cenovnik"), menuLd("zemun", "cenovnik-zemun")],
};

const put = (html, key, content) => {
  const re = new RegExp(`(<!-- ${key} -->)[\\s\\S]*?(<!-- /${key} -->)`);
  if (!re.test(html)) throw new Error(`Marker ${key} not found in index.html`);
  return html.replace(re, (_, a, b) => `${a}${content}${b}`);
};

const file = `${root}index.html`;
let html = readFileSync(file, "utf8");
html = put(html, "MENU:TABS", tabs);
html = put(html, "MENU:PANELS", panels);
html = put(html, "MENU:LD", `\n<script type="application/ld+json">\n${JSON.stringify(ld, null, 1)}\n</script>\n`);
writeFileSync(file, html);

const count = MENU.reduce((n, c) => n + c.groups.reduce((m, g) => m + g.items.length, 0), 0);
console.log(`index.html: ${MENU.length} kategorija, ${count} stavki upisano.`);
