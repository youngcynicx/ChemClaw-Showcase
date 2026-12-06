# Run evidence map

| Run | Source and metric scope | Public proof |
| --- | --- | --- |
| CAM-AA4C4CCE39AC4AD3 | Final Tool Gate `evidence/long-tip-final/cross-material`, acceptance `sequence` and `recordings.cross_material` | 18+18+4 sample archives, 3,019 group events, 298+545+83 applied/audited trajectories. Three synchronized videos and indices, all member sample and inventory CSVs, report and audit extract. |
| SIM-E6C6F0DA684F4BE4 | Final Tool Gate `evidence/long-tip-final/full-stober`, acceptance `stober` and `recordings.stober` | 18 samples, 1,742 events, 523/523 applied trajectory checks. Three videos and indices, sample/inventory CSVs, report and audit extract. |
| ZIF8-6CFDD94069D84FEF | v0.3 release `evidence/integration-full/runs`, development report and release-verification | 18 samples, 1,291 events, 386/386 audited paths, 10 rejected candidates. Two matched videos, archived video index and event subset, sample and inventory CSV, audit summary. Web capture unavailable. |
| ZIF8-A4FC2B49D6794B18 | Final Tool Gate `evidence/long-tip-final/full-zif8` | 18 archives, 1,042 events and 308/308 audited paths. Standalone final-tool evidence with no matched recording. |
| CAM-3C1FF458080742C1 | Final Tool Gate `evidence/task00/v04-acceptance-replayed.json` | Historical v0.4 report/audit extract. 40 samples, 3,022 events, 912/912 audited trajectories. No verified public media pair attached. |

Recordings and the four original latest-release index files per run retain their archive bytes. The public event JSONL selects event identity, kind, revision, time and status fields from the source stream. Large changesets, trajectory arrays and runtime caches remain in the source archive. The cross-material timeline maps member-start/member-end presentation labels to the matching original event sequence and source event ID. Sample and inventory links keep separate original per-run CSVs when the source is a campaign group.
