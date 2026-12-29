# Portfolio release review · 29 December 2026

The Next.js 16.2.5 production build is ready for review. The live deployment was left unchanged.

## What changed

- The homepage presents Abdul Qadeer as a Senior React Native Engineer | Mobile Team Lead. The server calculates completed years on each homepage request using Karachi time. Software development starts in January 2022 and React Native in February 2023. The PDF uses a single 5+ years figure, reached in January 2027.
- The page separates 15+ apps helped publish, 12 published examples and three direct team members. Six case studies distinguish individual contributions from team delivery on the four confirmed lead projects. No team ownership or release duties were inferred for Jitt Entertainment.
- The carousel uses official App Store screenshots. Each featured project has two views and direct store links. Cruisimity has only a verified iOS listing and My Virtual Closet only a verified Android listing.
- All seven pages include canonical URLs, social metadata, structured data and descriptive headings. The site includes a seven-page sitemap, robots policy, custom favicon and 1200 × 630 sharing preview.
- Self-hosted Geist, pre-sized WebP images and CSS transitions replace external font requests and pointer-driven page effects. Small-screen navigation keeps all four section links visible. No runtime dependencies were added.

## Lighthouse 12.8.2

Headless Chrome with simulated throttling on the local production build. Each final run scored 100 for accessibility, best practices and SEO.

| Page and preset | Performance | FCP | LCP | Blocking time | CLS | Transfer |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Home mobile 1 | 93 | 0.9 s | 3.2 s | 50 ms | 0 | 349 KiB |
| Home mobile 2 | 61 | 0.9 s | 3.1 s | 7,870 ms | 0 | 349 KiB |
| Home mobile 3 | 93 | 0.9 s | 3.2 s | 50 ms | 0 | 349 KiB |
| Home desktop | 100 | 0.3 s | 0.7 s | 0 ms | 0 | 542 KiB |
| Wedstimate mobile | 97 | 0.8 s | 2.5 s | 90 ms | 0 | 229 KiB |

The mobile homepage median was 93, below the 95 goal. The second run included a 7.95 s task that Lighthouse could not attribute. The main content paragraph was the mobile LCP element. Investigate render delay and the main-thread outlier on a deployment preview before drawing conclusions about real users.

The existing public homepage scored 61 on a single mobile run with 390 KiB transferred, 2.7 s LCP and 7,510 ms blocking time. The live and local hosting conditions differ. Script transfer was essentially unchanged at about 155 KiB. No field Core Web Vitals or INP data were collected.

## Verification

- Production build, ESLint, TypeScript and git diff whitespace checks passed. The repository has no separate automated test script.
- Playwright checked all seven pages at 360, 390, 768, 1024 and 1440 px. All 35 checks passed for page width, text bounds, loaded images, heading count, canonical paths and same-page anchors. No browser console errors, failed requests or HTTP errors appeared during the final layout run.
- Axe found no violations on all seven pages at 360 and 1440 px. Keyboard skip link and focus outlines, reduced motion, carousel controls, touch swipe, responsive navigation and case-study return navigation were exercised. Filters showed 7 payments, 7 Firebase, 2 maps and camera, and 12 total apps.
- Verified all public project assets, icons, sharing preview, PDF, sitemap, robots and the unknown case-study 404 response. Next logged an internal NoFallbackError for that intentional 404 probe.
- All 22 store destinations and GitHub returned HTTP 200. LinkedIn returned 999 to automated access. Its URL matches the approved PDF. Email and telephone destinations were checked without contacting anyone.
- All three homepage downloads matched the updated experience export. The two A4 pages have a single column and 11 pt body text. SHA-256 is `6581d4c7418334482408290ce1e016df31294fbd4a297e650b3e7a9de35dd313`.

Review the static PDF each January on the software development anniversary. Publication requires approval.
