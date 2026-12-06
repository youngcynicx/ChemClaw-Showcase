# Showcase v1.1 scope and issue closure

Harness v0.4.1 provides the simulation evidence for Showcase v1.1. The release uses the existing GitHub Pages project URL and route set.

| Priority | Tasks | Delivery |
| --- | --- | --- |
| P0 | 01–03 | Stable contrast across pressed, hover, and focus states. English field guide for the original Chinese Web Feedback recordings. Floating launcher removed. |
| P0 | 04–06 | Shared bilingual 01–06 section index and position-based scroll spy. Search, category and sample filters, paginated event results, keyboard-accessible modal, and full Run ID copy. |
| P1 | 07–11 | Research-led hero, source-linked outcome strip, architectural/cinematic visuals, aligned case covers, two-column roadmap, and noninteractive comparison panels. |
| P1 | 12–13 | Responsive hierarchy and feedback loop. Spatial API demo composes archived table, Dock, mounting, and vial transforms for three hypothetical mount positions. |
| P1 | 14–16 | Three case narratives, a B1/B2 scheduling comparison with resource cost and benchmark conditions, and a physical/digital twin comparison. |
| P1 | 17–18 | Presentation and Research modes share one event stream, per-track indexes, run metrics, and chapters derived from recorded operations. |
| P2 | 19–21 | Bilingual terminology, English Web Feedback guidance, readable diagrams, focus handling, native mobile menu and home index, and a text alternative for the silent hero video. |
| Quality | 22–24 | Substantive static HTML, SEO metadata retained, lazy replay and sample files, viewport, interaction, accessibility, and performance audits. |
| Release | 25 | Build and artifact checks, repository evidence diff, published verification, and existing Pages deployment. |

The new material is distributed across Home, Platform, Experiments, Evidence, and each run player. Existing bookmarks can reach the detailed pages using the same paths.

## Scope limits

- The English field guide accompanies the original Chinese Web Feedback tracks. A separately localized capture requires its own same-run frame-index verification.
- The historical ZIF-8 Grid video retains its original HUD. The clean preview is credited to a different ZIF-8 stage. The historical Web track and stand-alone final-tool ZIF-8 recording are still unavailable in the public archive.
- The physical prototype image is historical hardware documentation. Overhead perception, physical trajectory transfer, and material measurements are still future integration work.

## Local Lighthouse results

Lighthouse 13.7.0 measured the English homepage from the built preview.

| Profile | Performance | Accessibility | Best practices | SEO | LCP |
| --- | ---: | ---: | ---: | ---: | ---: |
| Desktop | 99 | 100 | 100 | 100 | 0.7 s |
| Mobile | 95 | 100 | 100 | 100 | 2.4 s |

The viewport regression also exercised keyboard navigation, replay loading and seeking, copy feedback, event filtering, and rendering with JavaScript disabled.
