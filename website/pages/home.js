import { UI, pick } from '../js/i18n.js';
import {
  renderVisionFixedSVG,
  renderVisionReconfigSVG
} from '../components/diagrams.js';
import { assetUrl } from '../js/paths.js';
import { renderExperimentPoster } from './experiments.js';

export function renderHomePage(ctx) {
  const { lang, data, openRunModal } = ctx;
  const zh = lang === 'zh';
  const t = UI[lang];
  const hero = t.hero;
  const vis = t.vision;
  const pipe = t.pipeline;
  const expSec = t.experimentsSec;
  const capSec = t.capabilitiesSec;
  const evSec = t.evidenceSec;
  const roadSec = t.roadmapSec;
  const featured = data.runs.runs.find(run => run.run_id === data.runs.featured_run_id);
  const clip = data.assets.get(data.runs.hero_asset_id);
  const heroMetrics = [
    [featured.samples_archived, 'Samples archived', '归档样品'],
    [featured.events_count.toLocaleString(), 'Recorded events', '记录事件'],
    [`${featured.audited_trajectories}/${featured.applied_trajectories}`, 'Applied trajectories audited', '已审计的应用轨迹'],
    [featured.handoffs_verified, 'Verified handoffs', '已核验的交接']
  ];

  const html = `
    <!-- 01 — HERO (WHITE EDITORIAL CANVAS + OCTAGONAL SKY-CYAN VIDEO PLAY) -->
    <section class="hero-section band-white">
      <div class="container">
        <div class="hero-top-row">
          <span class="eyebrow eyebrow-blue">${zh ? '化学机器人研究平台' : 'ROBOTICS RESEARCH PLATFORM'}</span>
        </div>

        <div class="grid-12" style="align-items:stretch;">
          <div class="col-6" style="display:flex;flex-direction:column;justify-content:center;">
            <h1 class="h-hero">${hero.title}</h1>
            <p class="hero-desc">${hero.desc}</p>
            <div class="hero-cta-row">
              <a class="btn btn-primary" href="/${lang}/platform" data-link>${hero.ctaPrimary}</a>
              <button class="btn btn-outline" type="button" data-action="open-hero-demo">${hero.ctaSecondary}</button>
            </div>
          </div>

          <div class="col-6">
            <figure class="hero-media-frame">
              <video class="hero-video" src="${assetUrl(clip.src)}" poster="${assetUrl(clip.poster)}"
                     controls muted playsinline preload="none" width="960" height="600" aria-label="${zh ? '跨材料仿真片段' : 'Cross-material simulation excerpt'}"></video>
              <figcaption class="hero-media-caption">
                <div>
                  <div class="hero-media-title">${zh ? '跨材料连续运行' : 'Cross-material campaign'}</div>
                  <div class="hero-media-sub">${featured.run_id} · ${featured.version}</div>
                </div>
                <span class="tag tag-dark">MuJoCo CLEAN · 20 s</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>

    <!-- 02 — RESEARCH VISION (WHITE CANVAS + SAND CALLOUT) -->
    <section class="section band-white" id="sec-vision" style="scroll-margin-top:72px;">
      <div class="container">
        <div class="section-header">
          <div class="section-header-main">
            <span class="section-index">
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M1 0V10M1 5H10" stroke="currentColor" stroke-width="1.2"/></svg>
              ${vis.eyebrow}
            </span>
            <h2 class="h-section">${vis.title}</h2>
          </div>
          <div class="section-header-meta">
            <div class="badge-chain">
              <span class="badge-rect">${zh ? '固定工位' : 'FIXED'}</span>
              <span class="badge-stem"></span>
              <span class="badge-pill is-maroon">${zh ? '自主重构' : 'RECONFIGURABLE'}</span>
            </div>
          </div>
        </div>

        <div class="grid-12">
          <div class="col-4">
            <p class="lead">${vis.lead}</p>
            <div class="vision-callout">
              <div class="vision-callout-label">${vis.ourVisionLabel}</div>
              <p style="margin:0;font-size:13.5px;color:var(--ink);line-height:1.62;">${vis.ourVisionText}</p>
            </div>
          </div>

          <div class="col-8">
            <div class="vision-diagram">
              <div class="vision-col">
                <h3 class="vision-col-title">
                  <span>${vis.fixedTitle}</span>
                  <span class="mono" style="font-size:10px;color:var(--ink-45);">CONVENTIONAL</span>
                </h3>
                <p class="vision-col-meta">${vis.fixedMeta}</p>
                ${renderVisionFixedSVG(lang)}
              </div>
              <div class="vision-col">
                <h3 class="vision-col-title">
                  <span>${vis.reconfigTitle}</span>
                  <span class="mono" style="font-size:10px;color:var(--maroon);">CHEMCLAW</span>
                </h3>
                <p class="vision-col-meta">${vis.reconfigMeta}</p>
                ${renderVisionReconfigSVG(lang)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 03 — HOW IT WORKS (STEEL MIST 100 BAND) -->
    <section class="section band-steel-100" id="sec-pipeline" style="scroll-margin-top:72px;">
      <div class="container">
        <div class="section-header">
          <div class="section-header-main">
            <span class="section-index">
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M1 0V10M1 5H10" stroke="currentColor" stroke-width="1.2"/></svg>
              ${pipe.eyebrow}
            </span>
            <h2 class="h-section">${pipe.title}</h2>
          </div>
          <div class="section-header-meta">
            <a class="link-editorial" href="/${lang}/platform" data-link>${pipe.fullArchLink}</a>
          </div>
        </div>

        <div class="pipeline-grid">
          ${pipe.stages.map(s => `
            <a class="pipeline-step" href="/${lang}${s.href}" data-link>
              <span class="pipeline-num">${s.num}</span>
              <span class="pipeline-verb">${s.verb}</span>
              <h3 class="pipeline-title">${s.title}</h3>
              <p class="pipeline-desc">${s.desc}</p>
              <span class="pipeline-arrow">Platform →</span>
            </a>
          `).join('')}
        </div>

        <div class="pipeline-footnote">
          <span>${pipe.footnote}</span>
          <a class="link-editorial" href="/${lang}/platform#architecture" data-link>${pipe.fullArchLink}</a>
        </div>
      </div>
    </section>

    <!-- 04 — FEATURED EXPERIMENTS (WHITE CANVAS · MECHA INVESTMENT CASE-STUDY HAIRLINE ROWS) -->
    <section class="section band-white" id="sec-experiments" style="scroll-margin-top:72px;">
      <div class="container">
        <div class="section-header">
          <div class="section-header-main">
            <span class="section-index">
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M1 0V10M1 5H10" stroke="currentColor" stroke-width="1.2"/></svg>
              ${expSec.eyebrow}
            </span>
            <h2 class="h-section">${expSec.title}</h2>
          </div>
          <div class="section-header-meta">
            <a class="link-editorial" href="/${lang}/experiments" data-link>${expSec.viewAll}</a>
          </div>
        </div>

        <div class="exp-card-list">
          ${data.experiments.experiments.map((exp, idx) => `
            <article class="exp-card">
              <div class="exp-card-body">
                <div class="exp-card-meta">
                  <span class="mono" style="font-size:11px;color:var(--maroon);font-weight:600;">0${idx + 1}</span>
                  <span class="eyebrow">${exp.campaignTag}</span>
                  <span class="tag tag-sage">${pick(exp.statusBadge, lang)}</span>
                </div>
                <h3 class="exp-card-title">${pick(exp.title, lang)}</h3>
                <p style="margin:0;color:var(--ink-60);max-width:56ch;">${pick(exp.summary, lang)}</p>
                ${exp.sequenceNote ? `<div class="exp-scope-note">${pick(exp.sequenceNote, lang)}</div>` : ''}
                <!-- Mecha Borderless Tabular Metric Rows -->
                <div class="mecha-stat-rows">
                  ${exp.metrics.map(m => `
                    <div class="mecha-stat-row">
                      <span>${pick(m.label, lang)}</span>
                      <strong>${m.value}</strong>
                    </div>
                  `).join('')}
                  <div class="mecha-stat-row">
                    <span>${zh ? '关联运行档案' : 'LINKED RUN ID'}</span>
                    <strong>${exp.primaryRunId}</strong>
                  </div>
                </div>
                <div style="margin-top:8px;display:flex;align-items:center;gap:18px;flex-wrap:wrap;">
                  <a class="link-editorial" href="/${lang}/experiments/${exp.slug}" data-link>${expSec.exploreCta}</a>
                  <button class="btn btn-ghost" type="button" data-open-run="${exp.primaryRunId}">${zh ? '播放录像' : 'Play Run'}</button>
                </div>
              </div>
              ${renderExperimentPoster(data, exp, lang)}
            </article>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- 05 — CORE CAPABILITIES (STEEL MIST 100 BAND) -->
    <section class="section band-steel-100" id="sec-capabilities" style="scroll-margin-top:72px;">
      <div class="container">
        <div class="section-header">
          <div class="section-header-main">
            <span class="section-index">
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M1 0V10M1 5H10" stroke="currentColor" stroke-width="1.2"/></svg>
              ${capSec.eyebrow}
            </span>
            <h2 class="h-section">${capSec.title}</h2>
          </div>
          <div class="section-header-meta">
            <a class="link-editorial" href="/${lang}/capabilities" data-link>${zh ? '全部四大能力专题 →' : 'All 4 Technical Pillars →'}</a>
          </div>
        </div>

        <div class="cap-grid">
          ${capSec.items.map(c => `
            <div class="cap-cell">
              <span class="cap-big-num">${c.num}</span>
              <h3 class="cap-title">${c.title}</h3>
              <p class="cap-desc">${c.desc}</p>
              <div style="margin-top:8px;">
                <a class="link-editorial" href="/${lang}/capabilities#${c.id}" data-link>${capSec.explore}</a>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- 06 — SELECTED EVIDENCE (STEEL MIST 200 BAND — MECHA TEAM/STATS TONE) -->
    <section class="section band-steel-200" id="sec-evidence" style="scroll-margin-top:72px;">
      <div class="container">
        <div class="section-header">
          <div class="section-header-main">
            <span class="section-index">
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M1 0V10M1 5H10" stroke="currentColor" stroke-width="1.2"/></svg>
              ${evSec.eyebrow}
            </span>
            <h2 class="h-section">${evSec.title}</h2>
          </div>
          <div class="section-header-meta">
            <div class="badge-chain">
              <span class="badge-rect">RUN</span>
              <span class="badge-stem"></span>
              <a class="badge-pill" href="/${lang}/evidence/${featured.run_id}" data-link>${featured.run_id}</a>
            </div>
          </div>
        </div>

        <div class="metrics-strip">
          ${heroMetrics.filter(([value]) => value != null).map(([value, en, cn]) => `
            <div class="metric-block">
              <span class="metric-figure">${value}</span>
              <span class="metric-label">${zh ? cn : en}</span>
            </div>
          `).join('')}
        </div>

        <div class="evidence-disclaimer">
          <span>${evSec.disclaimer}</span>
          <a class="link-editorial" href="/${lang}/evidence" data-link>${evSec.cta}</a>
        </div>
      </div>
    </section>

    <!-- 07 — DEVELOPMENT ROADMAP (WARM SAND BAND — MECHA ESSAY SURFACE) -->
    <section class="section band-sand" id="sec-roadmap" style="scroll-margin-top:72px;">
      <div class="container">
        <div class="section-header">
          <div class="section-header-main">
            <span class="section-index">
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M1 0V10M1 5H10" stroke="currentColor" stroke-width="1.2"/></svg>
              ${roadSec.eyebrow}
            </span>
            <h2 class="h-section">${roadSec.title}</h2>
          </div>
          <div class="section-header-meta">
            <a class="link-editorial" href="/${lang}/development" data-link>${roadSec.fullLink}</a>
          </div>
        </div>

        <div class="roadmap-grid">
          ${data.versions.milestones.map(ms => {
            const tagCls = ms.status === 'completed' ? 'tag-sage' : (ms.status === 'planned' ? 'tag-blue' : '');
            return `
              <div class="roadmap-item">
                <div class="roadmap-top">
                  <span class="roadmap-ver">${ms.version}</span>
                  <span class="tag ${tagCls}">${pick(ms.statusLabel, lang)}</span>
                </div>
                <h3 class="roadmap-title">${pick(ms.title, lang)}</h3>
                <p class="roadmap-desc">${pick(ms.summary, lang)}</p>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    </section>
  `;

  function mount(root) {
    const video = root.querySelector('.hero-video');
    root.querySelector('[data-action="open-hero-demo"]').addEventListener('click', () => {
      video.pause();
      openRunModal(featured.run_id);
    });

    root.querySelectorAll('[data-open-run]').forEach(btn => {
      btn.addEventListener('click', () => openRunModal(btn.dataset.openRun));
    });

    return () => video.pause();
  }

  return { html, mount };
}
