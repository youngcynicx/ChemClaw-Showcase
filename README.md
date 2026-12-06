# ChemClaw Showcase

ChemClaw is a reconfigurable platform for autonomous wet-lab experimentation. The showcase presents versioned MuJoCo campaigns, their recordings and corresponding execution evidence in English and Simplified Chinese.

- [Research site](https://youngcynicx.github.io/ChemClaw-Showcase/)
- [Run manifest](data/runs/run-manifest.json)
- [Media manifest](data/media/media-manifest.json)
- [Release checklist](docs/WEBSITE_RELEASE_CHECKLIST.md)

## Preview and verify

Use Node.js 22 or newer. There are no package dependencies.

```powershell
node scripts/preview.mjs 4173 /ChemClaw-Showcase/
```

Open http://127.0.0.1:4173/ChemClaw-Showcase/. The preview server supports MP4 byte ranges and the same project subpath as GitHub Pages. Run `node scripts/build.mjs` and then `node scripts/verify.mjs` for the static release checks.

## Update the archive

Add a run only after checking its source report, run ID and verification status. Record public evidence paths and missing artifacts in the run manifest. Add or update the media entries with the verified source checksum, PTS, frame count, frame rate, poster and timeline. Update the experiment, benchmark and version copy in both languages. Match timeline event IDs and all camera frames to the corresponding source indices. Run the local build and viewport/playback checks before pushing to `main`. GitHub Actions builds localized HTML, checks the payload and publishes the static output.

A new recording export for the same execution gets its own render ID and source link. A new execution gets its own run ID and independent evidence. Historical exports with no source render ID retain a null value. See the [media register](docs/MEDIA_ASSET_REGISTER.md), [render queue](docs/VIDEO_RENDER_QUEUE.md) and [run evidence map](docs/RUN_EVIDENCE_MAP.md).
