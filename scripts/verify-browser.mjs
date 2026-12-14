import { createRequire } from "node:module";
import { readFile, mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const root = resolve(import.meta.dirname, "..");
const { pages } = JSON.parse(await readFile(resolve(root, "scripts/page-manifest.json"), "utf8"));
const base = process.env.SITE_URL || "http://127.0.0.1:4187";
const output = resolve(root, process.env.TEST_RESULTS || "test-results/browser");
await mkdir(output, { recursive: true });
const browser = await chromium.launch({ headless: true, ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {}) });
const failures = [], checks = [], screenshots = [];
const cookies = process.env.BROWSER_COOKIE_JAR ? (await readFile(process.env.BROWSER_COOKIE_JAR, "utf8")).split("\n").map(line => line.replace(/^#HttpOnly_/, "")).filter(line => !line.startsWith("#") && line.split("\t").length === 7).map(line => {
  const [domain, , path, secure, expires, name, value] = line.split("\t");
  return { domain, path, secure: secure === "TRUE", expires: Number(expires) || -1, name, value };
}) : [];
const context = await browser.newContext();
if (cookies.length) await context.addCookies(cookies);
const page = await context.newPage();
page.on("pageerror", error => failures.push(`JS: ${error.message}`));
page.on("console", message => { if (message.type() === "error") failures.push(`Console: ${message.text()}`); });

try {
  for (const width of [320, 360, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: width < 600 ? 844 : 1000 });
    for (const entry of pages) {
      const response = await page.goto(base + entry.route, { waitUntil: "load" });
      if (new URL(page.url()).pathname !== entry.route) failures.push(`${entry.route} ${width}: unexpected redirect to ${page.url()}`);
      if (response.status() !== 200) failures.push(`${entry.route} ${width}: HTTP ${response.status()}`);
      await page.evaluate(async () => {
        await document.fonts.ready;
        const images = [...document.images];
        images.forEach(img => img.loading = "eager");
        await Promise.all(images.map(img => img.complete ? null : new Promise(resolve => { img.onload = resolve; img.onerror = resolve; })));
        await Promise.all(images.map(img => img.decode().catch(() => {})));
      });
      const result = await page.evaluate(() => {
        const overflow = [...document.querySelectorAll("main *, header *, footer *")].filter(el => {
          const r = el.getBoundingClientRect();
          return el.checkVisibility() && r.width > 0 && (r.right > innerWidth + 1 || r.left < -1) && getComputedStyle(el).position !== "absolute";
        }).map(el => `${el.tagName}.${el.className}`).slice(0, 5);
        const framing = [...document.querySelectorAll('.archive-photo, .dossier-photo, .inspection-image')].filter(el=>el.checkVisibility()).map(el => {
          const box = el.getBoundingClientRect(), img = el.querySelector('img').getBoundingClientRect();
          const expected = el.classList.contains('inspection-image') ? 16/9 : el.classList.contains('archive-photo') ? 16/10 : innerWidth <= 600 ? 4/3 : 21/9;
          return { ratio: box.width/box.height, expected, imageHeight: img.height, height: el.clientHeight };
        });
        return { scrollWidth: document.documentElement.scrollWidth, width: innerWidth, overflow, framing, brokenImages: [...document.images].filter(img => !img.complete || !img.naturalWidth).map(img => img.currentSrc), h1: document.querySelector("h1").innerText, language: document.documentElement.lang };
      });
      if (result.scrollWidth > width || result.overflow.length || result.brokenImages.length) failures.push(`${entry.route} ${width}: ${JSON.stringify(result)}`);
      if (result.language !== entry.lang) failures.push(`${entry.route}: incorrect language`);
      if (result.framing.some(f => Math.abs(f.ratio-f.expected) > .01 || Math.abs(f.imageHeight-f.height) > 1)) failures.push(`${entry.route}: image framing failed ${JSON.stringify(result.framing)}`);
      if (width <= 768) {
        const menu = page.locator("[data-mobile-menu]");
        await menu.locator("summary").focus();
        await page.keyboard.press("Enter");
        if (await menu.getAttribute("open") === null) failures.push(`${entry.route}: keyboard menu failed`);
        const navLink = menu.locator("nav a").first();
        await navLink.focus();
        await page.keyboard.press("Escape");
        if (await menu.getAttribute("open") !== null) failures.push(`${entry.route}: Escape did not close menu`);
        if (!await menu.locator("summary").evaluate(el => el === document.activeElement)) failures.push(`${entry.route}: menu focus not restored`);
      }
      checks.push({ route: entry.route, width, status: response.status(), ...result });
      if ((width === 390 && ["home", "shingen", "mikoshi", "company", "banking", "engram-technology", "archive", "client-intake", "case-disposition", "night-city-operations", "organization", "territorial-access"].includes(entry.id)) || (width === 1440 && ["home", "products", "company", "engram-technology", "archive", "client-intake", "organization", "night-city-operations", "territorial-access"].includes(entry.id))) {
        const file = `${entry.id}-${entry.lang}-${width}.png`;
        await page.locator("summary").evaluate(el => el.blur());
        await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
        await page.waitForTimeout(100);
        await page.screenshot({ path: resolve(output, file), animations: "disabled" });
        screenshots.push(file);
      }
    }
    console.log(`Checked ${pages.length} pages at ${width}px`);
  }
  for (const [width,height] of [[320,568],[360,640],[390,740],[1440,736],[1265,736],[1024,650],[768,650]]) for (const locale of ["","/ja"]) {
    await page.setViewportSize({width,height});
    await page.goto(base+locale+"/");
    const overlap = await page.evaluate(()=>{
      const copy=document.querySelector('.imperial-copy').getBoundingClientRect();
      const hero=document.querySelector('.imperial-hero').getBoundingClientRect();
      const actions=document.querySelector('.hero-actions').getBoundingClientRect();
      const link=document.querySelector('.scene-location').getBoundingClientRect();
      const nav=document.querySelector('.scene-controls').getBoundingClientRect();
      return copy.top < hero.top || actions.bottom > nav.top || link.right > nav.left;
    });
    if (overlap) failures.push(`Hero controls overlap: ${locale} ${width}x${height}`);
  }
  const noJS = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  if (cookies.length) await noJS.addCookies(cookies);
  const plain = await noJS.newPage();
  for (const entry of pages) {
    await plain.goto(base + entry.route);
    if (!await plain.locator("h1").isVisible()) failures.push(`${entry.route}: content missing without JS`);
    for (const selector of [".ops-hub-card",".authority-panel",".inspection-view",".pin-readout","[data-bulletin-row]"]) {
      if (await plain.locator(selector).count() !== await plain.locator(selector+":visible").count()) failures.push(entry.route+": hidden no-JS "+selector);
    }
    if (await plain.locator("[data-filter]:visible,[data-compare-btn]:visible").count()) failures.push(entry.route+": inactive catalog controls");
    await plain.locator("summary").click();
    if (!await plain.locator(".mobile-menu nav a").first().isVisible()) failures.push(`${entry.route}: no-JS menu missing`);
    const alt = plain.locator(`.language-switch a[lang="${entry.lang === "en" ? "ja" : "en"}"]`);
    await alt.click();
    if (plain.url() !== base + new URL(entry.alternates[entry.lang === "en" ? "ja" : "en"]).pathname) failures.push(`${entry.route}: no-JS language link failed`);
  }
  for (const prefix of ["", "/ja"]) {
    await plain.goto(base + prefix + "/products/relic/");
    await plain.locator('.record-reference a').click();
    for (const id of ["client-intake", "access-review", "identity-assessment", "succession-directive", "case-disposition"]) {
      if (!plain.url().endsWith(prefix + "/archive/" + id + "/")) failures.push("No-JS archive trail failed: " + id);
      await plain.locator('.record-navigation a').last().click();
    }
    if (!plain.url().endsWith(prefix + "/archive/")) failures.push("No-JS archive return failed");
    await plain.goto(base + prefix + "/archive/asset-succession/");
    for (const id of ["asset-succession","territorial-access","institutional-review"]) {
      if (!plain.url().endsWith(prefix + "/archive/" + id + "/")) failures.push("No-JS regional trail failed: " + id);
      await plain.locator('.record-navigation a').last().click();
    }
    await plain.goto(base + prefix + "/products/relic/");
    if (await plain.locator('.inspection-view:visible').count() !== 3 || await plain.locator('[data-search-open]').isVisible()) failures.push("No-JS inspection/search fallback failed");
  }
  await noJS.close();
  console.log("Checked all pages with JavaScript disabled");
  for (const locale of ["", "/ja"]) for (const width of [390,1440]) {
    await page.setViewportSize({width,height:844});
    await page.goto(base + locale + "/");
    if (await page.evaluate(()=>performance.getEntriesByType("resource").some(e=>e.name.includes(".mp4")))) failures.push("Unexpected video download");
    console.log("Checking media and comparison",locale, width);
    const step = page.locator('[data-step="1"]');
    await step.click();
    await page.locator("[data-scene]:not([hidden]) img").evaluate(el=>el.decode());
    await step.press("ArrowRight");
    const active = page.locator("[data-scene]:not([hidden])");
    if (!await active.locator("img").evaluate(el=>el.decode().then(()=>el.currentSrc.includes("orbital")))) failures.push("Scene navigation");
    const film = page.locator("[data-film]");
    await film.press("Enter");
    await page.waitForFunction(()=>document.querySelector("video").currentTime > .15,null,{timeout:6500});
    if (!await page.locator("video").evaluate(v=>v.currentSrc.includes(innerWidth<innerHeight?"portrait":"wide") && v.videoWidth>0 && v.duration===15)) failures.push("Incorrect film version");
    await page.keyboard.press("Escape");
    await page.waitForFunction(()=>!document.querySelector("video").getAttribute("src") && document.activeElement.matches("[data-film]"));
    await page.goto(base + locale + "/operations/night-city/");
    await page.locator(".bulletin-controls [role=tab]").last().press("ArrowLeft");
    const row = page.locator("[data-bulletin-row]:visible");
    if (await row.count()!==1 || await row.getAttribute("data-bulletin-row")!=="1" || !await row.locator("a").evaluate(a=>a.href.endsWith("territorial-access/"))) failures.push("Bulletin tab "+locale+width);
    await page.goto(base + locale + "/products/");
    const buttons=page.locator("[data-compare-btn]");
    await buttons.nth(0).click();
    await buttons.nth(1).click();
    await buttons.nth(2).click();
    await page.locator('.replacement button[value="1"]').click();
    await page.locator('[data-compare-open]').click();
    await page.waitForFunction(()=>document.querySelector("[data-compare-tray]").getBoundingClientRect().top < 140);
    if(!await page.locator(".compare-table").evaluate(table=>table.querySelectorAll("img").length===2 && table.scrollWidth<=table.clientWidth+2 && document.documentElement.scrollWidth===innerWidth)) failures.push("Comparison layout "+locale+width);
    await page.locator("[data-compare-clear]").click();
  }
  for (const locale of ["", "/ja"]) {
    await page.goto(base + locale + "/products/relic/");
    await page.locator('.record-reference a').click();
    if (!page.url().endsWith(locale + "/archive/client-intake/")) failures.push("Relic dossier discovery failed");
    for (const id of ["access-review", "identity-assessment", "succession-directive", "case-disposition"]) {
      await page.locator('.record-navigation a').last().click();
      if (!page.url().endsWith(locale + "/archive/" + id + "/")) failures.push("Dossier sequence failed: " + id);
    }
    await page.locator('.record-navigation a').last().click();
    if (!page.url().endsWith(locale + "/archive/")) failures.push("Dossier return failed");
    await page.goto(base + locale + "/");
    await page.locator('[data-search-open]').click();
    const input = page.locator('#search-query');
    await input.fill("TA / 1102 / 02");
    await page.locator('#search-results a').first().waitFor();
    if (!await page.locator('#search-results a').first().evaluate(a=>a.href.endsWith("/archive/territorial-access/")) || !await page.locator(".search-group").count()) failures.push("Exact document search failed");
    await page.screenshot({path:resolve(output,"search-"+(locale ? "ja" : "en")+".png")});
    await input.press("ArrowDown");
    await page.keyboard.press("Enter");
    await page.waitForURL(base + locale + "/archive/territorial-access/");
    if (!page.url().endsWith(locale + "/archive/territorial-access/")) failures.push("Search keyboard navigation failed");
    await page.locator('[data-search-open]').click();
    await input.fill(locale ? "ナイトシティ" : "NC-1102");
    await page.locator('#search-results a').first().waitFor();
    if (await page.locator('#search-results a').count() < 1) failures.push("Localized body search failed");
    await input.fill("<img src=x onerror=alert(1)>");
    if (await page.locator('#search-results img').count() || await page.locator('#search-results a').count()) failures.push("Search escaping/empty state failed");
    await page.keyboard.press("Escape");
    await page.locator('#site-search').waitFor({state:"hidden"});
    await page.waitForFunction(()=>document.querySelector('[data-search-open]')===document.activeElement);
    if (await page.locator('#site-search').isVisible() || !await page.locator('[data-search-open]').evaluate(el=>el===document.activeElement)) failures.push("Search Escape/focus failed");
    for (const id of ["relic","shingen","yukimura","mikoshi"]) {
      await page.goto(base + locale + "/products/" + id + "/");
      const tabs = page.locator('.inspection-tabs [role=tab]');
      if (await page.locator(".callout-pin:visible").count()) failures.push("Invisible annotations interactive: "+id);
      await page.locator("[data-schematic-toggle]").click();
      if (!await page.locator(".callout-pin:visible").count()) failures.push("No annotations: "+id);
      await page.locator("[data-schematic-toggle]").click();
      await tabs.first().focus();
      await page.keyboard.press("End");
      const count = await tabs.count();
      if (await tabs.last().getAttribute('aria-selected') !== "true" || await page.locator('.inspection-view:visible').count() !== 1 || !await page.locator('#view-'+(count-1)).isVisible()) failures.push("Inspection keyboard selection failed: "+id);
      if (!locale && id === "relic") await page.locator('#inspection').screenshot({path:resolve(output,"relic-inspection.png")});
    }
  }
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(base + "/products/shingen/");
  const before = await page.locator("[data-scramble]").allTextContents();
  await page.waitForTimeout(600);
  const after = await page.locator("[data-scramble]").allTextContents();
  if (JSON.stringify(before) !== JSON.stringify(after)) failures.push("Reduced motion scramble changed");
  if (await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior) !== "auto") failures.push("Reduced motion smooth scroll remains");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto(base + "/products/shingen/");
  await page.waitForTimeout(600);
  const expectedCodes = await page.evaluate(html => [...new DOMParser().parseFromString(html, "text/html").querySelectorAll("[data-scramble]")].map(el => el.textContent), await readFile(resolve(root, "products/shingen/index.html"), "utf8"));
  if (JSON.stringify(await page.locator("[data-scramble]").allTextContents()) !== JSON.stringify(expectedCodes)) failures.push("Letter-lock labels did not settle");
  await page.goto(base + "/products/relic/#profile");
  await page.locator('.language-switch a[lang="ja"]').click();
  if (!page.url().endsWith("/ja/products/relic/#profile")) failures.push("Language switch lost fragment");
  await writeFile(resolve(output, "report.json"), JSON.stringify({ base, checkedAt: new Date().toISOString(), viewportChecks: checks.length, noJavaScriptPages: pages.length, checks, screenshots, failures }, null, 2) + "\n");
  console.log(`${failures.length ? "FAIL" : "PASS"}: ${checks.length} viewport checks, ${pages.length} no-JS pages, keyboard navigation, archive trail, language links, reduced motion`);
  if (failures.length) { console.error(failures.join("\n")); process.exitCode = 1; }
} finally {
  await browser.close();
}
