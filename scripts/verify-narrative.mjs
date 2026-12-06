import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { dossiers, loyaltyRecords, fieldStories } from "./archive-content.mjs";
import { pages, assets, products } from "./site-content.mjs";
import {
  networkProfiles,
  networkRecords,
  regionalBulletin,
  connections,
  inspections,
  institutionalEntities,
  authorityScenarios,
} from "./network-content.mjs";

const manifest = JSON.parse(await readFile(new URL("./page-manifest.json", import.meta.url), "utf8"));

// 1. Chronology & bilingual completeness across all 3 archive cases (11 dossiers)
assert.equal(dossiers.length, 5);
assert.deepEqual(dossiers.map(d => d.day), [0, 18, 26, 31, 44]);
assert.equal(networkRecords.length, 3);
assert.deepEqual(networkRecords.map(d => d.day), [0, 1, 7]);
assert.equal(loyaltyRecords.length, 3);
assert.deepEqual(loyaltyRecords.map(d => d.day), [0, 4, 11]);

const allRecords = [...dossiers, ...networkRecords, ...loyaltyRecords];
const pageIds = new Set(pages.map(p => p.id));

for (const d of allRecords) {
  assert(pageIds.has(d.id) && pageIds.has(d.publicPage) && assets[d.image], `Invalid record metadata: ${d.id}`);
  assert(d.ringi?.drafted && d.ringi?.reviewed && d.ringi?.approved && d.ringi?.sealed, `Missing ringi stamps: ${d.id}`);
  const words = d.sections.map(s => s[1].en).join(" ").split(/\s+/).length;
  assert(words >= 100 && words <= 650, `${d.id}: unexpected word count ${words}`);
  for (const [heading, copy] of d.sections) {
    assert(heading.en && heading.ja && copy.en && copy.ja);
    assert(copy.ja.length >= 100, `${d.id}: abbreviated Japanese section`);
  }
  for (const prefix of ["", "ja/"]) {
    const html = await readFile(new URL(`../${prefix}archive/${d.id}/index.html`, import.meta.url), "utf8");
    assert(html.includes(d.caseId) && html.includes('class="shell record-navigation"'));
    assert(html.includes('class="redaction"') && html.includes('class="ringi-grid"'));
    assert(!/password|type="password"|localStorage|setInterval/.test(html));
  }
}

// 2. Verify celebrated verbatim annotations across NC-0417 & NC-1102 remain intact
const protectedAnnotations = [
  ["client-intake", "The daughter asked whether the appointment would still belong to her mother. The question was entered under scheduling."],
  ["access-review", "Correspondence retains the phrase 'bring her home.' The disposition field uses 'external release.'"],
  ["identity-assessment", "Research records the question. It does not classify the daughter's pause before answering."],
  ["succession-directive", "Avoid the phrase technical impossibility where the decision is an authorization decision."],
  ["case-disposition", "The institution can account for the cartridge, the instruction, and the correspondence. The daughter's remaining question concerns the person."],
  ["territorial-access", "The service cabinet key was returned to the counter. Nobody had asked for it back."],
  ["institutional-review", "The public statement occupies one line. The exception requires all three records."],
];
for (const [id, snippet] of protectedAnnotations) {
  const rec = allRecords.find(r => r.id === id);
  const blob = `${rec.annotation.en} ${rec.sections.map(s => s[1].en).join(" ")}`;
  assert(blob.includes(snippet), `Protected narrative line missing in ${id}: ${snippet}`);
}

// 3. Enforce Two-Voice Rule across ALL rendered HTML pages
const forbiddenInMain = [
  /not an official/i,
  /visual reconstruction/i,
  /speculative post-2077/i,
  /Fictional internal records/i,
  /canonical internal security/i,
  /canonical game/i,
  /real-world operating procedure/i,
  /illustrative product view/i,
];

for (const entry of manifest.pages) {
  const html = await readFile(new URL(`../${entry.file}`, import.meta.url), "utf8");
  const mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/);
  const footerMatch = html.match(/<footer[^>]*>([\s\S]*?)<\/footer>/);
  assert(mainMatch && footerMatch, `Missing main/footer landmarks on ${entry.route}`);
  const mainText = mainMatch[1];
  const footerText = footerMatch[1];

  // Every page footer carries honest fiction disclosure
  assert(/design fiction/i.test(footerText) || /デザインフィクション/.test(footerText), `Missing footer disclosure on ${entry.route}`);

  if (entry.id !== "about") {
    for (const pat of forbiddenInMain) {
      assert(!pat.test(mainText), `Meta-disclaimer leaked into <main> of ${entry.route}: ${pat}`);
    }
  }
  if (entry.section !== "archive" && entry.id !== "about") {
    assert(!/soulkiller|ソウルキラー/i.test(mainText), `Public non-archive page exposes Soulkiller on ${entry.route}`);
  }
}

// 4. Typed Entity Graph & Interactive Surface checks
for (const p of pages.filter(p => p.section !== "archive" && p.id !== "about")) {
  const story = fieldStories[p.id];
  assert((story && assets[story.image]) || networkProfiles.some(n => n.id === p.id), `Missing public narrative anchor: ${p.id}`);
  if (story) assert(pageIds.has(story.dossier || story.target), `Invalid story target for ${p.id}`);
}

const graph = JSON.parse(await readFile(new URL("../assets/institutional-relationships.json", import.meta.url), "utf8"));
const entityIds = new Set(graph.entities.map(e => e.id));
assert.equal(entityIds.size, graph.entities.length);
for (const edge of graph.edges) {
  assert(entityIds.has(edge.from) && entityIds.has(edge.to), `Dangling edge: ${edge.from} -> ${edge.to}`);
}
for (const entity of institutionalEntities) {
  const page = pages.find(p => p.id === entity.page);
  for (const prefix of ["", "ja"]) {
    const html = await readFile(new URL(`..${prefix ? "/" + prefix : ""}${page.route}index.html`, import.meta.url), "utf8");
    assert(html.includes(`id="${entity.anchor}"`), `Missing entity anchor #${entity.anchor} on ${prefix}${page.route}`);
  }
}
for (const sc of authorityScenarios) {
  assert(entityIds.has(sc.issuer) && entityIds.has(sc.reviewer) && entityIds.has(sc.enforcer));
  assert(allRecords.some(r => r.id === sc.recordId) && allRecords.some(r => r.id === sc.secondaryRecordId));
}
assert.deepEqual(regionalBulletin.map(b => b.day), [0, 1, 7]);
for (const [from, related] of Object.entries(connections)) {
  assert(pageIds.has(from));
  for (const id of related) assert(pageIds.has(id));
}
for (const prod of products) {
  const views = inspections[prod.id];
  assert(Array.isArray(views) && views.length >= 2, `Missing inspection views for ${prod.id}`);
  for (const v of views) {
    assert(assets[v.asset] && v.name.en && v.name.ja && v.copy.en && v.copy.ja && v.pins?.length >= 1);
  }
}

// 5. Content-hashed search index coverage & tokenized multi-word matching
for (const lang of ["en", "ja"]) {
  const filename = manifest.searchFiles?.[lang];
  assert(filename && new RegExp(`^search-${lang}\\.[0-9a-f]{8}\\.json$`).test(filename), `Invalid hashed index name for ${lang}: ${filename}`);
  const index = JSON.parse(await readFile(new URL(`../assets/${filename}`, import.meta.url), "utf8"));
  assert.equal(index.length, pages.length);
  assert.equal(new Set(index.map(p => p.url)).size, pages.length);
  assert(index.find(p => p.id === "territorial-access").text.includes("NC-1102"));
  assert(index.find(p => p.id === "loyalty-intake").text.includes("NC-1189"));
  assert(!/speculative post-2077/i.test(index.find(p => p.id === "company").description));

  const tokCheck = (entry, q) => {
    const tokens = q.toLowerCase().split(/\s+/);
    const hay = `${entry.code} ${entry.name} ${entry.title} ${entry.description} ${entry.aliases} ${entry.text}`.toLowerCase();
    return tokens.every(t => hay.includes(t));
  };
  const mikoshiMatches = index.filter(e => tokCheck(e, lang === "ja" ? "神輿 東京" : "Mikoshi Tokyo"));
  assert(mikoshiMatches.length >= 1, `Multi-word query failed in ${lang}`);
  for (const entry of index) {
    assert(entry.url.startsWith(lang === "ja" ? "/ja/" : "/") && entry.name && entry.description);
  }
}

console.log(
  `PASS: 11 bilingual dossiers (3 chronologies + protected annotations), Two-Voice rule across ${manifest.pages.length} pages, ${products.length} products with schematic pins, typed entity graph, and content-hashed EN/JA search indexes`
);
