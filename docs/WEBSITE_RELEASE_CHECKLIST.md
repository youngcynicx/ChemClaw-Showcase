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
