import { UI } from '../js/i18n.js';
import { architecture } from '../components/research.js';
import { physicalFoundations, spatialDemo } from '../components/spatialDemo.js';

export function renderPlatformPage({ lang, data }) {
  const t = (en, zh) => lang === 'zh' ? zh : en;
  const { hero, overview, architecture: system, workcell, spatial, compiler, execution, boundary } = data.copy.platform[lang];
  const sections = [
    ['overview', t('System overview', '系统概览'), overview.title],
    ['architecture', t('Closed-loop architecture', '闭环系统架构'), system.title],
    ['workcell', t('Modular workcell', '模块化工作台'), workcell.title],
    ['spatial-api', 'Spatial API', spatial.title],
    ['compiler', t('Protocol compiler', '协议编译器'), compiler.title],
    ['execution', t('Execution infrastructure', '执行基础设施'), execution.title],
    ['real-sim-real', t('Real-to-Sim-to-Real', '虚实闭环边界'), boundary.title]
  ];
  const section = (i, contents) => {
    const [id, label, title] = sections[i];
    return `<section id="${id}" class="platform-copy-section">
      <span class="section-index">0${i + 1} / ${label}</span><h2 class="h-sub">${title}</h2>${contents}</section>`;
  };
  const proof = value => value.split(', ').map(name => `<code>${name}</code>`).join(', ');
  return { html: `
    <section class="page-hero"><div class="container">
      <div class="breadcrumb"><a href="/${lang}/" data-link>CHEMCLAW</a> <span>/</span> <span>01 · ${t('PLATFORM', '平台架构')}</span></div>
      <div class="grid-12 platform-copy-hero">
        <div class="col-8"><span class="eyebrow eyebrow-blue">${hero.eyebrow}</span>
          <h1 class="h-section">${hero.title}</h1><p class="lead">${hero.lead}</p></div>
        <div class="col-4"><div class="depth-toggle" role="group" aria-label="${t('Reading depth', '阅读深度')}">
          <button class="depth-btn active" data-depth="overview">${UI[lang].common.overview}</button>
          <button class="depth-btn" data-depth="technical">${UI[lang].common.technical}</button>
        </div></div>
      </div>
    </div></section>
    <nav class="sticky-subnav" aria-label="${t('Platform sections', '平台章节')}">
      <div class="container sticky-subnav-inner">${sections.map(([id, label], i) =>
        `<a class="subnav-pill" href="#${id}">0${i + 1} ${label}</a>`).join('')}</div>
    </nav>
    <div class="container section">
      ${section(0, `<div class="grid-12">
        <div class="col-6"><p>${overview.body}</p>
          <div class="tech-only platform-inset" style="display:none;">
            <div>ROBOT_MODEL: Dual Franka Research 3 (7-DoF × 2)</div>
            <div>WORKCELL: Modular Dock interfaces</div>
            <div>ARCHIVED LAYOUTS: Grid · Services · Split · shared_v041</div>
          </div>
        </div>
        <div class="col-6 table-wrap"><table class="data-table">
          <thead><tr><th>${t('Subsystem', '子系统')}</th><th>${t('Design role', '设计职责')}</th></tr></thead>
          <tbody>${overview.rows.map(([name, role]) => `<tr><th scope="row">${name}</th><td>${role}</td></tr>`).join('')}</tbody>
        </table></div>
      </div>`)}
      ${section(1, `<p>${system.body}</p>${architecture(lang, system)}`)}
      ${section(2, `<p>${workcell.intro}</p><div class="grid-12">
        ${workcell.cards.map(([tag, title, body]) => `<article class="col-4 panel-card">
          <span class="tag tag-blue">${tag}</span><h3>${title}</h3><p>${body}</p></article>`).join('')}
      </div>`)}
      ${section(3, `<p>${spatial.intro}</p>${spatialDemo(data.research.spatial, lang, spatial)}`)}
      ${section(4, `<p>${compiler.body}</p>`)}
      ${section(5, `<p>${execution.intro}</p><div class="table-wrap"><table class="data-table">
        <thead><tr><th>${t('Layer', '层级')}</th><th>${t('Core responsibility', '核心职责')}</th><th>${t('Traceable outputs', '可追溯产出')}</th></tr></thead>
        <tbody>${execution.rows.map(([name, role, file]) => `<tr><th scope="row">${name}</th><td>${role}</td><td>${proof(file)}</td></tr>`).join('')}</tbody>
      </table></div>`)}
      ${physicalFoundations(data, lang)}
      ${section(6, `<div class="grid-12">${boundary.cards.map(([tag, title, points], i) => `
        <article class="col-6 panel-card"><span class="tag ${i ? 'tag-blue' : 'tag-sage'}">${tag}</span>
          <h3>${title}</h3><ul>${points.map(point => `<li>${point}</li>`).join('')}</ul></article>`).join('')}</div>`)}
      <div class="related-band">
        <span class="eyebrow">${UI[lang].common.relatedResearch}</span>
        <div class="related-grid">
          <a class="related-card" href="/${lang}/experiments/cross-material" data-link>${t('Cross-material campaign', '跨材料连续实验')} <span>→</span></a>
          <a class="related-card" href="/${lang}/capabilities#reconstruction" data-link>${t('Workspace reconstruction', '工作空间自主重构')} <span>→</span></a>
          <a class="related-card" href="/${lang}/evidence" data-link>${t('Layout comparison and motion audits', '布局对照与轨迹审计档案')} <span>→</span></a>
        </div>
      </div>
    </div>` };
}
