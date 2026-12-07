import { assetUrl } from '../js/paths.js';
import { architecture, homeSections } from '../components/research.js';
import { renderVisionFixedSVG, renderVisionReconfigSVG } from '../components/diagrams.js';
import { renderInquiry } from '../components/inquiry.js';
import { renderExperimentPoster } from './experiments.js';

export function renderHomePage({ lang, data }) {
  const t = (en, cn) => lang === 'zh' ? cn : en;
  const { hero, vision, pipeline, experiments, capabilities, evidence, roadmap } = data.copy.home[lang];
  const featuredId = data.runs.featured_run_id;
  const film = data.assets.get(data.runs.hero_asset_id);
  const evidencePath = `/${lang}/evidence/${featuredId}`;
  const [explore, replay] = hero.buttons;
  const capabilityIds = ['reconstruction', 'scheduling', 'kinematics', 'traceability'];
  const section = (index, title, content, className = '') => {
    const [id, en, cn] = homeSections[index];
    return `<section class="research-section ${className}" id="${id}"><div class="container">
      <header class="research-section-head"><p class="eyebrow eyebrow-blue">0${index + 1} / ${t(en, cn)}</p><h2 class="h-section">${title}</h2></header>
      ${content}</div></section>`;
  };
  const indexLinks = homeSections.map(([id, en, cn], i) =>
    `<a href="#${id}" data-toc-target="${id}"><span>0${i + 1}</span>${t(en, cn)}</a>`).join('');
  const pillars = cards => `<div class="copy-pillars">${cards.map(([title, body]) => `<article><h3>${title}</h3><p>${body}</p></article>`).join('')}</div>`;

  return { html: `
    <section class="research-hero">
      <div class="container research-hero-grid">
        <div class="research-hero-copy">
          <p class="eyebrow eyebrow-blue">${hero.eyebrow}</p>
          <h1>${lang === 'zh' ? hero.title.replace('成为可编程系统', '<wbr><span class="hero-title-phrase">成为可编程系统</span>') : hero.title}</h1>
          <p class="research-definition">${hero.subtitle}</p>
          <p class="research-lead">${hero.body}</p>
          <div class="research-actions">
            <a class="btn btn-primary" href="/${lang}/platform" data-link>${explore} <span aria-hidden="true">→</span></a>
            <a class="btn btn-outline" href="${evidencePath}" data-link data-open-run="${featuredId}"><span aria-hidden="true">▶</span> ${replay}</a>
          </div>
        </div>
        <figure class="research-film">
          <video class="hero-video" src="${assetUrl(film.src)}" poster="${assetUrl(film.poster)}" controls muted playsinline preload="none"
            width="${film.resolution[0]}" height="${film.resolution[1]}" aria-label="${t('MuJoCo cross-material run excerpt', 'MuJoCo 跨材料运行片段')}" aria-describedby="hero-video-description"></video>
          <figcaption id="hero-video-description"><div><strong>${hero.filmTitle}</strong><span>${hero.filmDesc}</span></div>
            <span class="mono film-tag">${hero.filmBadge}</span></figcaption>
        </figure>
      </div>
      <div class="container outcome-strip">
        <p class="eyebrow">${hero.scopeLabel}</p>
        <div class="outcome-grid">${hero.outcomes.map(([number, label, explanation], i) => `
          <a href="${i === 0 ? `/${lang}/evidence#benchmarks` : evidencePath}" data-link><strong>${number}</strong><span>${label}</span><small>${explanation}</small></a>`).join('')}</div>
      </div>
    </section>
    <nav class="home-index" aria-label="${t('Home sections', '首页章节')}">
      <div class="container home-index-links">${indexLinks}</div>
      <details class="home-index-mobile"><summary>${t('On this page', '本页目录')}</summary><div>${indexLinks}</div></details>
    </nav>
    ${section(0, vision.title, `
      ${vision.body.map(body => `<p class="research-lead section-lead">${body}</p>`).join('')}
      <div class="vision-pair">${vision.comparison.map(([name, points], i) => `
        <figure><figcaption><h3>${name}</h3><ul>${points.map(point => `<li>${point}</li>`).join('')}</ul></figcaption>
          ${i === 0 ? renderVisionFixedSVG(lang) : renderVisionReconfigSVG(lang)}</figure>`).join('')}</div>`)}
    ${section(1, pipeline.title, `
      <p class="research-lead section-lead">${pipeline.intro}</p>
      ${architecture(lang, pipeline, true)}
      ${pillars(pipeline.reasons)}
      <a class="link-editorial" href="/${lang}/platform#architecture" data-link>${pipeline.cta}</a>`, 'band-steel-100')}
    ${section(2, experiments.title, `
      <p class="research-lead section-lead">${experiments.intro}</p>
      <div class="research-cases">${data.experiments.experiments.map((exp, i) => {
        const study = experiments.cases[i];
        return `<article class="research-case">
          ${renderExperimentPoster(data, exp, lang)}
          <div class="research-case-copy"><p class="eyebrow eyebrow-blue">${study.category}</p><h3>${study.title}</h3>
            <p>${study.workflow}</p><p>${study.question}</p>
            <div class="research-actions">
              <a class="link-editorial" href="/${lang}/experiments/${exp.slug}" data-link>${t('Read case study', '阅读研究案例')} →</a>
              <a class="btn btn-outline run-play" href="/${lang}/evidence/${exp.primaryRunId}" data-link data-open-run="${exp.primaryRunId}"><span aria-hidden="true">▶</span> ${t('Play run', '播放运行')}</a>
            </div>
          </div>
        </article>`;
      }).join('')}</div>`)}
    ${section(3, capabilities.title, `
      <div class="research-capabilities">${capabilities.cards.map(([title, body], i) => `
        <article><h3>${title}</h3><p>${body}</p><a class="link-editorial" href="/${lang}/capabilities#${capabilityIds[i]}" data-link>${t('Explore capability', '查看能力')} →</a></article>`).join('')}</div>`)}
    ${section(4, evidence.title, `
      <p class="research-lead section-lead">${evidence.body}</p>
      ${pillars(evidence.pillars)}
      <p class="exp-scope-note">${evidence.scope}</p>
      <a class="link-editorial" href="${evidencePath}" data-link>${evidence.cta}</a>`, 'band-steel-200')}
    ${section(5, roadmap.title, `
      <div class="roadmap-grid research-roadmap">${data.versions.milestones.map((ms, i) => `
        <article class="roadmap-item"><p class="eyebrow">${ms.status === 'planned' ? t('Next', '下一阶段') : `Harness ${ms.version}`}</p>
          <h3 class="roadmap-title">${roadmap.cards[i][0]}</h3><p>${roadmap.cards[i][1]}</p></article>`).join('')}</div>
      <a class="link-editorial" href="/${lang}/development" data-link>${roadmap.cta}</a>`, 'band-sand')}
    <section class="research-section research-resources"><div class="container">
      <h2 class="h-section">${t('Resources and related research', '资源与相关研究')}</h2>
      <div class="research-actions"><a class="link-editorial" href="/${lang}/resources" data-link>${t('Project resources', '项目资源')} →</a>
        <a class="link-editorial" href="/${lang}/platform#physical-foundations" data-link>${t('Physical prototype and digital twin', '实机原型与数字孪生')} →</a>
        <a class="link-editorial" href="${data.project.links.github}">GitHub ↗</a></div>
    </div></section>
    ${renderInquiry(lang)}
  ` };
}
