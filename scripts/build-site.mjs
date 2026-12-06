import { mkdir, readFile, writeFile, readdir, unlink } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { createHash } from "node:crypto";
import {
  origin,
  languages,
  pair,
  assets,
  businesses,
  products,
  heritageSystems,
  pages,
  label,
  retiredRoutes,
} from "./site-content.mjs";
import { dossiers, loyaltyRecords, fieldStories } from "./archive-content.mjs";
import {
  networkProfiles,
  networkRecords,
  regionalBulletin,
  globalHubs,
  inspections,
  institutionalEntities,
  institutionalEdges,
  authorityScenarios,
  connections,
} from "./network-content.mjs";
import { hankoSealSvg, engramPipelineSvg, operationsMapSvg } from "./svg-schematics.mjs";

const root = resolve(import.meta.dirname, "..");
const records = [...dossiers, ...networkRecords, ...loyaltyRecords];

const esc = value =>
  String(value).replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const t = (value, lang) => value?.[lang] ?? value;
const route = (path, lang) => (lang === "ja" ? `/ja${path}` : path);
const relative = (path, current) =>
  `${"../".repeat(current.split("/").filter(Boolean).length)}${path.replace(/^\//, "")}` || "./";
const text = (tag, value, lang, cls = "") =>
  `<${tag}${cls ? ` class="${cls}"` : ""}>${esc(t(value, lang))}</${tag}>`;

const icon = name =>
  `<svg class="icon" aria-hidden="true"><use href="#icon-${name}"></use></svg>`;
const arrowUpRight = icon("arrow-up-right");
const arrowDown = icon("arrow-down");
const arrowLeft = icon("arrow-left");

const find = id => {
  const found = pages.find(p => p.id === id);
  if (!found) throw new Error(`Unknown page ID: ${id}`);
  return found;
};
const url = (id, lang, current, hash = "") =>
  relative(route(find(id).route, lang), current) + (hash ? `#${hash}` : "");
const link = (id, lang, current, caption = label(id), cls = "text-link", hash = "", iconHtml = arrowUpRight) =>
  `<a class="${cls}" href="${url(id, lang, current, hash)}">${esc(t(caption, lang))}${iconHtml}</a>`;

const imageMetadata = JSON.parse(await readFile(resolve(root, "assets/image-manifest.json"), "utf8"));
const sprite = await readFile(resolve(root, "assets/icons.svg"), "utf8");

function image(id, lang, current, cls = "", eager = false, mobile = false) {
  const asset = assets[id];
  const meta = imageMetadata[id];
  if (!asset || !meta) throw new Error(`Missing asset or metadata for: ${id}`);
  const src = (size, ext) => relative(`/assets/${asset.stem}-${size}.${ext}`, current);
  const sizes =
    cls.includes("hero-media") || cls.includes("imperial-photo") || cls.includes("regional-photo")
      ? "(max-width:600px) 900px, 100vw"
      : "(max-width:600px) 100vw, (max-width:1000px) 50vw, 720px";
  const set = ext => [480, 960, 1600].map(size => `${src(size, ext)} ${size}w`).join(", ");
  return `<picture class="${cls}" style="--image-position:${asset.position}">${
    mobile ? `<source media="(max-width:600px)" srcset="${src("mobile", "webp")}" type="image/webp">` : ""
  }<source type="image/webp" srcset="${set("webp")}" sizes="${sizes}"><img src="${src(
    960,
    "jpg"
  )}" srcset="${set("jpg")}" sizes="${sizes}" width="${meta.width}" height="${meta.height}" alt="${esc(
    t(asset.alt, lang)
  )}" ${eager ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"'} decoding="async"></picture>`;
}

function telemetryRibbon(lang, current) {
  const era = lang === "ja" ? "再興元年 // 東京証券: 9901" : "RESTORATION YEAR 1 // TYO: 9901";
  const clearance = lang === "ja" ? "公開区分: PUBLIC-00" : "CLEARANCE: PUBLIC-00";
  return `<div class="telemetry-bar" role="region" aria-label="${lang === "ja" ? "拠点状況" : "Global telemetry"}">
    <div class="telemetry-inner">
      <div class="telemetry-group">
        <span class="telemetry-dot" aria-hidden="true"></span>
        <span>TYO 35.6762°N</span>
        <span class="telemetry-clock" data-clock-tyo>19:30 JST</span>
        <span class="telemetry-sep" aria-hidden="true">/</span>
        <span>NC 35.3733°N</span>
        <span class="telemetry-clock" data-clock-nc>02:30 PST</span>
      </div>
      <div class="telemetry-group telemetry-right">
        <span>${era}</span>
        <span class="telemetry-sep" aria-hidden="true">//</span>
        <span>${clearance}</span>
        <a class="telemetry-archive-link" href="${url("archive", lang, current)}">${lang === "ja" ? "文書管理室" : "RECORDS"}</a>
      </div>
    </div>
  </div>`;
}

function header(page, lang, current) {
  const primaryIds = ["businesses", "products", "research", "company", "operations"];
  const nav = primaryIds
    .map(
      id =>
        `<a href="${url(id, lang, current)}"${page.section === id ? ' aria-current="page"' : ""}>${esc(
          t(label(id), lang)
        )}</a>`
    )
    .join("");
  const archiveLink = `<a href="${url("archive", lang, current)}"${
    page.section === "archive" ? ' aria-current="page"' : ""
  }>${esc(t(label("archive"), lang))}</a>`;

  return `<a class="skip-link" href="#main">${lang === "ja" ? "本文へ移動" : "Skip to content"}</a>
  ${telemetryRibbon(lang, current)}
  <header class="site-header">
    <a class="site-brand" href="${url("home", lang, current)}" aria-label="${
    lang === "ja" ? "荒坂株式会社 ホーム" : "Arasaka home"
  }">
      <img class="brand-mark" src="${relative("/assets/arasaka-mark-white.png", current)}" width="78" height="77" alt="">
      <img class="brand-wordmark" src="${relative("/assets/arasaka-wordmark-clean-white.png", current)}" width="1192" height="182" alt="Arasaka">
    </a>
    <nav class="desktop-nav" aria-label="${lang === "ja" ? "主要ナビゲーション" : "Primary"}">${nav}${archiveLink}</nav>
    <div class="header-tools">
      <button class="search-trigger" data-search-open type="button" hidden aria-label="${
        lang === "ja" ? "検索 (Cmd+K)" : "Search (Cmd+K)"
      }" title="${lang === "ja" ? "検索" : "Search"}">
        ${icon("search")}
        <span class="search-shortcut" aria-hidden="true">⌘K</span>
      </button>
      <nav class="language-switch" aria-label="${lang === "ja" ? "言語" : "Language"}">
        ${languages
          .map(
            locale =>
              `<a href="${relative(route(page.route, locale), current)}" lang="${locale}" hreflang="${locale}" data-language-link${
                locale === lang ? ' aria-current="true"' : ""
              }>${locale === "en" ? "EN" : "日本語"}</a>`
          )
          .join("")}
      </nav>
      <details class="mobile-menu" data-mobile-menu>
        <summary aria-label="${lang === "ja" ? "メニュー" : "Menu"}" title="${lang === "ja" ? "メニュー" : "Menu"}">
          <span class="menu-icon">${icon("menu")}</span>
          <span class="close-icon">${icon("x")}</span>
        </summary>
        <nav aria-label="${lang === "ja" ? "モバイルナビゲーション" : "Mobile primary"}">${nav}${archiveLink}</nav>
      </details>
    </div>
  </header>`;
}

function footer(lang, current) {
  return `<footer class="site-footer">
    <div class="shell footer-main">
      <div class="footer-brand-col">
        <img class="footer-wordmark" src="${relative("/assets/arasaka-wordmark-clean-white.png", current)}" width="1192" height="182" alt="Arasaka">
        <p class="footer-mandate">${esc(t(pair("Order Endures. Security. Capital. Continuity.", "秩序は、永続する。警備・資本・継承。"), lang))}</p>
        <p class="footer-coords">TOKYO HQ // EST. 1915 // RESTORATION YEAR 1</p>
      </div>
      <nav aria-label="${lang === "ja" ? "事業一覧" : "Footer divisions"}">
        <strong>${esc(t(label("businesses"), lang))}</strong>
        ${businesses.map(b => link(b.id, lang, current, b.name, "footer-link")).join("")}
        ${link("newsroom", lang, current, label("newsroom"), "footer-link")}
      </nav>
      <nav aria-label="${lang === "ja" ? "製品一覧" : "Footer platforms"}">
        <strong>${esc(t(label("products"), lang))}</strong>
        ${products.slice(0, 4).map(p => link(p.id, lang, current, p.name, "footer-link")).join("")}
        ${link("products", lang, current, pair("Full Catalog (8)", "全製品一覧 (8)"), "footer-link")}
      </nav>
      <nav aria-label="${lang === "ja" ? "拠点・文書" : "Footer network"}">
        <strong>${esc(t(label("operations"), lang))}</strong>
        ${link("tokyo-operations", lang, current, label("tokyo-operations"), "footer-link")}
        ${link("night-city-operations", lang, current, label("night-city-operations"), "footer-link")}
        ${link("orbital-operations", lang, current, label("orbital-operations"), "footer-link")}
        ${link("organization", lang, current, label("organization"), "footer-link")}
        ${link("archive", lang, current, label("archive"), "footer-link")}
      </nav>
    </div>
    <div class="shell footer-bottom">
      <div class="footer-attribution-links">
        <a class="footer-project-link" href="https://x.com/geoffwoo" target="_blank" rel="noopener noreferrer">${
          lang === "ja" ? "Geoff Woo プロジェクト" : "A Geoff Woo project"
        }</a>
        <a class="footer-about-link" href="${url("about", lang, current)}">${esc(t(label("about"), lang))}</a>
      </div>
      <p class="footer-legal">${esc(
        t(
          pair(
            "Independent, speculative post-2077 design fiction. Unaffiliated with CD PROJEKT RED or R. Talsorian Games. Referenced names and identity artwork belong to their respective rights holders.",
            "2077年以降を独自に構想した、独立のデザインフィクションです。CD PROJEKT REDおよびR. Talsorian Gamesとは関係ありません。参照名称とロゴは各権利者に帰属します。"
          ),
          lang
        )
      )}</p>
    </div>
  </footer>`;
}

function breadcrumbs(page, lang, current) {
  if (page.id === "home") return "";
  return `<nav class="shell breadcrumbs" aria-label="${lang === "ja" ? "パンくずリスト" : "Breadcrumb"}">
    <a href="${url("home", lang, current)}">${esc(t(label("home"), lang))}</a>
    <span aria-hidden="true">/</span>
    ${page.parent ? `<a href="${url(page.parent, lang, current)}">${esc(t(label(page.parent), lang))}</a><span aria-hidden="true">/</span>` : ""}
    <span aria-current="page">${esc(t(label(page.id), lang))}</span>
  </nav>`;
}

function hero(lang, current, { name, eyebrow, summary, imageId, code = "", primaryAction = null, secondaryAction = null, kanji = "" }) {
  const primary = primaryAction
    ? `<a class="button button-primary" href="${primaryAction.href}">${esc(t(primaryAction.label, lang))}${
        primaryAction.anchor ? arrowDown : arrowUpRight
      }</a>`
    : "";
  const secondary = secondaryAction
    ? `<a class="button button-outline" href="${secondaryAction.href}">${esc(t(secondaryAction.label, lang))}${arrowUpRight}</a>`
    : "";
  return `<section class="hero">
    ${image(imageId, lang, current, "hero-media", true, false)}
    <div class="hero-shade"></div>
    ${kanji ? `<span class="vertical-stamp" aria-hidden="true">${esc(kanji)}</span>` : ""}
    <div class="shell hero-content">
      <p class="eyebrow">${esc(t(eyebrow, lang))}${
    code ? ` <span class="scramble-label"><span data-scramble aria-hidden="true">${esc(code)}</span><span class="sr-only">${esc(code)}</span></span>` : ""
  }</p>
      ${text("h1", name, lang)}
      ${text("p", summary, lang, "hero-summary")}
      <div class="hero-actions">${primary}${secondary}</div>
    </div>
  </section>`;
}

function heading(lang, eyebrow, title, summary = null) {
  return `<div class="section-heading">
    <div>${text("p", eyebrow, lang, "eyebrow")}${text("h2", title, lang)}</div>
    ${summary ? text("p", summary, lang, "section-intro") : ""}
  </div>`;
}

function productCard(p, lang, current, cls = "") {
  return `<article class="product-card product-${p.id}${cls ? ` ${cls}` : ""}">
    <a href="${url(p.id, lang, current)}" class="product-image" aria-label="${esc(t(p.name, lang))}">
      ${image(p.image, lang, current)}
      <span class="image-code" data-scramble aria-hidden="true">${p.code}</span>
      ${p.kanji ? `<span class="image-kanji" aria-hidden="true">${esc(p.kanji)}</span>` : ""}
    </a>
    <div class="product-info">
      <p class="eyebrow">${esc(t(p.category, lang))}</p>
      <h3>${link(p.id, lang, current, p.name, "product-title")}</h3>
      ${text("p", p.summary, lang)}
      <div class="product-meta">
        <span>${p.code}</span>
        <span>${esc(t(businesses.find(b => b.id === p.business).shortName, lang))}</span>
      </div>
    </div>
  </article>`;
}

function capabilities(items, lang, prefix = "") {
  return `<div class="capability-list">${items
    .map(([title, copy, customAnchor], i) => {
      const anchor = customAnchor || (prefix ? `${prefix}-${i + 1}` : "");
      return `<article${anchor ? ` id="${anchor}"` : ""}>
        <span class="index">0${i + 1}</span>
        ${text("h3", title, lang)}
        ${text("p", copy, lang)}
      </article>`;
    })
    .join("")}</div>`;
}

const intro = (lang, title, copy) =>
  `<div class="editorial-intro">${text("h2", title, lang)}${text("p", copy, lang, "lead")}</div>`;

function divisionRail(lang, current) {
  const items = [
    ["security", pair("Security", "警備・防衛")],
    ["banking", pair("Banking", "銀行・資本")],
    ["technology", pair("Bio-Neural", "先端技術")],
    ["orbital-operations", pair("Orbital", "軌道・艦隊")],
    ["archive", pair("Records", "文書管理")],
  ];
  return `<nav class="division-rail" aria-label="${lang === "ja" ? "事業部門一覧" : "Business divisions"}">
    <p class="rail-heading">${esc(t(pair("ARASAKA / DIVISIONS", "荒坂 / 統括部門"), lang))}</p>
    ${items
      .map(
        ([id, cap], i) =>
          `<a href="${url(id, lang, current)}"><span>0${i + 1}</span><strong>${esc(t(cap, lang))}</strong></a>`
      )
      .join("")}
    <span class="rail-kanji" aria-hidden="true">荒坂株式会社</span>
  </nav>`;
}

// Interactive Engram Pipeline Strip (used on Home & Engram Architecture)
function engramPipelineModule(lang, current, interactive = true) {
  const stages = [
    {
      code: "01 / CAPTURE",
      title: pair("Synaptic Capture", "無損失神経採取"),
      detail: pair(
        "High-density biometric encoding maps 14 trillion cortical and episodic pathways without loss of voice, judgment, or temperament.",
        "14兆規模の神経結合を無損失で符号化し、声の抑揚、判断力、記憶の細部をそのまま保全いたします。"
      ),
      href: url("research", lang, current),
      cta: pair("Research protocols", "研究基盤を見る"),
    },
    {
      code: "02 / VAULT",
      title: pair("Mikoshi Containment", "神輿・隔絶保管"),
      detail: pair(
        "Constructs reside inside air-gapped obsidian monoliths across subterranean Tokyo, Night City, and Orbital Node-01 behind black-ICE shields.",
        "格納構築体は東京地下、ナイトシティ深層区画、低軌道ノード01の物理隔絶モノリス内で厳重に守護されます。"
      ),
      href: url("mikoshi", lang, current),
      cta: pair("Inspect Mikoshi", "神輿を見る"),
    },
    {
      code: "03 / INTERFACE",
      title: pair("Relic 2.0 Interface", "Relic 2.0 神経接続"),
      detail: pair(
        "A titanium-shielded biochip cartridge establishes direct consultation dialogue under the Client Continuity Agreement.",
        "高剛性チタン製バイオチップが、継続保全契約に基づく管理下での直接対話を可能にいたします。"
      ),
      href: url("relic", lang, current),
      cta: pair("Inspect Relic 2.0", "Relic 2.0 を見る"),
    },
  ];
  return `<div class="engram-flow"${interactive ? " data-engram-flow" : ""}>
    <div class="engram-svg-wrap">${engramPipelineSvg(lang)}</div>
    <div class="engram-stage-tabs" role="tablist" aria-label="${lang === "ja" ? "継承工程" : "Continuity stages"}">
      ${stages
        .map(
          (s, i) =>
            `<button type="button" role="tab" id="engram-tab-${i}" aria-controls="engram-panel-${i}" aria-selected="${
              i === 0
            }" tabindex="${i === 0 ? 0 : -1}"><span>${s.code}</span><strong>${esc(t(s.title, lang))}</strong></button>`
        )
        .join("")}
    </div>
    <div class="engram-stage-panels">
      ${stages
        .map(
          (s, i) =>
            `<div class="engram-panel" id="engram-panel-${i}" role="tabpanel" aria-labelledby="engram-tab-${i}"${
              i === 0 ? "" : " hidden"
            }>
              <p class="eyebrow">${s.code}</p>
              <h3>${esc(t(s.title, lang))}</h3>
              <p>${esc(t(s.detail, lang))}</p>
              <a class="text-link" href="${s.href}">${esc(t(s.cta, lang))}${arrowUpRight}</a>
            </div>`
        )
        .join("")}
    </div>
  </div>`;
}

// Interactive Night City Regional Bulletin (Home & Night City Ops)
function nightCityBulletin(lang, current) {
  return `<section class="section section-dark bulletin-section" id="bulletin" data-bulletin>
    <div class="shell">
      ${heading(
        lang,
        pair("NIGHT CITY // CASE NC-1102 DISPATCH", "ナイトシティ // 案件 NC-1102 通達"),
        pair("Regional transition complete.", "地域移行完了。"),
        pair(
          "Public operations report full cargo throughput. Select an inspection milestone to compare the public announcement against the underlying departmental log.",
          "公開通達は貨物流通の完全再開を報告しております。各日時の記録を選択し、公式発表と内部保管文書の差異をご確認いただけます。"
        )
      )}
      <div class="bulletin-controls" role="tablist" aria-label="${lang === "ja" ? "移行経過時点" : "Transition day selector"}">
        ${regionalBulletin
          .map(
            (b, i) =>
              `<button type="button" role="tab" id="bulletin-tab-${i}" aria-controls="bulletin-row-${i}" aria-selected="${
                i === regionalBulletin.length - 1
              }" tabindex="${i === regionalBulletin.length - 1 ? 0 : -1}" data-bulletin-day="${b.day}">
                <span class="bulletin-day">${esc(t(pair(`DAY +${b.day}`, `第${b.day}日`), lang))}</span>
                <strong>${esc(b.code)}</strong>
                <em>${esc(t(b.statusTag, lang))}</em>
              </button>`
          )
          .join("")}
      </div>
      <div class="bulletin-table-wrap">
        <table class="bulletin-table">
          <thead>
            <tr>
              <th>${lang === "ja" ? "時点" : "Day"}</th>
              <th>${lang === "ja" ? "文書番号" : "Reference"}</th>
              <th>${lang === "ja" ? "作成部門" : "Issuing Office"}</th>
              <th>${lang === "ja" ? "公表状態" : "Public Account"}</th>
              <th>${lang === "ja" ? "内部記録上の帰結" : "Retained Internal Consequence"}</th>
            </tr>
          </thead>
          <tbody>
            ${regionalBulletin
              .map(
                (b, i) =>
                  `<tr id="bulletin-row-${i}" class="bulletin-row${
                    i === regionalBulletin.length - 1 ? " is-selected" : ""
                  }" data-bulletin-row="${b.day}">
                    <td class="mono-cell">${esc(t(pair(`Day +${b.day}`, `第${b.day}日`), lang))}</td>
                    <td class="mono-cell"><a href="${url(b.recordId, lang, current)}">${esc(b.code)}</a></td>
                    <td>${esc(t(b.office, lang))}</td>
                    <td><strong>${esc(t(b.publicState, lang))}</strong></td>
                    <td>${esc(t(b.internalDetail, lang))} <a class="inline-record-link" href="${url(
                      b.recordId,
                      lang,
                      current
                    )}">${esc(t(pair("Read record", "記録を読む"), lang))}${arrowUpRight}</a></td>
                  </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>
    </div>
  </section>`;
}

function renderHome(lang, current) {
  const flagship = products.find(p => p.id === "relic");
  const mikoshi = products.find(p => p.id === "mikoshi");
  const shingen = products.find(p => p.id === "shingen");
  const yukimura = products.find(p => p.id === "yukimura");
  const lowerGrid = ["cyberdeck", "mantis-blades", "masamune", "kenshin"].map(id =>
    products.find(p => p.id === id)
  );

  return `
  <section class="imperial-hero">
    ${image("hero-monolith", lang, current, "imperial-photo", true, true)}
    <div class="imperial-scrim"></div>
    ${divisionRail(lang, current)}
    <span class="vertical-stamp home-stamp" aria-hidden="true">秩序は、永続する。</span>
    <div class="imperial-copy">
      <p class="eyebrow">${esc(t(pair("TOKYO HEADQUARTERS // EST. 1915 // RESTORATION YEAR 1", "東京本社 // 1915年創業 // 再興元年"), lang))}</p>
      <h1>${lang === "ja" ? "荒坂株式会社" : "Arasaka<br>Corporation"}</h1>
      <p class="imperial-mandate">${esc(t(pair("Order endures.", "秩序は、永続する。"), lang))}</p>
      <p class="imperial-summary">${esc(
        t(
          pair(
            "For a century and a half Arasaka has protected what nations could not: their assets, their cities, their continuity. Under Chairman Saburo Arasaka, that guardianship no longer ends with a single lifetime.",
            "荒坂は一世紀半にわたり、国家の手に余るものを護り続けてまいりました。資産を、都市を、そして存続そのものを。会長 荒坂三郎の下、その守護はもはや一代の命をもって終わることはございません。"
          ),
          lang
        )
      )}</p>
      <div class="hero-actions">
        ${link("engram-technology", lang, current, pair("Secure Your Soul", "魂の継承"), "button button-primary")}
        ${link("company", lang, current, pair("Message from the Chairman", "会長挨拶を読む"), "button button-outline", "chairman-address")}
      </div>
    </div>
    <a class="hero-dossier-tag" href="${url("relic", lang, current)}">
      <span class="pulse-dot" aria-hidden="true"></span>
      <span>SYS-RELIC-2.0</span>
      <span>${esc(t(pair("Secure Your Soul Platform", "魂の継承プラットフォーム"), lang))}</span>
      ${arrowUpRight}
    </a>
  </section>

  <section class="flagship-stage">
    <div class="flagship-content">
      <p class="eyebrow">${esc(t(pair("FLAGSHIP // SECURE YOUR SOUL", "基幹事業 // 魂の継承"), lang))}</p>
      <h2>${esc(t(pair("Death is a failure of planning.", "別れを、過去のものに。"), lang))}</h2>
      <p class="flagship-lead">${esc(
        t(
          pair(
            "Your memory, your judgment, your voice — preserved without loss and held in Arasaka's most secure facility. Relic 2.0 makes the meeting possible. Arasaka makes it permanent.",
            "ご記憶も、ご判断も、お声も。お客様のすべてを損なうことなく保全し、当社最高度の保管施設にてお預かりいたします。Relic 2.0が出会いを叶え、荒坂がそれを永遠といたします。"
          ),
          lang
        )
      )}</p>
      <dl class="flagship-telemetry">
        <div><dt>${lang === "ja" ? "神経網記録" : "Synaptic Capture"}</dt><dd>14T Pathways · 99.9994%</dd></div>
        <div><dt>${lang === "ja" ? "保管基盤" : "Vault Architecture"}</dt><dd>${lang === "ja" ? "神輿（地上・低軌道）" : "Mikoshi (Earth & LEO)"}</dd></div>
        <div><dt>${lang === "ja" ? "契約準拠" : "Custody Charter"}</dt><dd>${lang === "ja" ? "継続保全契約" : "Client Continuity Agreement"}</dd></div>
      </dl>
      <div class="flagship-actions">
        ${link("relic", lang, current, pair("Inspect Relic 2.0", "Relic 2.0 詳細"), "button button-primary")}
        ${link("engram-technology", lang, current, pair("Explore Continuity Architecture", "継承基盤を見る"), "text-link light-link")}
      </div>
      <p class="diegetic-smallprint">${esc(flagship.note[lang])}</p>
    </div>
    <a class="flagship-visual" href="${url("relic", lang, current)}" aria-label="${esc(t(flagship.name, lang))}">
      ${image("relic-hero", lang, current, "flagship-photo", false, true)}
      <span class="image-code" data-scramble aria-hidden="true">SYS-RELIC-2.0</span>
    </a>
  </section>

  <section class="section" id="platforms">
    <div class="shell">
      ${heading(
        lang,
        pair("SOVEREIGN PLATFORMS & ARMAMENTS", "基幹技術基盤・制式防衛兵器"),
        pair("Infrastructure and precision hardware.", "帝国を支える、基盤と精密装備。"),
        pair(
          "From subterranean engram vaults and tactical cyberdecks to smart and electromagnetic defense systems.",
          "地下・軌道エングラム格納施設と戦術義体から、スマート・電磁兵器群まで一貫供給いたします。"
        )
      )}
      <div class="bento-matrix">
        <article class="bento-hero-card">
          <a href="${url("mikoshi", lang, current)}" class="bento-media" aria-label="${esc(t(mikoshi.name, lang))}">
            ${image(mikoshi.image, lang, current)}
            <span class="image-code" data-scramble aria-hidden="true">${mikoshi.code}</span>
            <span class="image-kanji" aria-hidden="true">${mikoshi.kanji}</span>
          </a>
          <div class="bento-body">
            <p class="eyebrow">${esc(t(mikoshi.category, lang))}</p>
            <h3>${link("mikoshi", lang, current, mikoshi.name, "product-title")}</h3>
            <p>${esc(t(mikoshi.summary, lang))}</p>
          </div>
        </article>
        <div class="bento-stack">
          ${[shingen, yukimura]
            .map(
              p => `<article class="bento-side-card">
                <a href="${url(p.id, lang, current)}" class="bento-side-media" aria-label="${esc(t(p.name, lang))}">
                  ${image(p.image, lang, current)}
                  <span class="image-code" data-scramble aria-hidden="true">${p.code}</span>
                </a>
                <div class="bento-side-body">
                  <p class="eyebrow">${esc(t(p.category, lang))}</p>
                  <h3>${link(p.id, lang, current, p.name, "product-title")}</h3>
                  <p>${esc(t(p.headline, lang))}</p>
                </div>
              </article>`
            )
            .join("")}
        </div>
      </div>
      <div class="product-grid">
        ${lowerGrid.map(p => productCard(p, lang, current)).join("")}
      </div>
      <div class="section-footer-cta">
        ${link("products", lang, current, pair("Explore Full Hardware Catalog & Compare Specs", "全8製品カタログ・仕様比較へ"), "text-link light-link")}
      </div>
    </div>
  </section>

  <section class="section section-elevated" id="divisions">
    <div class="shell">
      ${heading(
        lang,
        pair("CONGLOMERATE DIVISIONS", "複合企業体 中核部門"),
        pair("Security. Capital. Continuity.", "警備。資本。継承。"),
        pair(
          "Three global directorates synchronized across Tokyo Bay, Night City Waterfront, Frankfurt, and Low Earth Orbit.",
          "東京湾岸、ナイトシティ臨海区画、フランクフルト、低軌道を結ぶ三大事業部門。"
        )
      )}
      <div class="business-list">
        ${businesses
          .map(
            b => `<article class="business-row">
              <div class="business-image">${image(b.image, lang, current)}</div>
              <div class="business-copy">
                <p class="eyebrow">${b.code} // ${esc(t(b.metric, lang))}</p>
                <h3>${esc(t(b.name, lang))}</h3>
                ${text("p", b.description, lang)}
                ${link(b.id, lang, current, pair("Explore division", "部門詳細を見る"), "text-link light-link")}
              </div>
            </article>`
          )
          .join("")}
      </div>
      <div class="section-footer-cta">
        ${link("organization", lang, current, pair("Organization & Authority Directory", "組織図と決裁権限体系"), "text-link light-link")}
      </div>
    </div>
  </section>

  <section class="section" id="continuity-architecture">
    <div class="shell">
      ${heading(
        lang,
        pair("SECURE YOUR SOUL // ARCHITECTURE", "魂の継承 // 三層構成"),
        pair("Capture. Containment. Interface.", "採取。格納。接続。"),
        pair(
          "Inspect each independent layer governing construct integrity and scheduled human dialogue.",
          "人格構築体の保全と管理対話を支える三段階の独立技術体系をご確認いただけます。"
        )
      )}
      ${engramPipelineModule(lang, current, true)}
    </div>
  </section>

  <section class="regional-feature">
    ${image("kujira-carrier", lang, current, "regional-photo")}
    <div class="regional-scrim"></div>
    <div class="shell">
      <p class="eyebrow">${esc(t(pair("GLOBAL COMMAND // KUJIRA FLEET & NIGHT CITY ANNEX", "世界司令網 // 空母「鯨」およびナイトシティ"), lang))}</p>
      <h2>${esc(t(pair("Regional transition complete.", "地域移行完了。"), lang))}</h2>
      <p class="regional-copy">${esc(
        t(
          pair(
            "Night City distribution operates at full Restoration Year 1 capacity while stealth supercarrier Kujira maintains Pacific maritime deterrence alongside Orbital Node-01.",
            "ナイトシティ地域別館は再興元年の完全稼働体制へ移行いたしました。太平洋上では空母「鯨」と低軌道ノード01が不変の抑止力を維持しております。"
          ),
          lang
        )
      )}</p>
      <div class="hero-actions">
        ${link("operations", lang, current, pair("Global Operations Map", "世界拠点統合地図"), "button button-primary")}
        ${link("newsroom", lang, current, pair("Restoration Year 1 Dispatches", "再興元年 公式発表"), "button button-outline")}
      </div>
    </div>
  </section>

  <section class="field-story section-washi">
    <figure>
      ${image("continuity-room", lang, current, "field-photo")}
      <figcaption>${esc(t(pair("FIG. 0417 // NIGHT CITY SUITE", "図 0417 // ナイトシティ相談室"), lang))}</figcaption>
    </figure>
    <div class="field-copy">
      <p class="eyebrow">${esc(t(fieldStories.home.eyebrow, lang))}</p>
      ${text("h2", fieldStories.home.title, lang)}
      ${text("p", fieldStories.home.copy, lang)}
      <div class="record-reference">
        <span>CI / 0417 / 01</span>
        ${link("client-intake", lang, current, pair("Open Classified Docket NC-0417", "文書管理室記録 NC-0417 を開く"))}
        ${link("archive", lang, current, pair("All 3 Case Chronologies", "全3件の極秘記録一覧"))}
      </div>
    </div>
  </section>`;
}

function renderBusinesses(lang, current) {
  return `${hero(lang, current, {
    name: pair("Divisions", "事業部門"),
    eyebrow: pair("ARASAKA CORPORATION // CONGLOMERATE", "荒坂株式会社 // 複合事業体"),
    summary: pair(
      "Defense guardianship, sovereign Eurodollar custody, and bio-neural continuity organized under single Tokyo command.",
      "防衛・守護、主権級金融資本、生体神経継承の三大柱を、東京本社の単一指揮下に統合しております。"
    ),
    imageId: "hero-monolith",
    code: "03 DIVISIONS",
    kanji: "荒坂事業統括",
    primaryAction: { href: "#divisions-list", label: pair("Inspect Divisions", "各部門を見る"), anchor: true },
    secondaryAction: { href: url("organization", lang, current), label: label("organization") },
  })}
  <section class="section" id="divisions-list">
    <div class="shell">
      <div class="business-list">
        ${businesses
          .map(
            b => `<article class="business-row">
              <div class="business-image">${image(b.image, lang, current)}</div>
              <div class="business-copy">
                <p class="eyebrow">${b.code} // ${esc(t(b.metric, lang))}</p>
                <h3>${esc(t(b.name, lang))}</h3>
                ${text("p", b.description, lang)}
                ${link(b.id, lang, current, pair("Division Profile", "事業詳細を見る"), "text-link light-link")}
              </div>
            </article>`
          )
          .join("")}
      </div>
    </div>
  </section>`;
}

function renderBusinessDetail(b, lang, current) {
  const artifactsHtml = b.artifactLinks
    ? `<section class="section section-elevated">
        <div class="shell">
          ${heading(
            lang,
            pair("FINANCIAL & CUSTODY INSTRUMENTS", "金融・信託執行記録"),
            pair("Capital deeds and custody rulings.", "信託証書および保管裁定記録。")
          )}
          <div class="instrument-grid">
            ${b.artifactLinks
              .map(
                a => `<article class="instrument-card">
                  <p class="eyebrow">${esc(a.code)} // ${esc(t(a.role, lang))}</p>
                  <h3>${link(a.id, lang, current, label(a.id), "product-title")}</h3>
                  <p>${esc(t(records.find(r => r.id === a.id).summary, lang))}</p>
                </article>`
              )
              .join("")}
          </div>
        </div>
      </section>`
    : "";

  const relatedCards = `<section class="section">
    <div class="shell">
      ${heading(
        lang,
        pair("DIVISION HARDWARE & PLATFORMS", "関連システム・装備"),
        b.id === "banking"
          ? pair("Continuity protected beyond capital.", "資産とともに護られる継承基盤。")
          : pair("Platforms built for this division.", "当部門が運用する主要基盤。")
      )}
      <div class="product-grid${b.related.length === 2 ? " product-grid-two" : ""}">
        ${b.related.map(id => productCard(products.find(p => p.id === id), lang, current)).join("")}
      </div>
    </div>
  </section>`;

  return `${hero(lang, current, {
    name: b.name,
    eyebrow: pair(`ARASAKA // ${b.code}`, `荒坂 // ${b.code}`),
    summary: b.summary,
    imageId: b.image,
    code: b.code,
    kanji: b.name.ja,
    primaryAction: { href: "#division-detail", label: pair("Division Capabilities", "部門機能を見る"), anchor: true },
    secondaryAction: { href: url(b.id === "banking" ? "organization" : "products", lang, current), label: b.id === "banking" ? label("organization") : label("products") },
  })}
  <section class="section" id="division-detail">
    <div class="shell">
      <div class="metric-banner"><span>${esc(t(b.metric, lang))}</span></div>
      ${intro(lang, b.statement, b.description)}
      ${capabilities(b.capabilities, lang)}
    </div>
  </section>
  <section class="section section-elevated">
    <div class="shell">
      ${intro(lang, pair("Unified group discipline.", "グループ全体の統一規律。"), b.context)}
      ${link(b.id === "banking" ? "company" : "research", lang, current, label(b.id === "banking" ? "company" : "research"), "text-link light-link")}
    </div>
  </section>
  ${artifactsHtml}
  ${relatedCards}`;
}

function renderProducts(lang, current) {
  return `${hero(lang, current, {
    name: pair("Platforms & Armaments", "先端基盤・制式兵器"),
    eyebrow: pair("ARASAKA HARDWARE REGISTRY", "荒坂 製品登録台帳"),
    summary: pair(
      "From neural biochips and sovereign engram vaults to tactical cyberdecks, Mantis Blades, and smart/electromagnetic weaponry.",
      "神経バイオチップおよび神輿格納基盤から、戦術サイバーデッキ、マンティス・ブレード、スマート・電磁火器までを一括案内いたします。"
    ),
    imageId: "masamune-dark",
    code: "08 PLATFORMS",
    kanji: "荒坂精密製品群",
    primaryAction: { href: "#catalog", label: pair("Browse Hardware Matrix", "製品カタログを見る"), anchor: true },
    secondaryAction: { href: url("engram-technology", lang, current), label: pair("Secure Your Soul", "魂の継承") },
  })}
  <section class="section" id="catalog" data-catalog>
    <div class="shell">
      <div class="catalog-toolbar">
        <div class="catalog-filters" role="group" aria-label="${lang === "ja" ? "部門別絞り込み" : "Filter platforms"}">
          <button type="button" class="filter-chip is-active" data-filter="all">${lang === "ja" ? "すべて (8)" : "All Systems (8)"}</button>
          <button type="button" class="filter-chip" data-filter="continuity">${lang === "ja" ? "生体神経・義体 (4)" : "Bio-Neural & Cyberware (4)"}</button>
          <button type="button" class="filter-chip" data-filter="armaments">${lang === "ja" ? "スマート・電磁兵器 (4)" : "Smart & Tech Arms (4)"}</button>
        </div>
        <p class="catalog-compare-hint">${esc(
          t(
            pair(
              "Select up to two platforms to compare shared specifications.",
              "任意の2製品を選択して主要仕様を並列比較できます。"
            ),
            lang
          )
        )}</p>
      </div>

      <div class="product-grid catalog-grid">
        ${products
          .map(
            p => `<article class="product-card product-${p.id}" data-domain="${p.domain}" data-compare-id="${p.id}">
              <a href="${url(p.id, lang, current)}" class="product-image" aria-label="${esc(t(p.name, lang))}">
                ${image(p.image, lang, current)}
                <span class="image-code" data-scramble aria-hidden="true">${p.code}</span>
                ${p.kanji ? `<span class="image-kanji" aria-hidden="true">${esc(p.kanji)}</span>` : ""}
              </a>
              <div class="product-info">
                <p class="eyebrow">${esc(t(p.category, lang))}</p>
                <h3>${link(p.id, lang, current, p.name, "product-title")}</h3>
                ${text("p", p.summary, lang)}
                <div class="product-meta">
                  <span>${p.code}</span>
                  <button type="button" class="compare-toggle" data-compare-btn="${p.id}" aria-pressed="false">${
                    lang === "ja" ? "+ 比較追加" : "+ Compare"
                  }</button>
                </div>
              </div>
            </article>`
          )
          .join("")}
      </div>

      <div class="compare-tray" data-compare-tray hidden>
        <div class="compare-header">
          <p class="eyebrow">${lang === "ja" ? "仕様並列比較マトリクス" : "SIDE-BY-SIDE SPECIFICATION MATRIX"}</p>
          <button type="button" class="button button-outline" data-compare-clear>${lang === "ja" ? "比較を解除" : "Clear selection"}</button>
        </div>
        <div class="compare-table-wrap" data-compare-body></div>
      </div>

      <div class="heritage-register">
        ${heading(
          lang,
          pair("HERITAGE & HEAVY ASSISTED REGISTER", "歴史的配備機種・重装甲体系"),
          pair("Foundational defense engineering.", "防衛製造の系譜。")
        )}
        <div class="heritage-grid">
          ${heritageSystems
            .map(
              h => `<article class="heritage-card">
                <p class="eyebrow">${esc(h.code)} // ${esc(t(h.era, lang))}</p>
                <h3>${esc(t(h.name, lang))}</h3>
                <p>${esc(t(h.summary, lang))}</p>
              </article>`
            )
            .join("")}
        </div>
      </div>
    </div>
  </section>`;
}

// Note: keep image paths properly relative inside inspection by passing current directly!
function renderInspectionClean(p, lang, current) {
  const views = inspections[p.id];
  if (!views) return "";
  return `<section class="section section-elevated product-inspection" id="inspection" data-inspection>
    <div class="shell">
      <div class="inspection-head">
        ${heading(lang, pair("HARDWARE INSPECTION BAY", "精密外観・構造検査室"), p.name)}
        <button type="button" class="schematic-toggle" data-schematic-toggle aria-pressed="false" hidden>
          ${icon("layers")}
          <span>${lang === "ja" ? "構造呼出レイヤー" : "Schematic Callouts"}</span>
        </button>
      </div>
      <div class="inspection-tabs" role="tablist" aria-label="${lang === "ja" ? "検査ビュー" : "Inspection views"}" hidden>
        ${views
          .map(
            (v, i) =>
              `<button type="button" role="tab" id="view-tab-${i}" aria-controls="view-${i}" aria-selected="${
                i === 0
              }" tabindex="${i === 0 ? 0 : -1}">0${i + 1} // ${esc(t(v.name, lang))}</button>`
          )
          .join("")}
      </div>
      <div class="inspection-views">
        ${views
          .map(
            (v, i) => `<figure id="view-${i}" class="inspection-view">
              <div class="inspection-stage">
                <div class="inspection-image">${image(v.asset, lang, current)}</div>
                <div class="schematic-layer">
                  ${v.pins
                    .map(
                      (pin, pi) => `<button type="button" class="callout-pin${
                        pi === 0 ? " is-active" : ""
                      }" data-pin="${i}-${pi}" style="left:${pin.x}%;top:${pin.y}%;" aria-label="${esc(
                        t(pin.label, lang)
                      )}">+0${pi + 1}</button>`
                    )
                    .join("")}
                </div>
              </div>
              <figcaption>
                <div class="inspection-meta">
                  <strong>${esc(t(v.name, lang))}</strong>
                  <p>${esc(t(v.copy, lang))}</p>
                </div>
                <ul class="pin-readout-list">
                  ${v.pins
                    .map(
                      (pin, pi) => `<li class="pin-readout${pi === 0 ? " is-active" : ""}" data-pin-target="${i}-${pi}">
                        <span class="pin-code">+0${pi + 1} // ${esc(t(pin.label, lang))}</span>
                        <p>${esc(t(pin.readout, lang))}</p>
                      </li>`
                    )
                    .join("")}
                </ul>
              </figcaption>
            </figure>`
          )
          .join("")}
      </div>
    </div>
  </section>`;
}

function renderProductDetail(p, lang, current) {
  return `${hero(lang, current, {
    name: p.name,
    eyebrow: p.category,
    summary: p.headline,
    imageId: p.image,
    code: p.code,
    kanji: p.kanji || "",
    primaryAction: { href: "#inspection", label: pair("Hardware Inspection", "精密検査・仕様"), anchor: true },
    secondaryAction: { href: url(p.business, lang, current), label: businesses.find(b => b.id === p.business).name },
  })}
  ${renderInspectionClean(p, lang, current)}
  <section class="section" id="profile">
    <div class="shell">
      ${intro(lang, p.summary, p.overview)}
      <div class="product-detail-grid">
        <div>${capabilities(p.features, lang)}</div>
        <aside class="specification">
          <p class="eyebrow">${esc(t(pair("TECHNICAL SPECIFICATION PLATE", "製品技術仕様台帳"), lang))}</p>
          <h2>${esc(p.code)}</h2>
          <dl>
            ${p.specs.map(([key, value]) => `<div>${text("dt", key, lang)}${text("dd", value, lang)}</div>`).join("")}
          </dl>
        </aside>
      </div>
      ${text("p", p.note, lang, "technical-note")}
    </div>
  </section>
  <section class="section section-elevated">
    <div class="shell">
      ${intro(lang, p.contextTitle, p.context)}
      ${link(p.business, lang, current, label(p.business), "text-link light-link")}
    </div>
  </section>
  <section class="section">
    <div class="shell">
      ${heading(lang, pair("RELATED SYSTEMS", "関連システム・製品"), pair("Connected hardware across the empire.", "帝国を成す関連装備群。"))}
      <div class="product-grid">
        ${p.related.map(id => productCard(products.find(x => x.id === id), lang, current)).join("")}
      </div>
    </div>
  </section>`;
}

function renderResearch(lang, current) {
  const fields = [
    [
      pair("Lossless Neural Representation", "無損失神経表現研究"),
      pair(
        "Bio-neural synaptic sampling maps episodic memory and executive judgment into stable encrypted engrams across 14 trillion nodes.",
        "14兆規模の神経網から記憶と意思決定様式を抽出し、安定した暗号化エングラムへと符号化する基礎研究です。"
      ),
    ],
    [
      pair("Sovereign Containment Infrastructure", "隔絶格納インフラ設計"),
      pair(
        "Air-gapped obsidian optical monoliths inside Mikoshi insulate preserved constructs against environmental decay and external network attack.",
        "神輿の物理隔絶光導柱により、保存構築体をあらゆる経年劣化および外部電脳攻撃から完全に防護いたします。"
      ),
    ],
    [
      pair("Cortical-Hardware Integration", "大脳皮質・ハードウェア統合"),
      pair(
        "Gold 1,024-pin Relic bridges, Mk.5 Shadow cyberdecks, and smart-link optics unify human neurology with Arasaka hardware.",
        "Relic金接点バス、Mk.5サイバーデッキ、スマート照準光学系が人の神経系と荒坂の精密機器を直接統合いたします。"
      ),
    ],
  ];
  return `${hero(lang, current, {
    name: pair("Bio-Neural Research", "生体神経研究"),
    eyebrow: pair("ARASAKA // CHIBA & ORBITAL LABS", "荒坂 // 千葉・低軌道研究所"),
    summary: pair("Engineering the frontier where human memory becomes sovereign architecture.", "人の記憶を恒久基盤へと昇華させる、最先端技術開発。"),
    imageId: "mikoshi-threshold",
    code: "R&D // BIO-NEURAL",
    kanji: "生体神経研究",
    primaryAction: { href: url("engram-technology", lang, current), label: pair("Secure Your Soul Architecture", "魂の継承設計図を見る") },
    secondaryAction: { href: url("orbital-operations", lang, current), label: pair("Orbital Research Campus", "軌道研究施設を見る") },
  })}
  <section class="section" id="research-fields">
    <div class="shell">
      ${intro(
        lang,
        pair("From fundamental science to industrial mastery.", "基礎神経科学から、産業的具現へ。"),
        pair(
          "Arasaka laboratories link Tokyo bio-neural theorists, Chiba cleanroom wafer foundries, and zero-gravity clinics aboard Orbital Node-01.",
          "東京の理論神経学者、千葉のクリーンルーム、そして低軌道ノード01の無重力研究棟が単一の研究鎖を形成いたします。"
        )
      )}
      ${capabilities(fields, lang)}
    </div>
  </section>
  <section class="section section-elevated">
    <div class="shell">
      ${heading(lang, pair("ARCHITECTURE OVERVIEW", "技術体系"), pair("Three layers. One continuity program.", "三つの階層。一つの継承計画。"))}
      ${engramPipelineModule(lang, current, true)}
    </div>
  </section>`;
}

function renderEngram(lang, current) {
  return `${hero(lang, current, {
    name: pair("Secure Your Soul", "魂の継承"),
    eyebrow: pair("ARASAKA // ENGRAM ARCHITECTURE", "荒坂 // 魂の継承基盤"),
    summary: pair(
      "Death is a failure of planning. Explore the three-stage architecture preserving memory, judgment, and identity across generations.",
      "別れを、過去のものに。ご記憶とご判断を世代を超えて護り抜く三段階の継承基盤をご案内いたします。"
    ),
    imageId: "mikoshi-vault",
    code: "SECURE YOUR SOUL",
    kanji: "魂の継承",
    primaryAction: { href: "#engram-flow", label: pair("Inspect Continuity Pipeline", "三段階構造図を見る"), anchor: true },
    secondaryAction: { href: url("relic", lang, current), label: pair("Inspect Relic 2.0", "Relic 2.0 を見る") },
  })}
  <section class="section" id="engram-flow">
    <div class="shell">
      ${heading(
        lang,
        pair("SYSTEM ARCHITECTURE // 01–03", "三段階技術体系"),
        pair("Capture. Containment. Interface.", "採取。格納。接続。"),
        pair(
          "Select each stage below to examine how Secure Your Soul maps, vaults, and presents a preserved personality construct.",
          "各工程を選択し、人格構築体の記録、保管、対話接続の仕組みをご確認いただけます。"
        )
      )}
      ${engramPipelineModule(lang, current, true)}
    </div>
  </section>
  <section class="section section-elevated" id="continuity-tiers">
    <div class="shell">
      ${heading(
        lang,
        pair("ENROLLMENT & CUSTODY TIERS", "契約区分・保管権限"),
        pair("Continuity by charter.", "契約に基づく継承権限。")
      )}
      <div class="tier-matrix">
        <article class="tier-card">
          <p class="eyebrow">TIER 01 // COMMERCIAL CHARTER</p>
          <h3>${esc(t(pair("Secure Your Soul — Client Continuity", "魂の継承 — 商用継続保全プログラム"), lang))}</h3>
          <ul>
            <li>${esc(t(pair("Synaptic encoding and encrypted Mikoshi retention", "無損失神経記録および神輿施設での暗号保管"), lang))}</li>
            <li>${esc(t(pair("Scheduled Relic 2.0 interaction inside regional consultation suites", "指定相談室における定例Relic 2.0対話セッション"), lang))}</li>
            <li>${esc(t(pair("Nominated correspondent booking under the Client Continuity Agreement", "継続保全契約に基づく指定連絡者による予約管理"), lang))}</li>
            <li>${esc(t(pair("Physical vault custody retained exclusively by Arasaka Corporation", "物理保管庫および媒体の排他的管理権は荒坂に帰属"), lang))}</li>
          </ul>
          ${link("relic", lang, current, pair("Relic 2.0 Biochip Profile", "Relic 2.0 詳細"), "text-link light-link")}
        </article>
        <article class="tier-card tier-classified">
          <p class="eyebrow">TIER 00 // GROUP SECRETARIAT MANDATE</p>
          <h3>${esc(t(pair("Executive Continuity & Biological Restoration", "本社統帥継承・宿主復帰措置"), lang))}</h3>
          <ul>
            <li>${esc(t(pair("Reserved strictly for House of Arasaka executive governance", "荒坂家本家および最高統帥機構にのみ限定適用"), lang))}</li>
            <li>${esc(t(pair("Full autonomous neural transfer via Orbital Node-01 surgical bays", "低軌道ノード01医療区画における完全自律移行措置"), lang))}</li>
            <li>${esc(t(pair("Public eligibility: [NOT OFFERED // SECRETARIAT SEAL]", "一般公開区分：[非公開・グループ秘書室専権]"), lang))}</li>
            <li>${esc(t(pair("Governance record: SD / 0417 / 04", "統治関連文書：SD / 0417 / 04"), lang))}</li>
          </ul>
          ${link("succession-directive", lang, current, pair("Inspect Secretariat Directive", "経営継承指令書を見る"), "text-link light-link")}
        </article>
      </div>
    </div>
  </section>`;
}

function renderCompany(lang, current) {
  const eras = [
    [
      pair("1915 — Tokyo Founding", "1915年 — 東京創業"),
      pair(
        "Sasai Arasaka establishes the founding industrial concern in Tokyo, forging precision manufacturing discipline that turns crisis into multi-generational expansion.",
        "荒坂佐斎が東京に産業の礎を築き、規律と精密製造を以て多世代にわたる拡大の原点を開きました。"
      ),
    ],
    [
      pair("Mid-20th Century — Global Banking & Security", "20世紀後半 — 銀行・国際警備網確立"),
      pair(
        "Under Saburo Arasaka, Arasaka transforms into the preeminent global triad of corporate security, sovereign finance, and armored manufacturing.",
        "荒坂三郎の指導の下、警備・金融・防衛製造を統合する世界最大の複合企業体へと飛躍いたしました。"
      ),
    ],
    [
      pair("2020s–2077 — Pacific & Orbital Expansion", "2020年代〜2077年 — 太平洋・軌道展開"),
      pair(
        "Arasaka anchors Night City Waterfront, launches the stealth supercarrier Kujira, commissions Orbital Node-01, and pioneers Secure Your Soul.",
        "ナイトシティ臨海部へ展開し、空母「鯨」の就役、低軌道ノード01の構築、さらに「魂の継承」計画を始動いたしました。"
      ),
    ],
    [
      pair("Restoration Year 1 — Renewed Sovereign Era", "再興元年 — 揺るぎなき復帰"),
      pair(
        "Chairman Saburo Arasaka resumes direct command from Tokyo Tower, unifying internal governance and placing human continuity at the heart of global order.",
        "荒坂三郎会長が東京本社にて直接統帥に復帰。社内統治を再編し、人格継承を世界秩序の中核に据えました。"
      ),
    ],
  ];
  return `${hero(lang, current, {
    name: pair("House of Arasaka", "荒坂株式会社"),
    eyebrow: pair("TOKYO HEADQUARTERS // EST. 1915", "東京本社 // 創業1915年"),
    summary: pair(
      "A century-spanning Japanese conglomerate uniting sovereign defense, private banking, and the continuity of human legacy.",
      "一世紀を超えて続く日本の巨大複合企業体。防衛、金融資本、そして人の継承を一つに統べます。"
    ),
    imageId: "chairman-sanctum",
    code: "EST. 1915",
    kanji: "荒坂三郎会長",
    primaryAction: { href: "#chairman-address", label: pair("Message from the Chairman", "会長挨拶を読む"), anchor: true },
    secondaryAction: { href: url("newsroom", lang, current), label: label("newsroom") },
  })}
  <section class="section section-elevated chairman-section" id="chairman-address">
    <div class="shell chairman-grid">
      <div class="chairman-quote-col">
        <p class="eyebrow">${esc(t(pair("OFFICE OF THE CHAIRMAN // RESTORATION YEAR 1", "会長室 // 再興元年声明"), lang))}</p>
        <blockquote class="chairman-quote" lang="${lang}">
          ${
            lang === "ja"
              ? "「私は、職務に復帰いたしました。一代では成し得ぬ事業がある、とかつて諭されたことがあります。私はそれを容れませんでした。荒坂もまた、容れることはありません。中断は終わりました。忠節を尽くした者に、弁明の要はありません。」"
              : "“I have returned to my duties. I was once advised that some work cannot be finished in one lifetime. I did not accept it. Arasaka does not accept it. The interruption is over. Those who were loyal have nothing to explain.”"
          }
        </blockquote>
        <p class="chairman-signature">${esc(t(pair("— Saburo Arasaka, Chairman", "— 荒坂株式会社 会長　荒坂 三郎"), lang))}</p>
        <div class="hero-actions">
          ${link("newsroom", lang, current, pair("Restoration Year 1 Dispatches", "再興元年 公式発表一覧"), "text-link light-link")}
          ${link("organization", lang, current, pair("Authority Directory", "組織・決裁権限体系"), "text-link light-link")}
        </div>
      </div>
      <div class="chairman-visual">
        ${image("chairman-sanctum", lang, current)}
      </div>
    </div>
  </section>
  <section class="section">
    <div class="shell">
      ${heading(lang, pair("CORPORATE HERITAGE // 1915 – RESTORATION YEAR 1", "沿革 // 1915年〜再興元年"), pair("An empire engineered across lifetimes.", "世代を超えて築かれた帝国。"))}
      ${capabilities(eras, lang)}
    </div>
  </section>`;
}

function renderOrganization(profile, lang, current) {
  return `${hero(lang, current, {
    name: profile.name,
    eyebrow: pair(profile.code, profile.code),
    summary: profile.summary,
    imageId: profile.image,
    code: "06 OFFICES",
    kanji: "組織統治体系",
    primaryAction: { href: "#authority", label: pair("Query Authority Matrix", "決裁権限を検索"), anchor: true },
    secondaryAction: { href: url("archive", lang, current), label: label("archive") },
  })}
  <section class="section section-elevated" id="authority" data-authority>
    <div class="shell">
      ${heading(
        lang,
        pair("TOKYO AUTHORITY DIRECTORY // INTERACTIVE", "東京本社 決裁・権限照会"),
        pair("Who issues. Who reviews. Who enforces.", "誰が発令し、誰が審査し、誰が執行するか。"),
        pair(
          "Select an operational action to trace the exact Arasaka directorates and archived dockets governing that instruction.",
          "実務案件を選択し、命令の発令部門・法務審査・現場執行および関連記録の連鎖をご確認いただけます。"
        )
      )}
      <div class="authority-tabs" role="tablist" aria-label="${lang === "ja" ? "権限シナリオ" : "Authority scenarios"}">
        ${authorityScenarios
          .map(
            (sc, i) =>
              `<button type="button" role="tab" id="auth-tab-${i}" aria-controls="auth-panel-${i}" aria-selected="${
                i === 0
              }" tabindex="${i === 0 ? 0 : -1}">0${i + 1} // ${esc(t(sc.label, lang))}</button>`
          )
          .join("")}
      </div>
      <div class="authority-panels">
        ${authorityScenarios
          .map((sc, i) => {
            const issuer = institutionalEntities.find(e => e.id === sc.issuer);
            const reviewer = institutionalEntities.find(e => e.id === sc.reviewer);
            const enforcer = institutionalEntities.find(e => e.id === sc.enforcer);
            const rec1 = records.find(r => r.id === sc.recordId);
            const rec2 = records.find(r => r.id === sc.secondaryRecordId);
            return `<div class="authority-panel" id="auth-panel-${i}" role="tabpanel" aria-labelledby="auth-tab-${i}"${
              i === 0 ? "" : " hidden"
            }>
              <h3 class="authority-question">${esc(t(sc.question, lang))}</h3>
              <div class="authority-chain">
                <a class="chain-node" href="#${issuer.anchor}"><span>01 // ${lang === "ja" ? "発令・受理" : "ISSUES"}</span><strong>${esc(t(issuer.name, lang))}</strong></a>
                <a class="chain-node" href="#${reviewer.anchor}"><span>02 // ${lang === "ja" ? "範囲審査" : "REVIEWS"}</span><strong>${esc(t(reviewer.name, lang))}</strong></a>
                <a class="chain-node" href="#${enforcer.anchor}"><span>03 // ${lang === "ja" ? "境界執行" : "ENFORCES"}</span><strong>${esc(t(enforcer.name, lang))}</strong></a>
              </div>
              <p class="authority-summary">${esc(t(sc.summary, lang))}</p>
              <div class="authority-records">
                ${link(rec1.id, lang, current, pair(`${rec1.code} — ${rec1.name.en}`, `${rec1.code} — ${rec1.name.ja}`), "text-link light-link")}
                ${link(rec2.id, lang, current, pair(`${rec2.code} — ${rec2.name.en}`, `${rec2.code} — ${rec2.name.ja}`), "text-link light-link")}
              </div>
            </div>`;
          })
          .join("")}
      </div>
    </div>
  </section>
  <section class="section" id="directorates">
    <div class="shell">
      ${intro(lang, pair("Six Sovereign Directorates.", "六つの専門統括部門。"), profile.intro)}
      ${capabilities(profile.sections, lang)}
    </div>
  </section>`;
}

function renderNewsroom(lang, current) {
  const dispatches = [
    {
      date: pair("RESTORATION YEAR 1 · DAY 001", "再興元年 第1日"),
      tag: pair("EXECUTIVE PROCLAMATION", "本社最重要声明"),
      title: pair("Chairman Saburo Arasaka Resumes Direct Command in Tokyo", "荒坂三郎会長 東京本社統帥への公式復帰を宣明"),
      copy: pair(
        "Following completion of Restoration protocols, Chairman Saburo Arasaka has resumed full executive authority over Arasaka Corporation worldwide. All divisions across Tokyo, Osaka, Night City, Frankfurt, and Low Earth Orbit operate under unified Secretariat directives.",
        "所定の復帰手続完了を受け、荒坂三郎会長は東京本社において荒坂グループ全体の統帥権を再び掌握いたしました。東京、大阪、ナイトシティ、フランクフルト、低軌道の全拠点はグループ秘書室の統一指揮下に復帰しております。"
      ),
      target: "company",
      targetHash: "chairman-address",
    },
    {
      date: pair("RESTORATION YEAR 1 · DAY 014", "再興元年 第14日"),
      tag: pair("MARITIME & ORBITAL", "外洋・軌道戦力"),
      title: pair("Supercarrier Kujira Anchors Pacific Corridor Alongside Orbital Node-01 Commissioning", "超大型空母「鯨」太平洋哨戒配備ならびに低軌道ノード01本格稼働"),
      copy: pair(
        "The nuclear stealth supercarrier Kujira now anchors trans-Pacific defense deterrence between Tokyo Bay and Coronado Bay, synchronized with Orbital Node-01 zero-gravity surgical and Mikoshi mirror facilities.",
        "ステルス原子力空母「鯨」が東京湾とコロナド湾沖を結ぶ太平洋防衛回廊に就役し、低軌道ノード01の無重力医療区画および神輿軌道ミラー施設との統合運用を開始いたしました。"
      ),
      target: "orbital-operations",
    },
    {
      date: pair("RESTORATION YEAR 1 · DAY 029", "再興元年 第29日"),
      tag: pair("REGIONAL OPERATIONS", "地域拠点統括"),
      title: pair("Night City Waterfront Annex — Regional Transition Complete", "ナイトシティ臨海部地域別館 — 地域移行完了"),
      copy: pair(
        "Arasaka Bank and Group Secretariat confirm full administrative transition of the Night City Waterfront annex. Automated armored logistics and Japanese precision ordnance distribution operate at full capacity.",
        "荒坂銀行およびグループ秘書室は、ナイトシティ臨海部地域別館の資産・管理移管が完了したことを発表いたします。装甲物流および純正装備流通網は完全稼働体制に移行いたしました。"
      ),
      target: "night-city-operations",
    },
    {
      date: pair("RESTORATION YEAR 1 · DAY 042", "再興元年 第42日"),
      tag: pair("TALENT & ACADEMY", "人材育成・荒坂学院"),
      title: pair("Arasaka Academy Expands Imperial Scholarship & Counterintelligence Cohort", "荒坂学院 帝国特別奨学生および防諜・技術専修課程を拡充"),
      copy: pair(
        "Outstanding graduates from Tokyo, Osaka, and Night City charter academies enter lifetime corporate service tracks across Bio-Neural Research, Asset Custody, and Executive Security.",
        "東京、大阪、ナイトシティの指定課程から選抜された優秀な卒業生が、生体神経研究、資産管理、要人警護の各基幹部門へ終身奉職課程として迎え入れられます。"
      ),
      target: "organization",
    },
  ];
  const financials = [
    [pair("Total Assets & Custody", "総資産・受託信託残高"), "€$ 3.84 Trillion"],
    [pair("Annual Defense Backlog", "年間防衛・警護受注残高"), "€$ 412 Billion"],
    [pair("Secure Your Soul Enrollments", "魂の継承 累積契約実績"), "18,400+ Active Charters"],
    [pair("Global Staff & Regiments", "世界総従業員・警備連隊規模"), "640,000+ Personnel"],
  ];

  return `${hero(lang, current, {
    name: pair("Imperial Dispatches & Investor Statement", "公式発表・再興元年業績概況"),
    eyebrow: pair("ARASAKA // GROUP COMMUNICATIONS", "荒坂株式会社 // 公式広報室"),
    summary: pair(
      "Official proclamations, maritime and orbital deployments, and Restoration Year 1 capital balance disclosures.",
      "再興元年における公式声明、艦隊・軌道配備報告、ならびに強固な財務基盤の概況をご報告いたします。"
    ),
    imageId: "kujira-carrier",
    code: "TYO: 9901",
    kanji: "再興元年公式広報",
    primaryAction: { href: "#dispatches", label: pair("Read Dispatches", "公式発表を読む"), anchor: true },
    secondaryAction: { href: url("company", lang, current), label: pair("Chairman's Address", "会長挨拶へ") },
  })}
  <section class="section" id="dispatches">
    <div class="shell">
      ${heading(lang, pair("RESTORATION YEAR 1 // PUBLIC DISPATCHES", "再興元年 公式発表一覧"), pair("One institution. Unbroken command.", "一つの帝国。揺るぎなき統帥。"))}
      <div class="dispatch-list">
        ${dispatches
          .map(
            d => `<article class="dispatch-card">
              <div class="dispatch-meta">
                <span>${esc(t(d.date, lang))}</span>
                <strong>${esc(t(d.tag, lang))}</strong>
              </div>
              <h3>${esc(t(d.title, lang))}</h3>
              <p>${esc(t(d.copy, lang))}</p>
              ${link(d.target, lang, current, label(d.target), "text-link light-link", d.targetHash || "")}
            </article>`
          )
          .join("")}
      </div>
    </div>
  </section>
  <section class="section section-elevated" id="investor-statement">
    <div class="shell">
      ${heading(
        lang,
        pair("INVESTOR STATEMENT // TYO: 9901", "財務・資本概況 // 東京証券: 9901"),
        pair("Sovereign capital strength.", "国家規模を凌駕する資本基盤。")
      )}
      <dl class="kpi-strip">
        ${financials
          .map(([k, v]) => `<div>${text("dt", k, lang)}<dd>${esc(v)}</dd></div>`)
          .join("")}
      </dl>
    </div>
  </section>`;
}

function renderOperations(lang, current) {
  return `${hero(lang, current, {
    name: pair("Global Operations", "世界拠点・統合司令網"),
    eyebrow: pair("ARASAKA // COMMAND DIRECTORY", "荒坂 // 国際司令網"),
    summary: pair(
      "Tokyo headquarters, Night City Waterfront, Osaka & Chiba manufacturing rings, Frankfurt Vaults, Kujira Pacific Fleet, and Orbital Node-01.",
      "東京本社、ナイトシティ、大阪・千葉工場圏、フランクフルト支店、空母「鯨」、低軌道ノード01を結ぶ統合ネットワーク。"
    ),
    imageId: "orbital-campus",
    code: "06 COMMAND NODES",
    kanji: "世界拠点統括",
    primaryAction: { href: "#command-map", label: pair("Inspect Command Map", "世界司令地図を見る"), anchor: true },
    secondaryAction: { href: url("night-city-operations", lang, current), label: label("night-city-operations") },
  })}
  <section class="section" id="command-map" data-ops-map>
    <div class="shell">
      ${heading(
        lang,
        pair("STRATEGIC PROJECTION // EARTH & LOW ORBIT", "地球・低軌道 統合拠点配置"),
        pair("Sovereignty without borders.", "国境を超越する展開網。")
      )}
      <div class="ops-map-layout">
        <div class="ops-map-frame">
          ${operationsMapSvg(globalHubs, lang)}
          <div class="ops-hub-buttons" role="tablist" aria-label="${lang === "ja" ? "拠点選択" : "Global command hubs"}">
            ${globalHubs
              .map(
                (h, i) =>
                  `<button type="button" role="tab" id="hub-tab-${i}" aria-controls="hub-card-${i}" aria-selected="${
                    i === 0
                  }" tabindex="${i === 0 ? 0 : -1}" data-hub-id="${esc(h.id)}">
                    <span>${esc(h.code)}</span>
                    <strong>${esc(t(h.name, lang))}</strong>
                  </button>`
              )
              .join("")}
          </div>
        </div>
        <div class="ops-hub-cards">
          ${globalHubs
            .map(
              (h, i) => `<article class="ops-hub-card" id="hub-card-${i}" role="tabpanel" aria-labelledby="hub-tab-${i}"${
                i === 0 ? "" : " hidden"
              }>
                <p class="eyebrow">${esc(h.coords)} // ${esc(t(h.status, lang))}</p>
                <h3>${esc(t(h.name, lang))}</h3>
                <p class="hub-role">${esc(t(h.role, lang))}</p>
                <p>${esc(t(h.note, lang))}</p>
                ${link(h.routeId, lang, current, label(h.routeId), "text-link light-link")}
              </article>`
            )
            .join("")}
        </div>
      </div>
    </div>
  </section>
  <section class="section section-elevated">
    <div class="shell">
      ${heading(lang, pair("REGIONAL COMMAND PROFILES", "主要地域・軌道司令部"), pair("Direct access by theater.", "各管轄司令部へ。"))}
      <div class="region-grid">
        ${networkProfiles
          .filter(p => p.section === "operations")
          .map(
            p => `<article>
              <p class="eyebrow">${esc(p.code)}</p>
              <h2>${esc(t(p.name, lang))}</h2>
              <p>${esc(t(p.summary, lang))}</p>
              ${link(p.id, lang, current, pair("Facility Profile", "拠点詳細を見る"), "text-link light-link")}
            </article>`
          )
          .join("")}
      </div>
    </div>
  </section>`;
}

function renderFacility(profile, lang, current) {
  const bulletin = profile.id === "night-city-operations" ? nightCityBulletin(lang, current) : "";
  return `${hero(lang, current, {
    name: profile.name,
    eyebrow: pair(profile.code, profile.code),
    summary: profile.summary,
    imageId: profile.image,
    code: profile.id.replace("-operations", "").toUpperCase(),
    kanji: profile.name.ja,
    primaryAction: { href: "#facility-detail", label: pair("Facility Charter", "施設運用概要"), anchor: true },
    secondaryAction: { href: url("operations", lang, current), label: pair("All Global Nodes", "世界拠点網へ") },
  })}
  <section class="section" id="facility-detail">
    <div class="shell">
      ${intro(lang, pair("Operational Scope & Jurisdiction.", "管轄範囲および運用実務。"), profile.intro)}
      ${capabilities(profile.sections, lang)}
    </div>
  </section>
  ${bulletin}`;
}

function renderArchiveIndex(lang, current) {
  const cases = [
    [
      "NC-0417",
      pair("The Cost of Continuity", "継承の代償"),
      pair(
        "A private family seeks to bring a preserved mother home. Five offices enforce the exact letter of the covenant while leaving her essential question unanswered.",
        "保存された母を自宅へ連れて帰りたいと望む家族。五つの部署がそれぞれの管轄権限を行使する一方、核心の問いは未解決のまま残される。"
      ),
    ],
    [
      "NC-1102",
      pair("The Regional Transition", "地域の移行"),
      pair(
        "The Night City cargo bays are proclaimed complete on Day +7. Outside the glass pedestrian turnstile, a maintenance crew leaves its cabinet key at the counter.",
        "第7日、ナイトシティ物流拠点の移行完了が宣言される。だが職員用ガラスゲートの外では、保守要員が設備棚の鍵を窓口に置いて去っていた。"
      ),
    ],
    [
      "NC-1189",
      pair("Post-Restoration Loyalty Review", "再興期適格審査"),
      pair(
        "Chairman Saburo Arasaka resumes Tokyo command. An executive liaison's floor badge stops functioning at 04:12 without severance or explanation.",
        "再興元年の統帥復帰に伴い実施された幹部適格監査。ある連絡統括官の役員階資格証は、未明04時12分に何の前触れもなく失効した。"
      ),
    ],
  ];
  return `<section class="archive-intro shell">
    <div class="archive-intro-head">
      <div>
        <p class="eyebrow">${esc(t(pair("ARASAKA // RECORDS OFFICE [CONFIDENTIAL]", "荒坂株式会社 // 文書管理室【社外秘】"), lang))}</p>
        ${text("h1", pair("Institutional Archive", "極秘文書アーカイブ"), lang)}
        ${text(
          "p",
          pair(
            "Identity. Territory. Loyalty. Public announcements state what the corporation wills. Retained internal files expose the boundary of every instruction.",
            "人格。領域。忠誠。公式発表は荒坂が欲する秩序を宣明し、文書管理室の内部記録はその背後に残された指示の境界を正確に留め置く。"
          ),
          lang,
          "archive-lead"
        )}
      </div>
      <div class="archive-seal-wrap">${hankoSealSvg(lang)}</div>
    </div>
    <div class="archive-overview">
      ${image("counterintel-office", lang, current, "archive-photo", true)}
      <div>
        ${text("h2", pair("Three independent chronologies.", "三つの独立した監査時系列。"), lang)}
        ${text(
          "p",
          pair(
            "Each docket carries its own originating office, ringi approval chain, and relative day count. None shares a single calendar.",
            "各案件はそれぞれ異なる起票部門、稟議決裁網、および起算日を保持しており、相互に共有される暦は存在しない。"
          ),
          lang
        )}
        <nav class="archive-case-links" aria-label="${lang === "ja" ? "案件一覧" : "Cases"}">
          ${cases.map(([id, title]) => `<a class="text-link light-link" href="#${id}">${id} // ${esc(t(title, lang))}${arrowDown}</a>`).join("")}
        </nav>
      </div>
    </div>
  </section>
  ${cases
    .map(([id, title, summary]) => {
      const items = records.filter(d => d.caseId === id);
      return `<section class="section section-washi archive-case-section" id="${id}">
        <div class="shell">
          ${heading(lang, pair(`${id} // INTERNAL DOSSIERS`, `${id} // 社外秘記録群`), title, summary)}
          <div class="case-timeline" aria-hidden="true">
            ${items
              .map(
                d => `<span class="timeline-stop"><b>${lang === "ja" ? `第${d.day}日` : `DAY +${d.day}`}</b><i>${esc(d.code)}</i></span>`
              )
              .join("")}
          </div>
          <ol class="archive-index">
            ${items
              .map(
                (d, i) => `<li>
                  <span class="record-number">0${i + 1}</span>
                  <div>
                    <p class="eyebrow">${esc(d.code)} // ${esc(t(pair(`Day +${d.day}`, `第${d.day}日`), lang))}</p>
                    <h3>${link(d.id, lang, current, d.name, "record-title")}</h3>
                    ${text("p", d.summary, lang)}
                  </div>
                  <span class="record-department">${esc(t(d.department, lang))}</span>
                </li>`
              )
              .join("")}
          </ol>
        </div>
      </section>`;
    })
    .join("")}`;
}

function renderDossier(record, lang, current) {
  const currentCase = record.caseId;
  const caseRecords = records.filter(d => d.caseId === currentCase);
  const index = caseRecords.indexOf(record);
  const seqPrefix =
    currentCase === "NC-0417"
      ? pair("enrollment", "登録")
      : currentCase === "NC-1102"
      ? pair("transfer", "移管")
      : pair("audit", "監査");
  const meta = [
    [pair("Docket", "案件番号"), currentCase],
    [pair("Origin", "起票部門"), record.department],
    [
      pair("Sequence", "経過時点"),
      pair(`Day +${record.day} from ${seqPrefix.en}`, `${seqPrefix.ja}起算 第${record.day}日`),
    ],
    [pair("Revision", "版数"), `REV.${record.revision}`],
  ];
  const ringiCells = [
    [pair("Drafted", "起案"), record.ringi.drafted],
    [pair("Reviewed", "審査"), record.ringi.reviewed],
    [pair("Approved", "承認"), record.ringi.approved],
    [pair("Sealed", "決裁・封印"), record.ringi.sealed],
  ];

  return `<article class="dossier section-washi">
    <header class="shell dossier-heading">
      <div class="classification">
        <p>${esc(t(pair("CONFIDENTIAL // INTERNAL CIRCULATION ONLY", "社外秘 // 部内限定回覧"), lang))}</p>
        <span>${esc(record.code)}</span>
      </div>
      <div class="dossier-title-row">
        <div>
          ${text("h1", record.name, lang)}
          ${text("p", record.summary, lang, "archive-lead")}
        </div>
        <div class="dossier-seal-box">
          ${hankoSealSvg(lang)}
          <div class="ringi-grid" aria-label="${lang === "ja" ? "稟議決裁印" : "Ringi approval chain"}">
            ${ringiCells
              .map(([role, holder]) => `<div><span>${esc(t(role, lang))}</span><strong>${esc(t(holder, lang))}</strong></div>`)
              .join("")}
          </div>
        </div>
      </div>
      <dl class="record-metadata">
        ${meta.map(([key, value]) => `<div>${text("dt", key, lang)}${text("dd", value, lang)}</div>`).join("")}
      </dl>
    </header>
    <figure class="shell dossier-figure">
      ${image(record.image, lang, current, "dossier-photo", true)}
      <figcaption>${esc(
        t(
          pair(
            `EXHIBIT ${currentCase}-${index + 1} // RETAINED BY ${record.department.en.toUpperCase()}`,
            `証拠資料 ${currentCase}-${index + 1} // ${record.department.ja} 保管`
          ),
          lang
        )
      )}</figcaption>
    </figure>
    <div class="shell dossier-layout">
      <div class="dossier-text">
        ${record.sections
          .map(
            ([headingText, copy], i) => `<section id="section-${i + 1}">
              <p class="eyebrow">${currentCase} // 0${i + 1}</p>
              ${text("h2", headingText, lang)}
              ${text("p", copy, lang)}
            </section>`
          )
          .join("")}
      </div>
      <aside class="dossier-margin">
        <p class="eyebrow">${esc(t(pair("RECORDS OFFICE ANNOTATION", "文書管理室 注記"), lang))}</p>
        ${text("p", record.annotation, lang, "annotation-quote")}
        <div class="withheld" tabindex="0">
          <span class="redaction" aria-hidden="true"></span>
          <span class="redaction-meta">${esc(
            t(
              pair("SIGNATORY KEY WITHHELD // SECRETARIAT SEAL", "署名者識別鍵 非開示 // 秘書室封印"),
              lang
            )
          )}</span>
          ${text(
            "p",
            pair(
              "Reviewer identifiers withheld per Group Secretariat Circular 04. Findings retained in full.",
              "審査官の個人識別情報はグループ秘書室通達第4号により非開示。認定内容は全文を保持。"
            ),
            lang
          )}
        </div>
        ${link(record.publicPage, lang, current, label(record.publicPage), "text-link")}
      </aside>
    </div>
    <nav class="shell record-navigation" aria-label="${lang === "ja" ? "記録の移動" : "Record navigation"}">
      ${
        index > 0
          ? link(caseRecords[index - 1].id, lang, current, pair("Previous record", "前の記録"), "text-link", "", arrowLeft)
          : link("archive", lang, current, label("archive"), "text-link", "", arrowLeft)
      }
      ${
        index < caseRecords.length - 1
          ? link(caseRecords[index + 1].id, lang, current, pair("Next record", "次の記録"))
          : link("archive", lang, current, pair("Return to archive", "アーカイブ一覧へ戻る"))
      }
    </nav>
  </article>`;
}

function renderAbout(lang, current) {
  return `${hero(lang, current, {
    name: pair("About & Provenance", "制作背景と出典表記"),
    eyebrow: pair("INDEPENDENT DESIGN FICTION // GEOFF WOO", "独立デザインフィクション // GEOFF WOO"),
    summary: pair(
      "An open-source, unofficial English and Japanese design-fiction exploration imagining Arasaka Corporation after 2077.",
      "2077年以降の荒坂株式会社を独自の解釈で構想した、非公式・オープンソースの日英バイリンガルデザインフィクション作品です。"
    ),
    imageId: "hero-monolith",
    code: "COLOPHON",
    primaryAction: { href: url("home", lang, current), label: pair("Return to Arasaka.com", "トップページへ戻る") },
    secondaryAction: { href: url("archive", lang, current), label: label("archive") },
  })}
  <section class="section">
    <div class="shell">
      ${intro(
        lang,
        pair("Two Voices. Honest Provenance.", "世界観の純度と、制作上の透明性。"),
        pair(
          "To let every corporate page and archival dossier speak convincingly in character, all out-of-universe attribution, disclaimers, and licensing notes reside cleanly here and in the persistent site footer.",
          "企業サイト本編および機密アーカイブの没入感を最大限に保つため、フィクションであることの注記、参照出典、著作権表記はすべて本ページおよび全ページ共通のフッターに集約しております。"
        )
      )}
      <div class="capability-list">
        <article>
          <span class="index">01</span>
          <h3>${esc(t(pair("Unofficial Fan Project", "非公式デザインフィクション"), lang))}</h3>
          <p>${esc(
            t(
              pair(
                "Created by Geoff Woo (@geoffwoo). Unaffiliated with and unendorsed by CD PROJEKT RED, CD PROJEKT, or R. Talsorian Games. This site is not a real bank, private military firm, arms manufacturer, or medical service.",
                "制作：Geoff Woo（@geoffwoo）。CD PROJEKT RED、CD PROJEKT、およびR. Talsorian Gamesとは一切無関係であり、公認を受けたものではありません。実在の銀行、民間軍事会社、兵器メーカー、医療サービスではございません。"
              ),
              lang
            )
          )}</p>
        </article>
        <article>
          <span class="index">02</span>
          <h3>${esc(t(pair("Canon Anchor & Creative Extrapolation", "原作設定の参照と独自創作"), lang))}</h3>
          <p>${esc(
            t(
              pair(
                "Informed by Cyberpunk 2077 (The Devil branch, Secure Your Soul, Relic, Mikoshi, Kujira, Orbital Station, Mantis Blades, Arasaka Cyberdecks) and R. Talsorian Games Night Market Index (Shingen, Yukimura, Masamune, Kenshin, Minami 10, Neo Guardian, Shin DaiOni). Cases NC-0417, NC-1102, NC-1189, Restoration Year 1 dispatches, and Eurodollar figures are original fiction.",
                "『サイバーパンク2077』の関連設定およびR. Talsorian Games資料を参考に構成しております。案件NC-0417、NC-1102、NC-1189、再興元年の公式発表、数値表現は本プロジェクト独自の創作です。"
              ),
              lang
            )
          )}</p>
        </article>
        <article>
          <span class="index">03</span>
          <h3>${esc(t(pair("Imagery, Fonts & Licensing", "画像・書体・ライセンス"), lang))}</h3>
          <p>${esc(
            t(
              pair(
                "All v6 photography consists of original generated reconstructions rather than extracted game assets. Fonts (Chakra Petch, IBM Plex Sans, IBM Plex Mono, Shippori Mincho) are self-hosted under SIL OFL 1.1.",
                "v6の写真はすべて本サイト向けに新規制作された再構成画像であり、ゲーム内素材の抽出ではございません。搭載書体はSIL Open Font License 1.1に基づきセルフホストしております。"
              ),
              lang
            )
          )}</p>
        </article>
      </div>
    </div>
  </section>`;
}

function institutionalLinks(page, lang, current) {
  const profile = networkProfiles.find(p => p.id === page.id);
  const ids = profile?.related || connections[page.id];
  if (!ids?.length) return "";

  const edgeLabels = new Map();
  for (const [from, to, relType, relLabel] of institutionalEdges) {
    if (to === page.id || from === page.id) {
      const targetId = to === page.id ? from : to;
      edgeLabels.set(targetId, t(relLabel, lang));
    }
  }

  return `<section class="institutional-links">
    <div class="shell">
      <p class="eyebrow">${esc(t(pair("INSTITUTIONAL CONNECTIONS", "関連部門・関連記録"), lang))}</p>
      <nav aria-label="${lang === "ja" ? "関連する部門と記録" : "Related offices and records"}">
        ${ids
          .map(id => {
            const roleHint = edgeLabels.get(id);
            const cap = label(id);
            return `<a class="text-link light-link" href="${url(id, lang, current)}">${
              roleHint ? `<span class="conn-role">${esc(roleHint)} // </span>` : ""
            }${esc(t(cap, lang))}${arrowUpRight}</a>`;
          })
          .join("")}
      </nav>
    </div>
  </section>`;
}

function fieldStorySection(page, lang, current) {
  if (page.id === "home" || page.section === "archive" || page.id === "about") return "";
  const story = fieldStories[page.id];
  if (!story) return "";
  const record = records.find(d => d.id === story.dossier);
  return `<section class="field-story section-washi">
    <figure>
      ${image(story.image, lang, current, "field-photo")}
      <figcaption>${esc(t(pair("ARASAKA // RECORDS DISPATCH", "荒坂 // 文書管理室記録"), lang))}</figcaption>
    </figure>
    <div class="field-copy">
      <p class="eyebrow">${esc(t(story.eyebrow || pair("INSIDE ARASAKA", "荒坂内部記録"), lang))}</p>
      ${text("h2", story.title, lang)}
      ${text("p", story.copy, lang)}
      ${
        record
          ? `<div class="record-reference"><span>${esc(record.code)}</span>${link(
              record.id,
              lang,
              current,
              pair("Inspect Related Docket", "関連内部記録を開く")
            )}</div>`
          : link(story.target, lang, current, label(story.target))
      }
    </div>
  </section>`;
}

// Explicit route-template dispatcher — fails hard on any unknown template!
function renderPage(page, lang, current) {
  let content;
  switch (page.template) {
    case "home":
      content = renderHome(lang, current);
      break;
    case "businesses":
      content = renderBusinesses(lang, current);
      break;
    case "business":
      content = renderBusinessDetail(businesses.find(b => b.id === page.id), lang, current);
      break;
    case "products":
      content = renderProducts(lang, current);
      break;
    case "product":
      content = renderProductDetail(products.find(p => p.id === page.id), lang, current);
      break;
    case "research":
      content = renderResearch(lang, current);
      break;
    case "engram":
      content = renderEngram(lang, current);
      break;
    case "company":
      content = renderCompany(lang, current);
      break;
    case "organization":
      content = renderOrganization(networkProfiles.find(p => p.id === page.id), lang, current);
      break;
    case "newsroom":
      content = renderNewsroom(lang, current);
      break;
    case "operations":
      content = renderOperations(lang, current);
      break;
    case "facility":
      content = renderFacility(networkProfiles.find(p => p.id === page.id), lang, current);
      break;
    case "archive":
      content = renderArchiveIndex(lang, current);
      break;
    case "dossier":
      content = renderDossier(records.find(d => d.id === page.id), lang, current);
      break;
    case "about":
      content = renderAbout(lang, current);
      break;
    default:
      throw new Error(`Unknown template "${page.template}" for page "${page.id}"`);
  }
  return content + fieldStorySection(page, lang, current) + institutionalLinks(page, lang, current);
}

function searchDialog(lang, current, searchFilename) {
  const title = lang === "ja" ? "荒坂統合検索端末" : "Arasaka Net-Index Console";
  const filters = [
    ["all", pair("All", "すべて")],
    ["products", pair("Platforms", "製品・兵器")],
    ["businesses", pair("Divisions", "事業部門")],
    ["operations", pair("Operations", "拠点・司令網")],
    ["archive", pair("Records", "極秘記録")],
  ];
  return `<dialog class="site-search" id="site-search" aria-labelledby="search-title" data-search-index="${relative(
    `/assets/${searchFilename}`,
    current
  )}">
    <div class="search-heading">
      <div>
        <p class="eyebrow">NET-INDEX // PUBLIC-00</p>
        <h2 id="search-title">${title}</h2>
      </div>
      <button class="icon-button" type="button" data-search-close aria-label="${
        lang === "ja" ? "閉じる" : "Close"
      }" title="${lang === "ja" ? "閉じる" : "Close"}">${icon("x")}</button>
    </div>
    <label for="search-query">${
      lang === "ja"
        ? "製品型式、拠点名、部門、文書番号 (例: TA / 1102 / 02、神輿 東京)"
        : "Query systems, facilities, offices, or document codes (e.g. TA / 1102 / 02, Mikoshi Tokyo)"
    }</label>
    <input type="search" id="search-query" autocomplete="off" aria-controls="search-results" placeholder="${
      lang === "ja" ? "キーワードまたは文書番号を入力..." : "Enter query or document reference..."
    }">
    <div class="search-filters" role="group" aria-label="${lang === "ja" ? "種別フィルタ" : "Category filter"}">
      ${filters
        .map(
          ([val, cap], i) =>
            `<button type="button" class="filter-chip${i === 0 ? " is-active" : ""}" data-search-filter="${val}">${esc(
              t(cap, lang)
            )}</button>`
        )
        .join("")}
    </div>
    <p class="search-status" role="status" aria-live="polite"></p>
    <ul id="search-results"></ul>
  </dialog>`;
}

function structuredData(page, lang, current) {
  const canonical = origin + current;
  const chain = [find("home"), ...(page.parent ? [find(page.parent)] : []), ...(page.id === "home" ? [] : [page])];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${origin}/#website`,
        name: "Arasaka",
        url: origin,
        inLanguage: languages,
        description: "An independent, unofficial speculative Cyberpunk 2077 design-fiction website.",
        creator: { "@type": "Person", name: "Geoff Woo", url: "https://x.com/geoffwoo" },
      },
      {
        "@type": "WebPage",
        "@id": `${canonical}#page`,
        url: canonical,
        name: t(page.title, lang),
        description: t(page.description, lang),
        inLanguage: lang,
        isPartOf: { "@id": `${origin}/#website` },
        primaryImageOfPage: { "@type": "ImageObject", url: `${origin}/assets/${assets[page.image].stem}-1600.jpg` },
        about: {
          "@type": "CreativeWork",
          name: "Arasaka: Restoration Year 1",
          description:
            "Independent speculative design fiction set after Cyberpunk 2077. Not an official or real-world corporation.",
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: chain.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: t(label(p.id), lang),
          item: origin + route(p.route, lang),
        })),
      },
    ],
  };
}

// 1. Build content-hashed search indexes FIRST so HTML never points to mutable/unhashed JSON URLs.
function indexText(value, lang) {
  if (value == null) return "";
  if (typeof value === "string" || typeof value === "number") return String(value);
  if (Array.isArray(value)) return value.map(v => indexText(v, lang)).join(" ");
  if (value.en !== undefined && value.ja !== undefined) return indexText(value[lang], lang);
  return Object.values(value).map(v => indexText(v, lang)).join(" ");
}

const existingAssetFiles = await readdir(resolve(root, "assets"));
for (const fname of existingAssetFiles) {
  if (/^search-(en|ja)(\.[0-9a-f]+)?\.json$/.test(fname)) {
    await unlink(resolve(root, "assets", fname));
  }
}

const searchFiles = {};
for (const lang of languages) {
  const entries = pages.map(p => {
    const rec = records.find(r => r.id === p.id);
    const prod = products.find(v => v.id === p.id);
    const bus = businesses.find(b => b.id === p.id);
    const prof = networkProfiles.find(n => n.id === p.id);
    const cat =
      p.section === "products"
        ? pair("Platform", "製品")
        : p.section === "businesses"
        ? pair("Division", "事業部門")
        : p.section === "operations"
        ? pair("Operations", "拠点")
        : p.section === "archive"
        ? pair("Record", "記録")
        : pair("Corporate", "企業");
    const relatedNames = (prof?.related || connections[p.id] || [])
      .map(rid => `${t(label(rid), "en")} ${t(label(rid), "ja")}`)
      .join(" ");
    const aliasTerms = [
      p.title.en,
      p.title.ja,
      prod?.code,
      prod?.kanji,
      rec?.code,
      rec?.caseId,
      prof?.code,
      bus?.code,
      relatedNames,
    ]
      .filter(Boolean)
      .join(" ");
    const cleanDescription = rec
      ? t(rec.summary, lang)
      : p.id === "home"
      ? t(pair("Order endures. Security, Capital & Continuity.", "秩序は、永続する。警備・資本・継承。"), lang)
      : p.id === "about"
      ? t(pair("Project colophon, rights boundaries, and source register.", "制作趣旨・権利表記・参照設定一覧。"), lang)
      : t(p.description, lang);

    return {
      id: p.id,
      url: route(p.route, lang),
      section: p.section,
      category: t(cat, lang),
      code: rec?.code || prod?.code || bus?.code || prof?.code || p.section.toUpperCase(),
      title: t(p.title, lang),
      name: t(label(p.id), lang),
      description: cleanDescription,
      aliases: aliasTerms,
      text: indexText(
        [p.title, cleanDescription, prod, bus, rec, prof, fieldStories[p.id], aliasTerms],
        lang
      ),
    };
  });
  const jsonText = JSON.stringify(entries) + "\n";
  const hash = createHash("sha256").update(jsonText).digest("hex").slice(0, 8);
  const filename = `search-${lang}.${hash}.json`;
  searchFiles[lang] = filename;
  await writeFile(resolve(root, "assets", filename), jsonText);
}

// 2. Render every HTML page cleanly.
function buildHtml(page, lang) {
  const current = route(page.route, lang);
  const canonical = origin + current;
  const social = `${origin}/assets/social/${page.id}-${lang}.jpg`;
  const searchFilename = searchFiles[lang];

  return `<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(
    t(page.title, lang)
  )}</title><meta name="description" content="${esc(t(page.description, lang))}"><meta name="theme-color" content="#070809"><link rel="canonical" href="${canonical}">${languages
    .map(locale => `<link rel="alternate" hreflang="${locale}" href="${origin + route(page.route, locale)}">`)
    .join("")}<link rel="alternate" hreflang="x-default" href="${origin + page.route}"><meta property="og:type" content="website"><meta property="og:site_name" content="Arasaka"><meta property="og:locale" content="${
    lang === "ja" ? "ja_JP" : "en_US"
  }"><meta property="og:locale:alternate" content="${lang === "ja" ? "en_US" : "ja_JP"}"><meta property="og:title" content="${esc(
    t(page.title, lang)
  )}"><meta property="og:description" content="${esc(t(page.description, lang))}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${social}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${esc(
    t(assets[page.image].alt, lang)
  )}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(
    t(page.title, lang)
  )}"><meta name="twitter:description" content="${esc(t(page.description, lang))}"><meta name="twitter:image" content="${social}"><link rel="icon" href="${relative(
    "/assets/arasaka-mark-favicon.png",
    current
  )}" type="image/png"><link rel="preload" href="${relative(
    "/assets/fonts/chakra-petch-700.woff2",
    current
  )}" as="font" type="font/woff2" crossorigin><link rel="preload" href="${relative(
    "/assets/fonts/ibm-plex-mono-400.woff2",
    current
  )}" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="${relative(
    "/styles.css",
    current
  )}"><script src="${relative(
    "/app.js",
    current
  )}" defer></script><script type="application/ld+json">${JSON.stringify(
    structuredData(page, lang, current)
  ).replaceAll("<", "\\u003c")}</script></head><body data-page="${page.id}" data-section="${page.section}">${sprite}${header(
    page,
    lang,
    current
  )}<main id="main">${breadcrumbs(page, lang, current)}${renderPage(page, lang, current)}</main>${footer(
    lang,
    current
  )}${searchDialog(lang, current, searchFilename)}</body></html>\n`.replace(/[ \t]+$/gm, "");
}

let previous = { pages: [] };
try {
  previous = JSON.parse(await readFile(resolve(root, "scripts/page-manifest.json"), "utf8"));
} catch (error) {
  if (error.code !== "ENOENT") throw error;
}

const manifest = [];
for (const page of pages) {
  for (const lang of languages) {
    const current = route(page.route, lang);
    const html = buildHtml(page, lang);
    const hash = createHash("sha256").update(html).digest("hex");
    const old = previous.pages?.find(p => p.route === current);
    const entry = {
      id: page.id,
      lang,
      section: page.section,
      template: page.template,
      route: current,
      file: `${current.slice(1)}index.html`,
      title: t(page.title, lang),
      cardTitle: t(page.cardTitle, lang),
      cardEyebrow: t(page.cardEyebrow, lang),
      image: `/assets/${assets[page.image].stem}-1600.jpg`,
      social: `/assets/social/${page.id}-${lang}.jpg`,
      searchIndex: `/assets/${searchFiles[lang]}`,
      hash,
      lastmod: old?.hash === hash ? old.lastmod : new Date().toISOString().slice(0, 10),
      alternates: Object.fromEntries(languages.map(locale => [locale, origin + route(page.route, locale)])),
    };
    await mkdir(dirname(resolve(root, entry.file)), { recursive: true });
    await writeFile(resolve(root, entry.file), html);
    manifest.push(entry);
  }
}

// Clean up any retired HTML files if present on disk (e.g. /contact/index.html, /ja/contact/index.html)
for (const oldRoute of Object.keys(retiredRoutes)) {
  for (const prefix of ["", "ja/"]) {
    try {
      await unlink(resolve(root, `${prefix}${oldRoute.slice(1)}index.html`));
    } catch (error) {
      if (error.code !== "ENOENT") throw error;
    }
  }
}

await writeFile(
  resolve(root, "scripts/page-manifest.json"),
  JSON.stringify({ origin, searchFiles, pages: manifest }, null, 2) + "\n"
);

// 3. Emit semantic institutional relationship graph.
const entities = [
  ...pages.map(p => ({
    id: p.id,
    type: p.section === "archive" ? "record" : networkProfiles.some(n => n.id === p.id) ? "institution" : p.section,
    route: p.route,
    name: label(p.id),
  })),
  ...institutionalEntities.map(e => ({
    ...e,
    route: find(e.page).route,
    provenance: "project-fiction",
  })),
];
const edges = [
  ...pages.flatMap(p =>
    (networkProfiles.find(n => n.id === p.id)?.related || connections[p.id] || []).map(id => ({
      from: p.id,
      to: id,
      relationship: "contextual-link",
    }))
  ),
  ...institutionalEdges.map(([from, to, relationship, roleLabel]) => ({
    from,
    to,
    relationship,
    label: roleLabel,
  })),
];
await writeFile(
  resolve(root, "assets/institutional-relationships.json"),
  JSON.stringify({ fiction: true, entities, edges }, null, 2) + "\n"
);

// 4. Write sitemap.xml
await writeFile(
  resolve(root, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${manifest
    .map(
      p =>
        `  <url><loc>${origin + p.route}</loc><lastmod>${p.lastmod}</lastmod>${Object.entries(p.alternates)
          .map(([lang, href]) => `<xhtml:link rel="alternate" hreflang="${lang}" href="${href}"/>`)
          .join("")}<xhtml:link rel="alternate" hreflang="x-default" href="${p.alternates.en}"/><image:image><image:loc>${
          origin + p.image
        }</image:loc></image:image></url>`
    )
    .join("\n")}\n</urlset>\n`
);

// 5. Update vercel.json cleanly ensuring active routes are never shadowed by legacy redirects
const config = JSON.parse(await readFile(resolve(root, "vercel.json"), "utf8"));
const activeRoutes = new Set(manifest.map(m => m.route));
const retired = Object.fromEntries(
  Object.entries(retiredRoutes).flatMap(([source, destination]) => [
    [source, destination],
    [`/ja${source}`, `/ja${destination}`],
  ])
);

const cleanedRedirects = [];
const seenSources = new Set();
const addRedirect = (source, destination) => {
  if (activeRoutes.has(source) || activeRoutes.has(`${source}/`) || seenSources.has(source)) return;
  seenSources.add(source);
  cleanedRedirects.push({ source, destination, permanent: true });
};

for (const r of config.redirects) {
  if (
    r.source.startsWith("/products/mikoshi") ||
    r.source.startsWith("/ja/products/mikoshi") ||
    r.source.startsWith("/archive") ||
    r.source.startsWith("/ja/archive") ||
    r.source.startsWith("/operations") ||
    r.source.startsWith("/ja/operations") ||
    r.source.startsWith("/contact") ||
    r.source.startsWith("/ja/contact")
  ) {
    continue;
  }
  const dest = retired[r.destination] || retiredRoutes[r.destination] || r.destination;
  if (!activeRoutes.has(dest)) continue;
  addRedirect(r.source, dest);
}

for (const [source, destination] of Object.entries(retired)) {
  for (const variant of [source.slice(0, -1), source, `${source}:path*`]) {
    addRedirect(variant, destination);
  }
}

// Redirect legacy unknown /operations/* subpaths while preserving active tokyo/night-city/orbital profiles
addRedirect("/operations/:path((?!tokyo(?:/|$)|night-city(?:/|$)|orbital(?:/|$)).+)", "/operations/");
addRedirect("/operations/:path((?!tokyo(?:/|$)|night-city(?:/|$)|orbital(?:/|$)).+)/", "/operations/");
addRedirect("/ja/operations/:path((?!tokyo(?:/|$)|night-city(?:/|$)|orbital(?:/|$)).+)", "/ja/operations/");
addRedirect("/ja/operations/:path((?!tokyo(?:/|$)|night-city(?:/|$)|orbital(?:/|$)).+)/", "/ja/operations/");

config.redirects = cleanedRedirects;
await writeFile(resolve(root, "vercel.json"), JSON.stringify(config, null, 2) + "\n");

console.log(
  `Built ${pages.length} pages in ${languages.length} languages (${manifest.length} canonical URLs) | Search indexes: ${searchFiles.en}, ${searchFiles.ja}`
);
