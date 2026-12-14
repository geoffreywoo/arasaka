# Release Verification

## The Westbound Platform / 2026-12-13

**Approved for production.** The [authenticated preview](https://arasaka-8m35jvbus-geoffrey-woos-projects.vercel.app/) was reviewed and approved for release to [www.arasaka.com](https://www.arasaka.com/) via GitHub main.

- Local: 432 Chromium viewport combinations across 72 routes, 72 no-script pages and 72 WebKit phone emulations. See [design QA](../design-qa.md).
- Hosted preview: verified 72 HTML hashes, 269 assets including both MP4s and sitemap, and 129 permanent redirects. English and Japanese phone tests confirmed Relic loaded at first render, the portrait film advanced, and the exact record result pointed to the corresponding localized report.
- Last presentation adjustment: start fetching the Relic image during HTML parsing, behind the priority Tokyo image. No film is requested before activation.

Pre-release rollback target: [Vercel deployment dpl_DLp5kkT7mRgTWJa5C8YANznuZVS5](https://arasaka-3n3o3d6nt-geoffrey-woos-projects.vercel.app), GitHub commit `21512a6`. Confirmed READY on both arasaka.com and www.arasaka.com immediately before the release.

## Imperial Network / 2026-10-31

User-selected option 3 is implemented in the existing static site: monumental architecture, the supplied identity, industrial display type, desktop/mobile division rail, and a white Relic flagship band. Six new logical routes bring the site to 26 pages per language / 52 canonical URLs. NC-0417 remains intact; NC-1102 adds three linked records at relative days 0, 1, and 7 without assigning a future year.

The release adds three regional/organization profiles, twelve coordinated reconstructed image families, keyboard product inspection, native-dialog localized search, typed build-time entity relationships, and a small [world bible](WORLD-BIBLE.md). All meaningful content and language navigation remain ordinary static HTML. There is no backend, account system, WebGL dependency, fake live telemetry, boot screen, or access gate.

### Local Verification

| Check | Result |
| --- | --- |
| Structural | PASS: 52 pages, assets, links/fragments, self-canonicals, reciprocal languages, sitemap, 123 retained redirects |
| Narrative | PASS: eight complete bilingual dossiers, independent case clocks, real entity destinations, product views, two 26-page search indexes |
| Browser | PASS: 208 viewport cases at 360/390/768/1440px, plus eight short-window homepage cases |
| Progressive enhancement | PASS: all 52 pages without JavaScript, both case trails, language links, native menus |
| Interaction | PASS: exact document-code search, Japanese body search, empty/escaped results, keyboard navigation, Escape/focus return, product tabs |
| Visual | PASS: combined reference/render review, no horizontal overflow, broken images, framing errors, rail collision, or recorded JS/console errors |
| Mobile Lighthouse | Home EN 96, Home JA 96, Relic EN 98, Mikoshi JA 97, Organization EN 97, Territorial Access JA 99 performance; all 100 accessibility, best practices, SEO |

Lighthouse 13.5.0 results are simulated local mobile lab measurements, not field Core Web Vitals, indexing, or ranking guarantees. The first homepage performance result was 92; a dedicated sharp portrait crop raised both localized homepages to 96. The search Escape behavior and short-window rail collision were corrected before the final browser pass.

Raw reports remain in ignored `test-results/imperial-final/` and `test-results/imperial-lighthouse-*.json`. [Design QA](../design-qa.md) records the selected reference, normalization, iterations, and deliberate differences. The checked GitHub Actions template remains inactive because the existing OAuth authorization lacks workflow-write scope; no Actions success is claimed.

### Release Gate And Rollback

The existing public GitHub repository and existing Vercel project are retained. Immediate pre-release production was freshly confirmed READY through Vercel as `dpl_8BVSqxewez433q6zQetK47v91vTG`, [retained deployment](https://arasaka-lml27bla2-geoffrey-woos-projects.vercel.app), commit `cc5835e61ccc7f6ac6d25135cda66323fdde571e`, with both custom-domain aliases. Do not delete it.

The branch must pass protected-preview page/asset hashes, all HTTP redirects, and the full browser suite before merging. Reopen production and confirm the exact released HTML/assets, routes, language pairs, interactions, apex redirect, and READY custom-domain mapping. Final provider receipts are recorded in ignored `test-results/imperial-release-receipt.json` after live verification to avoid a documentation-only redeployment loop.

The first protected preview exposed two legacy `/operations/:path*` rules intercepting the new English regional profiles. They are narrowed with a negative-lookahead capture group, preserving the existing root and unknown-legacy redirects while exempting Tokyo and Night City. Structural verification now checks wildcard/regex collisions against every active route, browser verification rejects unexpected redirect destinations, and live verification probes the retained legacy behavior. See [Vercel pattern guidance](https://vercel.com/docs/project-configuration/vercel-json#negative-lookahead).

No outreach, analytics, Search Console ownership, sitemap-submission, DNS, or security-protection changes are included.

## The Cost of Continuity / 2026-10-05

This follow-up expands the site to 20 pages in each language / 40 canonical URLs. Five connected NC-0417 dossiers and their index use the existing static generator. All 14 public pages receive new narrative connections; eight reconstructed scenes and a portrait Relic adaptation provide the new imagery. Supplied identity assets and Geoff Woo/X attribution remain unchanged.

Local structural and narrative checks pass. Browser verification covers 160 viewport cases, 40 no-JavaScript pages, complete EN/JA dossier trails with and without JavaScript, keyboard navigation, language switching, reduced motion, and fixed document-image proportions. Screenshot review caught and corrected intrinsic image-height expansion; mobile Lighthouse identified and corrected the archive introduction's contrast.

Mobile Lighthouse lab results: Home 98 performance, Relic 99, Archive 100, Executive Directive 100; all four have 100 accessibility, best practices, and SEO after the archive contrast correction. These are local simulated results, not field measurements. Test receipts remain in ignored `test-results/lighthouse-continuity-*.json` and browser reports.

Four obsolete `/archive` redirects would have intercepted the new index and dossiers. They are removed, leaving 123 unrelated permanent legacy redirects. Preview and production HTTP checks must verify all remaining rules and confirm that the archive returns content rather than redirecting to Research.

The immediate pre-change rollback deployment is `dpl_BzTNXa74vKEoGJwCxiGAR7bbgD2M`, `https://arasaka-1ayh2u40k-geoffrey-woos-projects.vercel.app`, confirmed READY on 2026-10-05. It is retained alongside the older rollback below. Deployment receipts for this follow-up are recorded only after preview and production confirmation. No outreach, Search Console changes, or analytics additions are included.

Verified protected preview: `dpl_FkT9CgYQpx2fWhsB1em6UQnhjPvg`, [preview](https://arasaka-j7h9hgcpa-geoffrey-woos-projects.vercel.app), READY. Authenticated HTTP checks passed all 40 exact page hashes, every active responsive photo variant, social images, shared assets, sitemap, and 123 HTTP 308 redirects. The preview also passed the full 160-case browser matrix and 40 no-JavaScript checks. Deployment protection remained enabled. [PR #3](https://github.com/geoffreywoo/arasaka/pull/3) carries the release; the final production receipt is kept in ignored `test-results/continuity-release-receipt.json` after live confirmation, avoiding a documentation-only redeployment loop.

Release work began 2026-10-03, America/Los_Angeles. UTC sitemap timestamps may fall on 2026-10-04. Technical checks do not prove Google indexing or ranking.

## Existing Project & Rollback

- GitHub: `geoffreywoo/arasaka`, public.
- Vercel: `arasaka`, project `prj_Gl14w6hEJA8bJ86DxwA5rjL7l3iY`, Geoffrey Woo's projects.
- Canonical: `https://www.arasaka.com/`; existing apex redirect retained, no DNS migration.
- Previous production retained: `dpl_ConAyrTqKgk9pgLCthf1eiRZW9Y7`.
- Previous deployment URL: `https://arasaka-lebkjdbti-geoffrey-woos-projects.vercel.app`.

If a production regression is confirmed, restore that deployment with Vercel's rollback/promotion workflow, then reopen the custom domain and verify the previous content. Do not delete the prior deployment during this release.

## Local Verification

| Check | Result |
| --- | --- |
| Manifest-driven static verifier | PASS: 28 localized pages; links, fragments, assets, metadata, language pairs, sitemap, 127 redirect rules |
| Browser viewport matrix | PASS: all 28 pages at 360, 390, 768, and 1440px (112 cases), zero horizontal overflow or broken images |
| English/Japanese no-JS navigation | PASS: all 28 pages, full rendered content, native menu and ordinary language links |
| Keyboard and reduced motion | PASS: menu Enter/Escape, focus restoration, fragment-preserving language switch, animation disabled |
| JavaScript errors | None recorded across the matrix |
| Mobile Lighthouse EN homepage | Three runs: 100 performance, 100 accessibility, 100 best practices, 100 SEO; LCP 1.5/1.6/1.7s, CLS 0 |
| Mobile Lighthouse JA homepage | 100 in all four categories |
| Mobile Lighthouse Shingen | 100 in all four categories |
| Code/build checks | Node syntax, Python structural checks, generated-file consistency, `git diff --check` |

These Lighthouse scores are local simulated mobile lab results, not field Core Web Vitals or rankings. Raw browser and Lighthouse outputs remain in ignored `test-results/`. README screenshots are real captures of the final local design.

## Preview

Final preview deployment: `dpl_4dLFa6MSYFvvurszZhnLDJijwwXf`, [preview](https://arasaka-gw4ryp37f-geoffrey-woos-projects.vercel.app), READY in the existing project. Deployment protection was retained and access used Vercel's authenticated curl, with a temporary scoped browser cookie. The earlier preview (`dpl_6SZAWrfXhQFKmHeQpHzjCmtVMRbo`) passed before the final terminology correction; the final preview is checked again before release.

The protected preview passed the full 112-case browser matrix and 28 no-JavaScript checks. HTTP verification checks every localized HTML hash, shared assets, sitemap and 127 actual permanent redirects. Vercel's known preview-only feedback script is the sole allowed response addition; production requires exact HTML hashes.

No outreach was published, no Search Console ownership token was invented, and no sitemap was submitted to an account without access.

## Production Receipt

PR [#1](https://github.com/geoffreywoo/arasaka/pull/1) merged as `ff2046a11819af23bc41470adbf15177c454795f`. GitHub's Vercel deployment and preview-comment checks passed. Its production release was confirmed READY as `dpl_J2VLz2k5qxLKU7DJaNmaSwaBJkrL`, [deployment](https://arasaka-1sbmoa635-geoffrey-woos-projects.vercel.app), with `www.arasaka.com` and `arasaka.com` aliases on 2026-10-04 UTC.

The custom domain passed all 28 exact HTML hash checks, shared assets and sitemap, 127 HTTP redirects, the 112-case viewport matrix, and 28 no-JavaScript navigation checks. An apex Japanese product request returned 308 to the matching www URL, preserving the path. Production mobile Lighthouse 13.5.0 scored 100 in all four categories: FCP 0.9s, LCP 1.1s, CLS 0, TBT 0ms. These are one-run lab results, not field measurements.

A final image-quality pass adjusts source selection for tall mobile cover crops and explicitly tests that letter-lock labels settle. The sharper Mikoshi page scored 99 performance and 100 accessibility, best practices, and SEO in the local mobile lab check (LCP 2.3s). That follow-up is preview-verified before merging; it does not change routes, identity artwork, or the narrative premise. The original pre-refresh rollback remains retained.

## CI Authorization

GitHub rejected creation of `.github/workflows/verify.yml` because the active OAuth authorization lacks workflow-write scope. The same configuration is preserved as `docs/ci-verify.yml.example`, not an active workflow. Local and preview verification ran successfully; no GitHub Actions success is claimed. Repository admins can activate the template using appropriately scoped access.
