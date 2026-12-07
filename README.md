# ChemClaw Showcase v1.1

ChemClaw is a reconfigurable robotic infrastructure research project for autonomous laboratory experimentation. ChemClaw Harness is the execution system documented in the Showcase. The simulation evidence on this site includes the Harness v0.4.1 final acceptance archive.

- [English site](https://youngcynicx.github.io/ChemClaw-Showcase/en/)
- [中文网站](https://youngcynicx.github.io/ChemClaw-Showcase/zh/)
- [Run manifest](data/runs/run-manifest.json) and [media manifest](data/media/media-manifest.json)
- [v1.1 scope](docs/SHOWCASE_V1_1.md) and [release checklist](docs/WEBSITE_RELEASE_CHECKLIST.md)

## Preview and verify

Use Node.js 22 or newer. The production build has no package dependencies.

```powershell
node scripts/preview.mjs 4173 /ChemClaw-Showcase/
node scripts/build.mjs
node scripts/verify.mjs
```

Open http://127.0.0.1:4173/ChemClaw-Showcase/. The preview server serves MP4 byte ranges. The build writes bilingual content, routes, and metadata to `_site/`. ES modules progressively enable the Run Viewer, mobile navigation enhancements, Spatial API demo, and evidence filters.

## Use the Run Viewer

**Presentation** shows a single recording, verified run totals, and chapter jumps. **Research** adds camera selection, synchronized playback, search, event categories, sample filters, and per-run evidence links. Chapter buttons resolve to recorded event indices. The featured runs use the English workbench console recording. Archived Chinese Web Feedback recordings include an English field guide.

## Update the archive

Match every new run to its source report, ID, and verification status. Add the public artifact paths in the run manifest and register every media asset with its checksum, PTS, resolution, frame rate, poster, and timeline. Use a new render ID for a new export of the same execution and a new run ID for a new execution. Match event IDs and track frames against all source indices. Update the bilingual case study, benchmarks, and version notes as applicable. Verify the build and interaction checks before pushing to `main`, which triggers the existing GitHub Pages workflow.

Read the [media register](docs/MEDIA_ASSET_REGISTER.md), [render queue](docs/VIDEO_RENDER_QUEUE.md), and [run evidence map](docs/RUN_EVIDENCE_MAP.md) for provenance and release boundaries.
