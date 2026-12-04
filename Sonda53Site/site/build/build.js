/* Builds the publishable SONDA53 site from the prototype:
   one static, pre-rendered HTML page per section, per language, with SEO tags,
   structured data, sitemap, robots, share images and icons.
   Usage: node build/build.js   (output: publicar/)   Needs Playwright with Chromium. */
const fs = require("fs"), path = require("path"), http = require("http");
const { chromium } = require("playwright");
const S = require("./seo.js");

const ROOT = path.resolve(__dirname, "..");
const SRC = path.join(ROOT, "prototipo-home");
const OUT = path.join(ROOT, "publicar");
const PORT = 8754;
const TODAY = new Date().toISOString().slice(0, 10);

/* ---------- URL map ---------- */
const LI = { pt: 0, en: 1, es: 2 };
const routes = []; // {site, lang, page, slug, dir}
for (const lang of S.LANGS) for (const [site, c] of Object.entries(S.SITES)) {
  for (const [page, sub] of Object.entries(c.pages)) routes.push({ site, lang, page, slug: null, dir: S.PREFIX[lang] + c.dir + sub });
  if (c.srvDir) for (const [slug] of S.SRV[site][lang]) routes.push({ site, lang, page: "servico", slug, dir: S.PREFIX[lang] + c.dir + c.srvDir + slug + "/" });
}
const find = (site, lang, page, slug = null) => routes.find(r => r.site === site && r.lang === lang && r.page === page && r.slug === slug);
const rel = (from, to) => { const r = path.posix.relative("/" + from, "/" + to); return r ? r + "/" : "./"; };
const abs = dir => S.BASE + "/" + dir;
const up = dir => "../".repeat(dir.split("/").filter(Boolean).length);
const esc = s => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function mapFor(r) {
  const c = S.SITES[r.site], pages = {};
  for (const p of Object.keys(c.pages)) pages[p] = rel(r.dir, find(r.site, r.lang, p).dir);
  if (c.srvDir) for (const [slug] of S.SRV[r.site][r.lang]) pages["servico/" + slug] = rel(r.dir, find(r.site, r.lang, "servico", slug).dir);
  const sites = {}; for (const s of Object.keys(S.SITES)) sites[s] = rel(r.dir, find(s, r.lang, "inicio").dir);
  const alt = {}; for (const l of S.LANGS) alt[l] = rel(r.dir, find(r.site, l, r.page, r.slug).dir);
  const back = r.page === "servico" ? pages[c.list] : pages.inicio;
  return { lang: r.lang, page: r.page, slug: r.slug, homePage: "inicio", back, pages, sites, alt };
}

function metaFor(r) {
  if (r.page === "servico") {
    const [, name, lead] = S.SRV[r.site][r.lang].find(x => x[0] === r.slug);
    return [name + " | " + S.BRAND[r.site][r.lang], lead];
  }
  return S.META[r.site][r.page][r.lang];
}

/* ---------- structured data ---------- */
function jsonld(r, title, desc) {
  const l = r.lang, ORG = S.BASE + "/#org", ogimg = abs(`assets/og-${r.site}-${l}.jpg`);
  const org = { "@type": "Organization", "@id": ORG, name: "SONDA53", url: S.BASE + "/", logo: abs("assets/icon-512.png"),
    sameAs: Object.values(S.IG).map(h => "https://www.instagram.com/" + h + "/"),
    contactPoint: { "@type": "ContactPoint", telephone: S.PHONE, contactType: "sales", availableLanguage: ["Portuguese", "English", "Spanish"] },
    address: { "@type": "PostalAddress", addressLocality: "São Luís", addressRegion: "MA", addressCountry: "BR" } };
  const graph = [org, { "@type": "WebSite", "@id": S.BASE + "/#website", url: S.BASE + "/", name: "SONDA53", inLanguage: ["pt-BR", "en", "es"], publisher: { "@id": ORG } }];
  const siteId = abs(S.SITES[r.site].dir) + "#brand";
  if (r.site !== "hub") {
    const type = r.site === "edu" ? "EducationalOrganization" : "ProfessionalService";
    const ent = { "@type": type, "@id": siteId, name: S.BRAND[r.site][l], description: S.META[r.site].inicio[l][1], url: abs(find(r.site, l, "inicio").dir),
      image: ogimg, telephone: S.PHONE, parentOrganization: { "@id": ORG }, sameAs: ["https://www.instagram.com/" + S.IG[r.site] + "/"],
      areaServed: { "@type": "Country", name: "Brasil" } };
    if (type === "ProfessionalService") ent.address = org.address;
    graph.push(ent);
  }
  graph.push({ "@type": "WebPage", "@id": abs(r.dir) + "#page", url: abs(r.dir), name: title, description: desc, inLanguage: S.HREFLANG[l], isPartOf: { "@id": S.BASE + "/#website" }, primaryImageOfPage: ogimg });
  if (r.page === "servico") {
    const [, name, lead] = S.SRV[r.site][l].find(x => x[0] === r.slug);
    graph.push({ "@type": "Service", name, serviceType: name, description: lead, url: abs(r.dir), provider: { "@id": siteId }, areaServed: { "@type": "Country", name: "Brasil" }, availableLanguage: ["Portuguese", "English", "Spanish"] });
  }
  if (r.site !== "hub") {
    const items = [["SONDA53", find("hub", l, "inicio").dir], [S.BRAND[r.site][l], find(r.site, l, "inicio").dir]];
    const c = S.SITES[r.site];
    if (r.page === "servico") { items.push([S.LABEL[c.list][LI[l]], find(r.site, l, c.list).dir]); items.push([S.SRV[r.site][l].find(x => x[0] === r.slug)[1], r.dir]); }
    else if (r.page !== "inicio") items.push([S.LABEL[r.site === "esp" && r.page === "portfolio" ? "replays" : r.page][LI[l]], r.dir]);
    graph.push({ "@type": "BreadcrumbList", itemListElement: items.map(([name, d], i) => ({ "@type": "ListItem", position: i + 1, name, item: abs(d) })) });
  }
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
}

function headFor(r) {
  const [title, desc] = metaFor(r), u = up(r.dir), og = abs(`assets/og-${r.site}-${r.lang}.jpg`);
  const alts = S.LANGS.map(l => `<link rel="alternate" hreflang="${S.HREFLANG[l]}" href="${abs(find(r.site, l, r.page, r.slug).dir)}">`).join("\n")
    + `\n<link rel="alternate" hreflang="x-default" href="${abs(find(r.site, "pt", r.page, r.slug).dir)}">`;
  const ogl = S.LANGS.filter(l => l !== r.lang).map(l => `<meta property="og:locale:alternate" content="${S.LOCALE[l]}">`).join("\n");
  return `<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${abs(r.dir)}">
${alts}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta name="theme-color" content="${S.SITES[r.site].color}">
<link rel="icon" href="${u}favicon.ico" sizes="32x32">
<link rel="icon" type="image/png" sizes="512x512" href="${u}assets/icon-512.png">
<link rel="apple-touch-icon" href="${u}assets/apple-touch-icon.png">
<meta property="og:type" content="website">
<meta property="og:site_name" content="SONDA53">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${abs(r.dir)}">
<meta property="og:image" content="${og}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="${S.LOCALE[r.lang]}">
${ogl}
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${og}">
<script type="application/ld+json">${jsonld(r, title, desc)}</script>`;
}

/* ---------- tiny static server for the source ---------- */
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".png": "image/png", ".svg": "image/svg+xml" };
function serve() {
  return new Promise(res => {
    const srv = http.createServer((q, a) => {
      const p = path.join(SRC, decodeURIComponent(q.url.split("?")[0]).replace(/\/$/, "/index.html"));
      if (!p.startsWith(SRC) || !fs.existsSync(p)) { a.writeHead(404); return a.end(); }
      a.writeHead(200, { "content-type": TYPES[path.extname(p)] || "application/octet-stream" }); fs.createReadStream(p).pipe(a);
    }).listen(PORT, () => res(srv));
  });
}

/* ---------- render one page ---------- */
async function render(ctx, r, report) {
  const page = await ctx.newPage(), errs = [];
  page.on("pageerror", e => errs.push(e.message));
  const map = mapFor(r);
  await page.addInitScript(m => { window.S53MAP = m; }, map);
  await page.goto(`http://localhost:${PORT}/${S.SITES[r.site].file}`, { waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => document.querySelector("#foot .brand") && document.querySelector(".lang button[aria-pressed=true]"), null, { timeout: 15000 });
  await page.waitForTimeout(250);
  const u = up(r.dir);
  const ph = await page.evaluate(({ map, u }) => {
    if (document.querySelector("[data-page]")) document.querySelectorAll("[data-page]").forEach(s => { if (s.dataset.page !== map.page) s.remove(); else s.classList.add("on"); });
    ["#veil", "#cinema", "#backfab", "#boot"].forEach(q => document.querySelector(q)?.remove());
    document.querySelectorAll(".backrow").forEach(e => e.remove());
    document.body.removeAttribute("class"); document.body.removeAttribute("data-pg");
    document.querySelectorAll("[data-n]").forEach(b => { b.textContent = b.dataset.n; });
    const cv = document.querySelector("#stars"); if (cv) ["width", "height", "style"].forEach(a => cv.removeAttribute(a));
    ["#sky", "#led", "#cur", "#rocket", "#trail", "#flame"].forEach(q => document.querySelector(q)?.removeAttribute("style"));
    const ph = [...document.querySelectorAll("[data-ph]")].map(e => e.dataset.ph);
    document.querySelectorAll("[data-ph]").forEach(e => e.removeAttribute("data-ph"));
    document.querySelectorAll('link[href^="shared/"]').forEach(e => e.setAttribute("href", u + e.getAttribute("href")));
    document.querySelectorAll('script[src^="shared/"]').forEach(e => e.setAttribute("src", u + e.getAttribute("src")));
    document.querySelectorAll("style").forEach(s => { s.textContent = s.textContent.split("url(assets/").join("url(" + u + "assets/"); });
    document.querySelectorAll("[style*='url(assets/']").forEach(e => e.setAttribute("style", e.getAttribute("style").split("url(assets/").join("url(" + u + "assets/")));
    document.querySelectorAll('title,meta[name="viewport"],meta[name="description"],meta[name="claude:viewport-fit-sides"],meta[charset]').forEach(e => e.remove());
    const sc = document.querySelector('script[src$="shared/core.js"]'), m = document.createElement("script");
    m.id = "s53map"; m.type = "application/json"; m.textContent = JSON.stringify(map).replace(/</g, "\\u003c"); sc.before(m);
    return ph;
  }, { map, u });
  let html = await page.evaluate(() => document.documentElement.outerHTML);
  html = "<!doctype html>\n" + html.replace("<head>", "<head>\n<meta charset=\"utf-8\">\n" + headFor(r) + "\n");
  const file = path.join(OUT, r.dir, "index.html");
  fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, html);
  if (errs.length) report.errors.push([r.dir, errs]);
  ph.forEach(p => report.ph.add(p));
  await page.close();
}

/* ---------- share images and icons ---------- */
const SKY = { hub: "linear-gradient(135deg,#441A1B,#001F34 55%,#000b14)", ass: "linear-gradient(135deg,#0a3a5c,#001F34 55%,#00101c)", edu: "linear-gradient(135deg,#6b2a2c,#441A1B 55%,#1a0708)", esp: "linear-gradient(135deg,#441A1B,#05080c 60%,#000)" };
async function images(ctx) {
  const page = await ctx.newPage();
  await page.setViewportSize({ width: 1200, height: 630 });
  for (const site of Object.keys(S.SITES)) for (const l of S.LANGS) {
    await page.setContent(`<html><head><link href="https://fonts.googleapis.com/css2?family=Sora:wght@700;800&family=Inter:wght@500&display=swap" rel="stylesheet"><style>
    body{margin:0;width:1200px;height:630px;background:${SKY[site]};font-family:Sora,Inter,sans-serif;color:#fff;position:relative;overflow:hidden}
    .st{position:absolute;inset:0;background-image:radial-gradient(1.5px 1.5px at 20% 30%,#fff8,transparent),radial-gradient(1.5px 1.5px at 70% 20%,#fff8,transparent),radial-gradient(2px 2px at 85% 70%,#E6C99A,transparent),radial-gradient(1.5px 1.5px at 40% 80%,#fff6,transparent),radial-gradient(1.5px 1.5px at 60% 55%,#fff6,transparent)}
    .logo{position:absolute;left:80px;top:90px;width:360px;height:68px;background:#fff;-webkit-mask:url(http://localhost:${PORT}/assets/sonda53.png) left center/contain no-repeat}
    h1{position:absolute;left:80px;top:250px;margin:0;font-size:64px;line-height:1.05;letter-spacing:-.02em;font-weight:800;max-width:640px}
    .sub{position:absolute;left:80px;bottom:80px;font:500 26px Inter,sans-serif;color:#E6C99A}
    .rk{position:absolute;right:60px;top:150px;width:440px;aspect-ratio:418/305;rotate:-8deg;background:linear-gradient(120deg,#fff 10%,#E6C99A 45%,#B9925B 80%);-webkit-mask:url(http://localhost:${PORT}/assets/foguete.png) center/contain no-repeat}
    .glow{position:absolute;right:80px;top:120px;width:420px;height:420px;border-radius:50%;background:radial-gradient(circle,rgba(185,146,91,.35),transparent 65%)}
    </style></head><body><div class="st"></div><div class="glow"></div><div class="rk"></div><div class="logo"></div><h1>${esc(S.OG[site][l])}</h1><div class="sub">${esc(S.BRAND[site][l])}</div></body></html>`, { waitUntil: "load" });
    await page.waitForTimeout(150);
    await page.screenshot({ path: path.join(OUT, "assets", `og-${site}-${l}.jpg`), type: "jpeg", quality: 86 });
  }
  const pngs = {};
  for (const sz of [512, 180, 32, 16]) {
    await page.setViewportSize({ width: sz, height: sz });
    await page.setContent(`<html><body style="margin:0;width:${sz}px;height:${sz}px;background:transparent"><div style="width:100%;height:100%;border-radius:${sz > 32 ? 22 : 18}%;background:radial-gradient(circle at 30% 25%,#0d4a73,#001F34 70%);display:grid;place-items:center"><div style="width:78%;aspect-ratio:418/305;rotate:-30deg;background:linear-gradient(120deg,#fff 10%,#E6C99A 45%,#B9925B 80%);-webkit-mask:url(http://localhost:${PORT}/assets/foguete.png) center/contain no-repeat"></div></div></body></html>`, { waitUntil: "load" });
    await page.waitForTimeout(100);
    pngs[sz] = await page.screenshot({ omitBackground: true });
  }
  fs.writeFileSync(path.join(OUT, "assets", "icon-512.png"), pngs[512]);
  fs.writeFileSync(path.join(OUT, "assets", "apple-touch-icon.png"), pngs[180]);
  /* favicon.ico holding the 16 and 32 px PNGs */
  const list = [pngs[16], pngs[32]], head = Buffer.alloc(6 + 16 * list.length);
  head.writeUInt16LE(0, 0); head.writeUInt16LE(1, 2); head.writeUInt16LE(list.length, 4);
  let off = head.length;
  list.forEach((b, i) => { const s = i ? 32 : 16, e = 6 + 16 * i; head.writeUInt8(s, e); head.writeUInt8(s, e + 1); head.writeUInt8(0, e + 2); head.writeUInt8(0, e + 3); head.writeUInt16LE(1, e + 4); head.writeUInt16LE(32, e + 6); head.writeUInt32LE(b.length, e + 8); head.writeUInt32LE(off, e + 12); off += b.length; });
  fs.writeFileSync(path.join(OUT, "favicon.ico"), Buffer.concat([head, ...list]));
  await page.close();
}

/* ---------- sitemap, robots, readme ---------- */
function extras() {
  const urls = routes.map(r => {
    const alts = S.LANGS.map(l => `    <xhtml:link rel="alternate" hreflang="${S.HREFLANG[l]}" href="${abs(find(r.site, l, r.page, r.slug).dir)}"/>`).join("\n")
      + `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(find(r.site, "pt", r.page, r.slug).dir)}"/>`;
    const pr = r.site === "hub" ? "1.0" : r.page === "inicio" ? "0.9" : r.page === "servico" ? "0.8" : "0.6";
    return `  <url>\n    <loc>${abs(r.dir)}</loc>\n${alts}\n    <lastmod>${TODAY}</lastmod>\n    <priority>${pr}</priority>\n  </url>`;
  }).join("\n");
  fs.writeFileSync(path.join(OUT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`);
  fs.writeFileSync(path.join(OUT, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${S.BASE}/sitemap.xml\n`);
  fs.writeFileSync(path.join(OUT, "LEIA-ME.txt"), `SONDA53 · site pronto para publicar (gerado em ${TODAY})

Como publicar
1. Envie TODO o conteúdo desta pasta para a raiz do domínio (public_html ou equivalente).
2. Abra ${S.BASE}/ e confira. Cada página tem endereço próprio, em três idiomas:
   português na raiz, inglês em /en/ e espanhol em /es/.
3. No Google Search Console, adicione o domínio e envie ${S.BASE}/sitemap.xml.

Domínio
O domínio configurado é ${S.BASE}. Se for outro, troque BASE em build/seo.js
e rode de novo: node build/build.js

Não edite os arquivos desta pasta à mão: altere o protótipo (prototipo-home) e gere de novo.
`);
}

function copyDir(a, b) { fs.mkdirSync(b, { recursive: true }); for (const f of fs.readdirSync(a)) { const s = path.join(a, f), d = path.join(b, f); fs.statSync(s).isDirectory() ? copyDir(s, d) : fs.copyFileSync(s, d); } }

(async () => {
  fs.rmSync(OUT, { recursive: true, force: true });
  copyDir(path.join(SRC, "shared"), path.join(OUT, "shared"));
  copyDir(path.join(SRC, "assets"), path.join(OUT, "assets"));
  const srv = await serve(), b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1366, height: 900 }, reducedMotion: "reduce" });
  const report = { errors: [], ph: new Set() };
  const queue = [...routes];
  await Promise.all([0, 1, 2, 3].map(async () => { while (queue.length) await render(ctx, queue.shift(), report); }));
  await images(ctx);
  extras();
  await b.close(); srv.close();
  console.log(`Páginas geradas: ${routes.length} (${S.LANGS.length} idiomas) em ${path.relative(process.cwd(), OUT) || OUT}`);
  if (report.errors.length) { console.log("ERROS:"); report.errors.forEach(e => console.log(" ", e[0], e[1].join(" | "))); }
  console.log("Conteúdo provisório que precisa de material real antes de publicar:", [...report.ph].sort().join(", "));
})().catch(e => { console.error(e); process.exit(1); });
