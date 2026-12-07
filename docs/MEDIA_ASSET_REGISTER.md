# Media asset register

All full tracks decoded end-to-end and were checked for per-frame presentation timestamps. Original files from the top-level asset drop are identical to the matching final archive entries. The source and web checksums, archive paths, posters and timeline references are machine-readable in the [media manifest](../data/media/media-manifest.json).

## Current experiment recordings

| Experiment | Run | Render | Camera frames | Web frames | Synchronized events |
| --- | --- | --- | ---: | ---: | ---: |
| ZIF-8 | `ZIF8-A4FC2B49D6794B18` | `c01-console-r2` | 3,799 | 3,823 | 1,042 |
| Stöber | `SIM-E6C6F0DA684F4BE4` | `c01-console-r2` | 6,637 | 6,661 | 1,742 |
| Cross-Material | `CAM-AA4C4CCE39AC4AD3` | `c01-console-r2` | 11,735 | 11,759 | 3,019 |

The main tracks use `Cam_Product_65mm` at 1088 × 782 and 24 fps. The homepage excerpt covers 02:31–02:51 of the Cross-Material main track. The three experiment covers come from their respective main tracks. All three releases reuse the exact c01 camera files and synchronize the new English console capture at 1280 × 800 with 24 frames of Web lead-in.

## Original archive exports

| Run | Camera | Size (bytes) | Frame size | FPS | Frames | Duration (s) | Audio | Source SHA-256 |
| --- | --- | ---: | --- | ---: | ---: | ---: | --- | --- |
| CAM-AA4C4CCE39AC4AD3 | overview | 18,175,804 | 960×600 | 24 | 11,735 | 488.958 | none | `b2c154833a871acc990e2da30b1cf009cd9de161bccb82d10cc9d1684805ff08` |
| CAM-AA4C4CCE39AC4AD3 | overhead | 19,103,066 | 960×600 | 24 | 11,735 | 488.958 | none | `c14dcad918f25d6eec4a43c8fe38043f73ff176997905fb0e08eaa3784938a90` |
| CAM-AA4C4CCE39AC4AD3 | web | 11,351,881 | 960×600 | 24 | 11,759 | 489.958 | none | `9a8a7050222142d25811be93cfed56203a5ae1c5530d1e6d88eab51a64ac597d` |
| SIM-E6C6F0DA684F4BE4 | overview | 9,705,751 | 960×600 | 24 | 6,637 | 276.542 | none | `a2a4c280f689735f4371f49caab49b6bc11c31f96b8f934996528a1aeb3cd6ec` |
| SIM-E6C6F0DA684F4BE4 | overhead | 10,060,805 | 960×600 | 24 | 6,637 | 276.542 | none | `4bec2433c1c7d7a5131a741168a55d031f5bb50d1971ed40ea6a5a1b640e4cc5` |
| SIM-E6C6F0DA684F4BE4 | web | 7,163,217 | 960×600 | 24 | 6,661 | 277.542 | none | `ae35cb28ae6b6f326fc19bbc56b752779d649a5897d65e68a08b37841156cb76` |
| ZIF8-6CFDD94069D84FEF | overview | 21,953,372 | 1152×720 | 20 | 9,627 | 481.350 | none | `1b6c27589c7745bc058e0d2d14487ee992e339d3bed5e526e53360ea9daa3744` |
| ZIF8-6CFDD94069D84FEF | overhead | 22,980,322 | 1152×720 | 20 | 9,627 | 481.350 | none | `5269a6769a98a3d661abc2acda90f635374c63603ce4647d3a78e7a0f13d96ae` |
| CAM-AA4C4CCE39AC4AD3 | overview · hero excerpt | 570,173 | 960×600 | 24 | 480 | 20.000 | none | `fe9747b3329c747014e37dcb004631e54da8e9b6cfbcbe87521db8db7d75fbb0` |

The full tracks use H.264/yuv420p with faststart. The eight full tracks are untouched exports where faststart is already present. A null render ID preserves historical exports whose source uses no standalone render identifier. The derived hero export has its own ID and source time interval.

Selected media total 121.06 MB. The staged site is approximately 135 MB. Video loads on demand and the initial hero displays its WebP poster. One complete set of cross-material tracks is about 49 MB, or roughly 2,000 fully streamed sets at 100 GB of transfer. [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits).

## Showcase v1.1 presentation assets

| UI asset | Provenance | Scope |
| --- | --- | --- |
| `public/posters/showcase-v1.1/zif8-clean.webp` | CLEAN Overview of `CAM-AA4C4CCE39AC4AD3`, at 32.0 s, first member `ZIF8-41E9D10F43994798` | Historical ZIF-8 cover used before the standalone recording. |
| `public/posters/showcase-v1.1/physical-prototype.webp` | Robot camera panel of `ChemClaw_Demo_v7_2x.mp4` at 5.5 s, cropped to remove the surrounding presentation frame | v0.1 physical prototype. [Public demonstration](https://youngcynicx.github.io/en/#chemclaw-demo). |

The two v0.4.1 Web indexes bind the recorded Chinese presentation to the archived execution and corresponding camera frames. The source bundle contains no alternative same-run English capture. Its workbench presentation uses hard-coded Chinese interface labels and a capture command without a locale argument. The Showcase preserves the original videos and exposes an English field guide alongside those tracks.
