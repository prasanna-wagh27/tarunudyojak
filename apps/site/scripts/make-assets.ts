/**
 * Builds the files each idea page links to, from the same content as the site:
 *   public/ideas/<slug>/project-report-<lang>.pdf
 *   public/ideas/<slug>/cost-sheet-<lang>.csv
 *   public/og/*.png  (share previews, photographed from the built site in ./out)
 * Run after `pnpm build`:  pnpm --filter @tarunudyojak/site assets
 * Needs Playwright with Chromium installed on the machine; it is not a project dependency.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { extname, join } from "node:path";
import { digits, type Idea, type Locale, locales, rupees, startCost, surplus } from "@tarunudyojak/shared";
import { ideas } from "../content/index";
import { dict } from "../src/lib/i18n";

const root = join(import.meta.dirname, "..");
const pub = join(root, "public");
const { chromium } = createRequire(import.meta.url)("playwright");

const b64 = (p: string) => readFileSync(join(root, p)).toString("base64");
const face = (family: string, weight: number, file: string, range: string) =>
  `@font-face{font-family:${family};font-weight:${weight};unicode-range:${range};src:url(data:font/woff2;base64,${b64(file)})}`;
const hind = "node_modules/@fontsource/hind/files/hind";
const deva = "U+900-965,U+970-97F,U+200B-200D,U+20B9,U+25CC";
const latin = "U+20-7E,U+A0-FF,U+2013-2014,U+2018-201D,U+2026,U+2212";
const fonts = [
  face("Anek", 700, "public/fonts/anek-devanagari.v2.woff2", "U+900-97F,U+200B-200D,U+20B9"),
  face("Anek", 700, "public/fonts/anek-latin.v2.woff2", latin),
  ...[400, 600].flatMap((w) => [
    face("Hind", w, `public/fonts/digits-${w}.v2.woff2`, "U+966-96F"),
    face("Hind", w, `${hind}-devanagari-${w}-normal.woff2`, deva),
    face("Hind", w, `${hind}-latin-${w}-normal.woff2`, latin),
  ]),
].join("");

const form = {
  en: {
    applicant: "Applicant details",
    fields: ["Name", "Address", "Phone", "Education and experience", "Place of business"],
    item: "Item",
    estimate: "Estimate",
    quote: "Your quotation",
    diff: "Difference",
    finance: "Where the money will come from",
    own: "Your own money",
    loan: "Bank loan",
    subsidy: "Expected subsidy",
    typical: "Example at the starting values",
    fillIn: "This is a sample. Replace the estimates with your own quotations before you submit it.",
  },
  mr: {
    applicant: "अर्जदाराची माहिती",
    fields: ["नाव", "पत्ता", "फोन", "शिक्षण आणि अनुभव", "व्यवसायाची जागा"],
    item: "वस्तू",
    estimate: "अंदाज",
    quote: "तुमचं कोटेशन",
    diff: "फरक",
    finance: "पैसे कुठून येतील",
    own: "स्वतःचे पैसे",
    loan: "बँक कर्ज",
    subsidy: "अपेक्षित अनुदान",
    typical: "सुरुवातीच्या आकड्यांवर आधारित उदाहरण",
    fillIn: "हा नमुना आहे. सादर करण्याआधी अंदाजांच्या जागी स्वतःची कोटेशन भरा.",
  },
} satisfies Record<Locale, unknown>;

function report(idea: Idea, l: Locale) {
  const d = dict(l);
  const f = form[l];
  const e = idea.earnings;
  const list = (items: string[]) => `<ul>${items.map((i) => `<li>${digits(i, l)}</li>`).join("")}</ul>`;
  const row = (k: string, v: string) =>
    `<tr><td>${k}</td><td class="n">${v}</td><td class="n blank"></td></tr>`;
  return `<!doctype html><html lang="${l}"><meta charset="utf-8"><style>${fonts}
@page{size:A4;margin:16mm 16mm 18mm}
*{box-sizing:border-box}body{margin:0;font:400 11.5pt/1.55 Hind;color:#120000}
h1,h2{font-family:Anek;font-weight:700;line-height:1.25;margin:0}h1{font-size:30pt}h2{font-size:15pt;margin:7mm 0 2mm;break-after:avoid}
.top{background:#ffd014;padding:9mm 9mm 7mm;border-radius:5mm;-webkit-print-color-adjust:exact}
p{margin:0 0 2.5mm}table{width:100%;border-collapse:collapse;break-inside:avoid}
td,th{border-bottom:.3mm solid #120000;padding:1.8mm 1mm;text-align:left;font-weight:400}th,.sum td{font-weight:600}
.n{text-align:right;white-space:nowrap}.blank{width:42mm}.field td:first-child{width:52mm}.field td{height:9.5mm}
ul{margin:0;padding-left:5mm}li{margin-bottom:1mm}section{display:flow-root;break-inside:avoid}.note{font-size:10pt;margin-top:3mm}</style>
<div class="top"><p>${d.report}</p><h1>${idea.title[l]}</h1></div>
<p class="note">${f.fillIn}</p>
<section><h2>${f.applicant}</h2><table class="field">${f.fields.map((x) => `<tr><td>${x}</td><td></td></tr>`).join("")}</table></section>
<section><h2>${d.overview}</h2>${idea.overview.map((p) => `<p>${p[l]}</p>`).join("")}</section>
<section><h2>${d.costs}</h2><table><tr><th>${f.item}</th><th class="n">${f.estimate}</th><th class="n blank">${f.quote}</th></tr>
${idea.costs.map((c) => row(c.item[l], rupees(c.amount, l))).join("")}
<tr class="sum"><td>${d.total}</td><td class="n">${rupees(startCost(idea), l)}</td><td></td></tr></table><p class="note">${d.costsNote}</p></section>
<section><h2>${f.finance}</h2><table class="field">${[f.own, f.loan, f.subsidy].map((x) => `<tr><td>${x}</td><td></td></tr>`).join("")}</table></section>
<section><h2>${d.earnings}</h2><p>${f.typical}</p><table>
${row(e.unit[l], digits(String(e.units), l))}${row(d.price, rupees(e.price, l))}${row(d.unitCost, rupees(e.unitCost, l))}${row(d.fixedCost[e.period], rupees(e.fixedCost, l))}
<tr class="sum"><td>${d.left[e.period]}</td><td class="n">${rupees(surplus(e.units, e.price, e.unitCost, e.fixedCost), l)}</td><td></td></tr></table>
<p class="note">${digits(e.note[l], l)} ${d.beforeTax}</p></section>
<section><h2>${d.customers}</h2>${list(idea.customers.map((x) => x[l]))}</section>
<section><h2>${d.licences}</h2>${list(idea.licences.map((x) => x[l]))}</section>
<section><h2>${d.risks}</h2>${list(idea.risks.map((x) => x[l]))}</section>
<p class="note">${d.footerNote} tarunudyojak.in</p></html>`;
}

function sheet(idea: Idea, l: Locale) {
  const f = form[l];
  const n = idea.costs.length + 1;
  const rows = [
    [f.item, f.estimate, f.quote, f.diff],
    ...idea.costs.map((c, i) => [c.item[l], c.amount, "", `=C${i + 2}-B${i + 2}`]),
    [dict(l).total, `=SUM(B2:B${n})`, `=SUM(C2:C${n})`, `=C${n + 1}-B${n + 1}`],
  ];
  // The byte-order mark makes Excel read Marathi correctly.
  return `\uFEFF${rows.map((r) => r.map((v) => `"${String(v).replaceAll('"', '""')}"`).join(",")).join("\r\n")}\r\n`;
}

const mime: Record<string, string> = {
  ".html": "text/html",
  ".css": "text/css",
  ".js": "text/javascript",
  ".woff2": "font/woff2",
  ".svg": "image/svg+xml",
};
const server = createServer((req, res) => {
  const path = decodeURIComponent((req.url ?? "/").split("?")[0] ?? "/");
  const file = extname(path) ? path : `${path}.html`;
  try {
    const body = readFileSync(join(root, "out", file));
    res.writeHead(200, { "content-type": mime[extname(file)] ?? "application/octet-stream" }).end(body);
  } catch {
    res.writeHead(404).end();
  }
}).listen(0);
const address = server.address();
const port = typeof address === "object" && address ? address.port : 0;

const browser = await chromium.launch();
mkdirSync(join(pub, "og"), { recursive: true });

async function shoot(l: Locale, slug?: string) {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await page.goto(`http://localhost:${port}/${l}${slug ? `/ideas/${slug}` : ""}`, {
    waitUntil: "networkidle",
  });
  // A share preview needs the title and drawing only, larger than on the page.
  await page.addStyleTag({
    content: slug
      ? "nav,body>header .btn,article>header>a{display:none!important}article>header{height:540px;padding:0 60px!important;display:grid;align-items:center}article>header p{font-size:30px!important}body>header{border:0!important}body>header>div{padding:20px 60px 0!important}"
      : "nav,body>header .btn,#home .btn{display:none!important}body>header{border:0!important}body>header>div{padding:14px 40px 0!important}#home{padding:14px 40px 0!important}#home h1{font-size:88px!important}.scene-item svg{animation:none!important}",
  });
  await page.screenshot({ path: join(pub, "og", `${slug ?? "home"}-${l}.png`) });
  await page.close();
}

await Promise.all(
  locales.map(async (l) => {
    await shoot(l);
    const page = await browser.newPage();
    for (const idea of ideas) {
      const dir = join(pub, "ideas", idea.slug);
      mkdirSync(dir, { recursive: true });
      writeFileSync(join(dir, `cost-sheet-${l}.csv`), sheet(idea, l));
      await page.setContent(report(idea, l));
      await page.evaluate("document.fonts.ready");
      await page.pdf({
        path: join(dir, `project-report-${l}.pdf`),
        preferCSSPageSize: true,
        printBackground: true,
      });
      await shoot(l, idea.slug);
    }
  }),
);
await browser.close();
server.close();
