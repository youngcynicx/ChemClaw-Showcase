# Local asset audit

Source directory was inventoried before extraction. Sizes are bytes and modification times are UTC+08:00.

| File | Type | Bytes | Modified | SHA-256 | Category |
| --- | --- | ---: | --- | --- | --- |
| `ChemClaw_Harness_v0.3.zip` | ZIP archive | 6,505,605,387 | 2026-12-06T02:34:51.9663210+08:00 | `c16e8f9ed0f2ebb2b797ff7a4bfedd9abf377c49f3eef4d627a7fef0a29aea36` | B · historical engineering and v0.3 evidence |
| `ChemClaw_Harness_v0.4.1_Final_Tool_Gate.zip` | ZIP archive | 198,157,295 | 2026-12-06T02:12:13.5379555+08:00 | `c0ad62bcd29aa36c63510621a81128b4c0f60b4caa786df3b160215f5d83b1ec` | C · final release and tools |
| `ChemClaw_Harness_v0.4.1_Original_20_Gate_Evidence.zip` | ZIP archive | 5,131,175,242 | 2026-12-06T02:31:13.3457234+08:00 | `15b5c61c13bd3ecd266c374a3ac6e0e3ae559419315104bb505b1190430c49db` | B/D · original sealed gate |
| `ChemClaw_v041_68mm_CrossMaterial_Overhead_CLEAN.mp4` | MP4 video | 19,103,066 | 2026-12-06T02:11:32.9642312+08:00 | `c14dcad918f25d6eec4a43c8fe38043f73ff176997905fb0e08eaa3784938a90` | E · overhead recording |
| `ChemClaw_v041_68mm_CrossMaterial_Overview_CLEAN.mp4` | MP4 video | 18,175,804 | 2026-12-06T02:11:33.4000559+08:00 | `b2c154833a871acc990e2da30b1cf009cd9de161bccb82d10cc9d1684805ff08` | E · overview recording |
| `ChemClaw_v041_68mm_CrossMaterial_Timeline.csv` | CSV table | 972,642 | 2026-12-06T02:11:22.8796624+08:00 | `7be9f0fe800d73de6a8fd9972e2b3ed2c3832025f21484ec28dc98e5ccd2a1c6` | F · frame/event table |
| `ChemClaw_v041_68mm_CrossMaterial_Web.mp4` | MP4 video | 11,351,881 | 2026-12-06T02:11:32.7833182+08:00 | `9a8a7050222142d25811be93cfed56203a5ae1c5530d1e6d88eab51a64ac597d` | E · Web recording |
| `ChemClaw_v041_Final_Acceptance_Documents.zip` | ZIP archive | 13,773 | 2026-12-06T02:11:35.2569745+08:00 | `10da28d0dcac248f8e920c6ef5b0ed643aff95f528c29d6effc871649f865402` | D · final release acceptance |
| `ChemClaw-Showcase.zip` | ZIP archive | 85,770 | 2026-12-06T00:52:54.9495338+08:00 | `96eb13685916c0fe29c3d20ee277dd97f0803453ae1b4c6a984b7e353d20bdc4` | A · restored frontend baseline |

## ZIP index

| ZIP | Entries | Inspection |
| --- | ---: | --- |
| ChemClaw-Showcase | 22 | HTML shell, ES modules, CSS, JSON and preview script. |
| Harness v0.3 | 6,824 | Full Grid, Services, Split evidence, development and release verification, anchored CLEAN videos. |
| Final Tool Gate | 670 | Final 68 mm runtime, CAD/MJCF and indexed Stöber/cross-material tracks, confirmation and benchmark reports. |
| Original 20 Gate Evidence | 4,051 | Earlier v0.4.1 release, original sealed evidence, historical recordings and benchmark runs. ZIP hash agrees with final acceptance. |
| Final Acceptance Documents | 6 | Development report, long-tip specification and regression, geometry/envelope documents and acceptance JSON. Acceptance JSON equals the Final Tool Gate copy. |

Complete entry indices (paths, uncompressed/compressed bytes, CRC32) are in the local sibling `.showcase-audit/` directory. Source archives stay in the parent asset directory. The source drop contained one timeline CSV and no standalone Excel workbook.
