import { UI, pick } from './i18n.js';
import { renderSidebarCADSVG } from '../components/diagrams.js';

const brand = lang => `<a class="brand-wordmark" href="/${lang}/" aria-label="${lang === 'zh' ? 'ChemClaw 首页' : 'ChemClaw home'}">
  <span class="brand-glyph" aria-hidden="true"></span><span>CHEMCLAW</span></a>`;

function sectionLinks(lang, section, sub) {
  const zh = lang === 'zh';
  const topics = {
    platform: [['overview','System overview','系统概览'],['architecture','System architecture','系统架构'],['workcell','Modular workcell','模块化工作台'],
      ['spatial-api','Spatial API','Spatial API'],['compiler','Protocol compiler','协议编译器'],['execution','Execution infrastructure','执行基础设施'],
      ['physical-foundations','Physical foundations','实机基础'],['real-sim-real','Physical integration','实机集成']],
    capabilities: [['reconstruction','Workspace reconstruction','工作空间重构'],['scheduling','Adaptive scheduling','自适应调度'],
      ['kinematics','Motion planning','运动规划'],['traceability','Traceability','执行追溯']],
    resources: [['publications','Project and publications','项目与论文'],['documentation','Technical resources','技术资料'],['glossary','Glossary','术语']],
    evidence: sub ? [] : [['run-archives','Run archive','运行档案'],['benchmarks','Benchmarks','基准']]
  };
  if (section === 'experiments') return [
    ['zif8','ZIF-8 layout study','ZIF-8 布局验证'],['stober','Stöber SiO₂','Stöber SiO₂'],
    ['cross-material','Cross-material campaign','跨材料运行']
  ].map(([id,en,cn],i) => `<a class="sidebar-toc-item ${sub === id ? 'active' : ''}" href="/${lang}/experiments/${id}/"${sub === id ? ' aria-current="page"' : ''}>
      <span class="toc-num">0${i+1}</span><span>${zh ? cn : en}</span></a>`).join('');

  if (topics[section]?.length) return topics[section].map(([id,en,cn],i) => `
    <a class="sidebar-toc-item" href="#${id}" data-toc-target="${id}">
      <span class="toc-num">0${i+1}</span><span>${zh ? cn : en}</span></a>`).join('');
  return UI[lang].nav.map(item => `<a class="sidebar-toc-item ${item.id === section ? 'active' : ''}"
    href="/${lang}/${item.id}/"${item.id === section ? ' aria-current="page"' : ''}><span>${item.label}</span></a>`).join('');
}

export function renderShell(lang, route, data) {
  const zh = lang === 'zh';
  const t = (en, cn) => zh ? cn : en;
  const [section = '', sub] = route.split('/');
  const links = (cls) => UI[lang].nav.map(item => `<a class="${cls} ${item.id === section ? 'active' : ''}" href="/${lang}/${item.id}/"${item.id === section ? ' aria-current="page"' : ''}>${item.label}</a>`).join('');
  const { project, research } = data;
  return {
    sidebar: section && section !== '404' ? `
      <div class="sidebar-top">${brand(lang)}
        <p class="sidebar-sub">${t('Experimental robotics','实验机器人研究')}</p>
        <div class="sidebar-cad-frame">${renderSidebarCADSVG(lang)}</div>
      </div>
      <nav class="sidebar-toc" aria-label="${t('Page index','页面目录')}"><p class="sidebar-toc-head">${t('Page index','页面目录')}</p>
        <div class="sidebar-toc-list">${sectionLinks(lang,section,sub)}</div></nav>
      <div class="sidebar-meta-foot"><span>SHOWCASE ${research.showcase_version}</span></div>` : '',
    header: `<div class="header-inner">
      <div class="header-wordmark">${brand(lang)}</div>
      <nav class="segmented-nav" aria-label="${t('Primary navigation','主导航')}">${links('seg-link')}</nav>
      <div class="header-right-bar">
        <nav class="lang-switch" aria-label="${t('Language','语言')}">
          ${['en','zh'].map(code => `<a class="lang-btn ${code === lang ? 'active' : ''}" lang="${code}" data-switch-lang="${code}"
             href="/${code}/${route && route !== '404' ? route + '/' : ''}"${code === lang ? ' aria-current="page"' : ''}>${code === 'en' ? 'EN' : '中文'}</a>`).join('')}
        </nav>
        <details class="mobile-menu" id="mobile-menu">
          <summary class="mobile-menu-btn" id="mobile-menu-toggle" aria-expanded="false" aria-controls="mobile-drawer">
            <span class="menu-open-label">${t('Menu','菜单')}</span><span class="menu-close-label">${t('Close','关闭')}</span></summary>
          <nav class="mobile-drawer" id="mobile-drawer" aria-label="${t('Mobile navigation','移动导航')}">${links('mobile-drawer-link')}</nav>
        </details>
      </div>
    </div>`,
    footer: `<div class="container">
      <div class="footer-grid">
        <div>${brand(lang)}<p>${pick(project.tagline,lang)}</p></div>
        <div><p class="footer-col-title">${t('Explore','浏览')}</p><ul class="footer-links">
          <li><a href="/${lang}/platform/">${t('Platform','平台架构')}</a></li><li><a href="/${lang}/experiments/">${t('Experiments','实验展示')}</a></li>
          <li><a href="/${lang}/evidence/">${t('Run archive','运行档案')}</a></li></ul></div>
        <div><p class="footer-col-title">${t('Resources','资源')}</p><ul class="footer-links">
          <li><a href="${project.links.github}" target="_blank" rel="noopener noreferrer">GitHub ↗</a></li>
          <li><a href="/${lang}/resources/#documentation">${t('Technical resources','技术资料')}</a></li>
          <li><a href="${project.links.researcher}">${t('Researcher profile','研究者主页')} ↗</a></li></ul></div>
        <div><p class="footer-col-title">${t('Versions','版本')}</p><ul class="footer-links">
          <li>Showcase ${research.showcase_version}</li><li>Harness ${project.currentVersion} · ${t('Simulation archive','仿真档案')}</li></ul></div>
      </div>
      <div class="footer-bottom"><span>© ${project.year} ChemClaw</span><span>${pick(project.status,lang)}</span></div>
    </div>`,
    modal: `<dialog id="run-modal" class="replay-dialog" aria-labelledby="run-modal-title">
      <div class="modal-header"><div class="modal-header-left"><span class="modal-badge">${t('Simulation archive','仿真档案')}</span>
        <h2 id="run-modal-title">${t('Run replay','运行回放')}</h2></div>
        <button class="modal-close-btn" type="button" id="run-modal-close" autofocus>${t('Close','关闭')} <span aria-hidden="true">×</span></button>
      </div><div id="run-modal-body"></div>
    </dialog>`
  };
}
