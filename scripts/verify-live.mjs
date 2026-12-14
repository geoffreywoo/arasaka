import { readFile, writeFile, mkdir, access } from "node:fs/promises";
import { createHash } from "node:crypto";
import { resolve } from "node:path";
import { assets } from "./site-content.mjs";

const root = resolve(import.meta.dirname, "..");
const manifest = JSON.parse(await readFile(resolve(root, "scripts/page-manifest.json"), "utf8"));
const config = JSON.parse(await readFile(resolve(root, "vercel.json"), "utf8"));
const base = process.env.SITE_URL || manifest.origin;
const output = resolve(root, process.env.TEST_RESULTS || "test-results/live");
const headers = {};
if (process.env.BROWSER_COOKIE_JAR) {
  // Accept only the scoped cookie jar created by Vercel's authenticated curl.
  const lines = (await readFile(process.env.BROWSER_COOKIE_JAR, "utf8")).split("\n").map(line => line.replace(/^#HttpOnly_/, ""));
  headers.Cookie = lines.filter(line => !line.startsWith("#") && line.split("\t").length === 7).filter(line => new URL(base).hostname === line.split("\t")[0].replace(/^\./, "")).map(line => { const fields = line.split("\t"); return `${fields[5]}=${fields[6]}`; }).join("; ");
}
const failures = [], checks = [];
// Retry interrupted reads only. HTTP errors and hash mismatches are final results.
async function readRemote(path) {
  for (let attempt = 0; ; attempt++) {
    try {
      const response = await fetch(base + path, { headers, redirect: "manual", signal: AbortSignal.timeout(30000) });
      const bytes = Buffer.from(await response.arrayBuffer());
      return { response, bytes };
    } catch (error) {
      if (attempt >= 2 || (!error.cause && error.name !== "TimeoutError")) throw error;
      console.warn("Retrying", path, error.cause?.code || error.name);
      await new Promise(resolve => setTimeout(resolve, 500 * (attempt + 1)));
    }
  }
}
const hash = value => createHash("sha256").update(value).digest("hex");
// Keep the number of concurrent requests small when verifying a protected preview.
async function verifyBatch(items, verify) {
  const tasks = items[Symbol.iterator]();
  async function worker() {
    for (const item of tasks) await verify(item);
  }
  await Promise.all(Array.from({ length: 6 }, worker));
}
await verifyBatch(manifest.pages, async entry => {
  const { response, bytes } = await readRemote(entry.route);
  let body = bytes.toString("utf8");
  const localHTML = await readFile(resolve(root, entry.file), "utf8");
  const trailer = body.slice(localHTML.length);
  if (base !== manifest.origin && body.startsWith(localHTML) && /^<script async data-explicit-opt-in="true" data-deployment-id="dpl_[A-Za-z0-9]+" src="https:\/\/vercel\.live\/_next-live\/feedback\/feedback\.js"><\/script>$/.test(trailer)) body = localHTML;
  if (response.status !== 200 || hash(body) !== entry.hash) failures.push(`${entry.route}: status/content mismatch (${response.status})`);
  if (response.headers.get("x-content-type-options") !== "nosniff") failures.push(`${entry.route}: missing security header`);
  if (base === manifest.origin && /noindex/i.test(response.headers.get("x-robots-tag") || "")) failures.push(`${entry.route}: production is noindex`);
  checks.push({ route: entry.route, status: response.status, hash: hash(body) });
});
console.log("Checked localized HTML; failures:", failures.length);
const metadata = JSON.parse(await readFile(resolve(root,"assets/image-manifest.json"),"utf8"));
const imagePaths = Object.entries(assets).flatMap(([key,a]) => (metadata[key].widths || [480,960,1600]).flatMap(width => ["jpg","webp"].map(ext => `/assets/${a.stem}-${width}.${ext}`)));
for (const a of Object.values(assets)) {
  const mobile = `/assets/${a.stem}-mobile.webp`;
  try { await access(resolve(root, mobile.slice(1))); imagePaths.push(mobile); } catch (error) { if (error.code !== "ENOENT") throw error; }
}
const sharedAssets = [
  "/styles.css",
  "/app.js",
  "/robots.txt",
  "/sitemap.xml",
  "/assets/icons.svg",
  "/assets/orbitron-900.ttf",
  "/assets/orbital-campus-v7-mobile.webp",
  "/assets/waterfront-v7-gate.webp",
  "/assets/films/westbound-portrait-v7.mp4",
  "/assets/films/westbound-wide-v7.mp4",
  "/assets/institutional-relationships.json",
  `/assets/${manifest.searchFiles.en}`,
  `/assets/${manifest.searchFiles.ja}`,
  "/assets/fonts/chakra-petch-600.woff2",
  "/assets/fonts/chakra-petch-700.woff2",
  "/assets/fonts/ibm-plex-sans-400.woff2",
  "/assets/fonts/ibm-plex-sans-500.woff2",
  "/assets/fonts/ibm-plex-sans-600.woff2",
  "/assets/fonts/ibm-plex-mono-400.woff2",
  "/assets/fonts/ibm-plex-mono-500.woff2",
  "/assets/fonts/shippori-mincho-600.woff2",
];
const paths = new Set(manifest.pages.flatMap(entry => [entry.image, entry.social]).concat(imagePaths, sharedAssets));
await verifyBatch(paths, async path => {
  const { response, bytes: remote } = await readRemote(path);
  const local = await readFile(resolve(root, path.slice(1)));
  if (response.status !== 200 || hash(remote) !== hash(local)) failures.push(`${path}: status/asset mismatch (${response.status})`);
  checks.push({ asset: path, status: response.status, bytes: remote.length });
});
console.log(`Checked ${paths.size} assets; failures: ${failures.length}`);
await verifyBatch(config.redirects, async rule => {
  const path = rule.source.includes(":path(") ? rule.source.split(":path(")[0] + "legacy-check" + (rule.source.endsWith("/") ? "/" : "") : rule.source.replace(":path*", "legacy-check");
  const { response } = await readRemote(path);
  const location = response.headers.get("location");
  const destination = location ? new URL(location, base).pathname : null;
  if (response.status !== 308 || destination !== rule.destination) failures.push(`${path}: expected 308 to ${rule.destination}, got ${response.status} to ${destination}`);
  checks.push({ redirect: path, status: response.status, destination });
});
await mkdir(output, { recursive: true });
await writeFile(resolve(output, "report.json"), JSON.stringify({ base, checkedAt: new Date().toISOString(), failures, checks }, null, 2) + "\n");
console.log(`${failures.length ? "FAIL" : "PASS"}: ${manifest.pages.length} live HTML hashes, shared assets/sitemap, ${config.redirects.length} permanent redirects`);
if (failures.length) { console.error(failures.join("\n")); process.exitCode = 1; }
