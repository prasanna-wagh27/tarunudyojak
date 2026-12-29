/**
 * Publishes ./out with one call to the Cloudflare Workers API.
 *
 * `wrangler deploy` is the normal route. Use this where a proxy adds the Cloudflare credential
 * for you (Claude Code cloud sessions): the proxy replaces the short-lived token wrangler needs
 * for its file upload, so wrangler stops with 401. Here the files travel inside the Worker itself.
 *
 *   CLOUDFLARE_ACCOUNT_ID=... pnpm --filter @tarunudyojak/site deploy:api
 */
import { readdirSync, readFileSync } from "node:fs";
import { join, relative, sep } from "node:path";

const account = process.env.CLOUDFLARE_ACCOUNT_ID;
const token = process.env.CLOUDFLARE_API_TOKEN ?? "set-by-proxy";
if (!account) throw new Error("Set CLOUDFLARE_ACCOUNT_ID");

const name = "tarunudyojak";
const out = join(import.meta.dirname, "../out");
const files = readdirSync(out, { recursive: true, withFileTypes: true })
  .filter((f) => f.isFile() && !["_headers", "_redirects"].includes(f.name))
  .map((f) => relative(out, join(f.parentPath, f.name)).split(sep).join("/"));

const main = `
${files.map((_, i) => `import f${i} from "./f${i}.bin";`).join("\n")}
const files = new Map([${files.map((f, i) => `[${JSON.stringify(`/${f}`)}, f${i}]`).join(",")}]);
const types = { html: "text/html; charset=utf-8", txt: "text/plain; charset=utf-8", js: "text/javascript; charset=utf-8", css: "text/css; charset=utf-8", xml: "application/xml", svg: "image/svg+xml", png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", webp: "image/webp", woff2: "font/woff2", pdf: "application/pdf", csv: "text/csv; charset=utf-8", json: "application/json" };
export default {
  async fetch(request) {
    if (request.method !== "GET" && request.method !== "HEAD") return new Response(null, { status: 405 });
    const url = new URL(request.url);
    let path;
    try { path = decodeURIComponent(url.pathname); } catch { path = "/404"; }
    if (path === "/") return Response.redirect(url.origin + "/mr", 302);
    if (path.endsWith("/")) return Response.redirect(url.origin + "/" + url.pathname.replace(/^\\/+|\\/+$/g, "") + url.search, 307);
    let key = files.has(path) ? path : path + ".html";
    const found = files.has(key);
    if (!found) key = "/404.html";
    return new Response(request.method === "HEAD" ? null : files.get(key), {
      status: found ? 200 : 404,
      headers: {
        "content-type": types[key.split(".").pop()] ?? "application/octet-stream",
        "cache-control": /^\\/(_next\\/static|fonts)\\//.test(key) ? "public, max-age=31536000, immutable" : "public, max-age=0, must-revalidate",
        "x-content-type-options": "nosniff",
        "referrer-policy": "strict-origin-when-cross-origin",
        "x-frame-options": "DENY",
        "permissions-policy": "camera=(), microphone=(), geolocation=()",
      },
    });
  },
};`;

const form = new FormData();
form.set(
  "metadata",
  new Blob([JSON.stringify({ main_module: "main.js", compatibility_date: "2026-12-01" })], {
    type: "application/json",
  }),
);
form.set("main.js", new Blob([main], { type: "application/javascript+module" }), "main.js");
files.forEach((f, i) => {
  const blob = new Blob([readFileSync(join(out, f))], { type: "application/octet-stream" });
  form.set(`f${i}.bin`, blob, `f${i}.bin`);
});

async function call(path, init) {
  const res = await fetch(`https://api.cloudflare.com/client/v4/accounts/${account}${path}`, {
    ...init,
    headers: { authorization: `Bearer ${token}`, ...init?.headers },
  });
  const body = await res.json();
  if (!body.success) throw new Error(`${path}: ${JSON.stringify(body.errors)}`);
  return body.result;
}

await call(`/workers/scripts/${name}`, { method: "PUT", body: form });
await call(`/workers/scripts/${name}/subdomain`, {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ enabled: true }),
});
const { subdomain } = await call("/workers/subdomain");
console.log(`Published ${files.length} files to https://${name}.${subdomain}.workers.dev`);
