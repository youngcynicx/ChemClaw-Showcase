# Website release checklist

## Source and media

- Verify source archive and extracted release checksums. Keep complete engineering ZIPs and raw caches outside the repository.
- Confirm run IDs and distinguish run completion, simulation verification and material measurements.
- Verify that timeline JSON, CSV, video index and Web capture index refer to the same run. Confirm media decodes and check actual PTS and frame offsets.
- Match any new report, audit, sample or ledger field with an archived source and explicitly mark missing artifacts.
- Scan staged filenames, large files, content and publication metadata before pushing.

## Build and browser

- Run `node scripts/build.mjs` and `node scripts/verify.mjs`.
- Preview on the GitHub Pages subpath. Direct-load EN and ZH pages, a run page, a missing route and media byte ranges.
- Test desktop Chrome and Edge, widths 1920/1440/768/390, navigation, language switch, filters, playback, native seek, synchronized frame anchors and the event-only fallback.
- Confirm projects links, canonical URLs, locale alternates, sitemap and robots. Confirm no severe browser errors or horizontal scroll at tested sizes.

## Publish

- Confirm the `main` workflow deploys via GitHub Actions.
- Confirm anonymous Pages root, localized routes, JSON and MP4 HTTP responses and the error page.
- Record deployment and current outstanding evidence in the release summary.

## Showcase v1.1 regression

- Inspect each built route with JavaScript disabled and verify that the substantive article, metadata, evidence links, and locale links remain present.
- Check Chrome and Edge at 1440×900, 1280×800, 768×1024, 390×844, and 360 px width. Exercise drawer keyboard close, chapter highlighting, modal focus return, and copy feedback.
- Confirm the home page and unopened inline replay make no MP4, full run manifest, raw event, or timeline requests. Open replay, delay media metadata, choose a recorded chapter, and verify that all tracks land on the recorded anchors.
- Exercise default, pressed, hovered, and focused playback buttons. Check event search, category and sample filters, pagination, previous/next, state links, and the Chinese recording field guide.
- Check the B1 and B2 trade-off and benchmark conditions against the original table. Confirm that all four home figures link to their own evidence scope.
- Confirm that the diff leaves original run evidence, reports, history, video bytes, and deployed Pages configuration intact.
