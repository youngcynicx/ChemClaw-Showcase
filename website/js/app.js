import { UI, pick } from './i18n.js';
import { renderHomePage } from '../pages/home.js';
import { renderPlatformPage } from '../pages/platform.js';
import { renderExperimentsOverview, renderExperimentDetail } from '../pages/experiments.js';
import { renderCapabilitiesPage } from '../pages/capabilities.js';
import { renderEvidencePortal, renderRunDetailPage } from '../pages/evidence.js';
import { renderDevelopmentPage } from '../pages/development.js';
import { renderResourcesPage } from '../pages/resources.js';
import { mountRunViewer } from '../components/runViewer.js';
import { renderSidebarCADSVG } from '../components/diagrams.js';
import { assetUrl, readJson, routeUrl, siteRoot } from './paths.js';

const favicon = document.querySelector('link[rel="icon"]');
if (favicon) favicon.href = assetUrl('public/assets/favicon.svg');

const state = {
  lang: 'en',
  data: null,
  cleanupPage: null,
  cleanupModal: null,
  scrollObserver: null
};

async function loadAllData() {
  const [project, experiments, runs, benchmarks, versions, media, routes] = await Promise.all([
    'project.json', 'experiments/experiments.json', 'runs/run-manifest.json',
    'benchmarks/benchmarks.json', 'versions/versions.json', 'media/media-manifest.json', 'routes.json'
  ].map(path => readJson(`data/${path}`)));
  return { project, experiments, runs, benchmarks, versions, routes, assets: new Map(media.assets.map(a => [a.asset_id, a])) };
}

function parseRoute() {
  const pathname = window.location.pathname.slice(siteRoot.pathname.length).replace(/(^|\/)index\.html$/, '');
  const parts = pathname.split('/').filter(Boolean);
  const lang = ['en', 'zh'].includes(parts[0]) ? parts.shift() : 'en';
  const section = parts[0] || '';
  const sub = parts[1] || '';
  return { lang, section, sub, hash: window.location.hash, extra: parts.length > 2 };
}

function navigate(path) {
  if (path === window.location.pathname + window.location.hash) return;
  history.pushState(null, '', path);
  renderApp();
  if (!path.includes('#')) {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
}

function getSidebarTOC(lang, section, sub) {
  const zh = lang === 'zh';
  if (!section) {
    return {
      heading: zh ? '首页索引' : 'RESEARCH INDEX',
      items: [
        { num: '01', label: zh ? '愿景与挑战' : 'Research Vision', href: '#sec-vision', id: 'sec-vision' },
        { num: '02', label: zh ? '协议到执行' : 'Protocol-to-Execution', href: '#sec-pipeline', id: 'sec-pipeline' },
        { num: '03', label: zh ? '代表性实验' : 'Featured Experiments', href: '#sec-experiments', id: 'sec-experiments' },
        { num: '04', label: zh ? '四大核心能力' : 'Core Capabilities', href: '#sec-capabilities', id: 'sec-capabilities' },
        { num: '05', label: zh ? '工程验证证据' : 'Selected Evidence', href: '#sec-evidence', id: 'sec-evidence' },
        { num: '06', label: zh ? '研究演进路线' : 'Development Roadmap', href: '#sec-roadmap', id: 'sec-roadmap' }
      ]
    };
  }
  if (section === 'experiments') {
    return {
      heading: zh ? '实验任务列表' : 'CAMPAIGNS',
      items: [
        { num: '01', label: 'ZIF-8 Synthesis', href: `/${lang}/experiments/zif8`, active: sub === 'zif8', link: true },
        { num: '02', label: 'Stöber SiO₂', href: `/${lang}/experiments/stober`, active: sub === 'stober', link: true },
        { num: '03', label: zh ? '跨材料连续任务' : 'Cross-Material', href: `/${lang}/experiments/cross-material`, active: sub === 'cross-material', link: true }
      ]
    };
  }
  if (section === 'platform') {
    return {
      heading: zh ? '平台架构章节' : 'PLATFORM STACK',
      items: [
        { num: '01', label: zh ? '系统全景' : 'System Overview', href: '#overview', id: 'overview' },
        { num: '02', label: zh ? '闭环架构' : 'Closed-Loop Arch', href: '#architecture', id: 'architecture' },
        { num: '03', label: zh ? '模块化工作台' : 'Modular Workcell', href: '#workcell', id: 'workcell' },
        { num: '04', label: 'Spatial API', href: '#spatial-api', id: 'spatial-api' },
        { num: '05', label: zh ? '协议编译器' : 'Protocol Compiler', href: '#compiler', id: 'compiler' },
        { num: '06', label: 'Real–Sim–Real', href: '#real-sim-real', id: 'real-sim-real' }
      ]
    };
  }
  if (section === 'capabilities') {
    return {
      heading: zh ? '核心能力支柱' : 'CAPABILITY PILLARS',
      items: [
        { num: '01', label: zh ? '空间自主重构' : 'Workspace Recon', href: '#reconstruction', id: 'reconstruction' },
        { num: '02', label: zh ? '自适应调度' : 'Adaptive Scheduling', href: '#scheduling', id: 'scheduling' },
        { num: '03', label: zh ? '运动学规划' : 'Kinematics & Motion', href: '#kinematics', id: 'kinematics' },
        { num: '04', label: zh ? '过程可追溯性' : 'Traceability', href: '#traceability', id: 'traceability' }
      ]
    };
  }
  return {
    heading: zh ? '站点导航' : 'PORTAL SECTIONS',
    items: UI[lang].nav.map(n => ({
      num: n.num,
      label: n.label,
      href: `/${lang}/${n.id}`,
      active: section === n.id,
      link: true
    }))
  };
}

function renderSidebar(lang, section, sub) {
  const sidebar = document.getElementById('portal-sidebar');
  if (!sidebar) return;
  const zh = lang === 'zh';
  const toc = getSidebarTOC(lang, section, sub);

  sidebar.innerHTML = `
    <div class="sidebar-top">
      <a class="brand-wordmark" href="/${lang}/" data-link aria-label="ChemClaw Home">
        <span class="brand-glyph" aria-hidden="true"></span>
        <span>CHEMCLAW</span>
      </a>
      <div class="sidebar-sub">
        ${zh ? '自主湿实验机器人研究平台<br/>科研展示与仿真档案' : 'AUTONOMOUS WET-LAB ROBOTICS<br/>RESEARCH & SIMULATION ARCHIVE'}
      </div>
      <div class="sidebar-cad-frame">
        ${renderSidebarCADSVG()}
      </div>
    </div>

    <div class="sidebar-toc">
      <div class="sidebar-toc-head">
        <svg width="11" height="12" viewBox="0 0 11 12" fill="none" aria-hidden="true">
          <path d="M1 0V12M1 6H11" stroke="currentColor" stroke-width="1.2"/>
        </svg>
        <span>${toc.heading}</span>
      </div>
      <div class="sidebar-toc-list">
        ${toc.items.map((item, idx) => `
          <a class="sidebar-toc-item ${item.active || (!item.link && idx === 0) ? 'active' : ''}"
             href="${item.href}"
             ${item.link ? 'data-link' : ''}
             ${item.id ? `data-toc-target="${item.id}"` : ''}>
            <span class="toc-num">${item.num}</span>
            <span>${item.label}</span>
          </a>
        `).join('')}
      </div>
    </div>

    <div class="sidebar-meta-foot">
      <span>MUJOCO · v0.4.1</span>
      <span>2026</span>
    </div>
  `;
}

function setupScrollSpy() {
  if (state.scrollObserver) {
    state.scrollObserver.disconnect();
    state.scrollObserver = null;
  }
  const tocLinks = [...document.querySelectorAll('[data-toc-target]')];
  if (!tocLinks.length) return;

  const targets = tocLinks
    .map(a => document.getElementById(a.dataset.tocTarget))
    .filter(Boolean);
  if (!targets.length) return;

  state.scrollObserver = new IntersectionObserver((entries) => {
    const visible = entries.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
    if (!visible.length) return;
    const id = visible[0].target.id;
    tocLinks.forEach(a => a.classList.toggle('active', a.dataset.tocTarget === id));
  }, { rootMargin: '-18% 0px -65% 0px', threshold: 0.01 });

  targets.forEach(el => state.scrollObserver.observe(el));
}

function renderHeader(lang, activeSection) {
  const t = UI[lang];
  const zh = lang === 'zh';
  const header = document.getElementById('site-header');
  const drawer = document.getElementById('mobile-drawer');

  header.innerHTML = `
    <div class="header-inner">
      <a class="brand-wordmark header-mobile-brand" href="/${lang}/" data-link style="font-size:16px;">
        <span class="brand-glyph" aria-hidden="true"></span>
        <span>CHEMCLAW</span>
      </a>

      <div class="header-status-strip">
        <span class="status-dot" aria-hidden="true"></span>
        <span>${zh ? 'v0.4.1 仿真档案' : 'v0.4.1 ARCHIVE'}</span>
      </div>

      <div class="header-right-bar">
        <nav class="segmented-nav" aria-label="Primary Navigation">
          ${t.nav.map(item => `
            <a class="seg-link ${activeSection === item.id ? 'active' : ''}" href="/${lang}/${item.id}" data-link>
              <span class="seg-num">${item.num}</span>
              <span>${item.label}</span>
            </a>
          `).join('')}
        </nav>

        <div class="lang-switch" role="group" aria-label="Language Switcher">
          <button class="lang-btn ${lang === 'en' ? 'active' : ''}" type="button" data-switch-lang="en">EN</button>
          <button class="lang-btn ${lang === 'zh' ? 'active' : ''}" type="button" data-switch-lang="zh">中文</button>
        </div>

        <button class="mobile-menu-btn" type="button" id="mobile-menu-toggle" aria-expanded="false" aria-controls="mobile-drawer">${zh ? '菜单' : 'Menu'}</button>
      </div>
    </div>
  `;

  drawer.innerHTML = `
    <nav aria-label="Mobile Navigation">
      ${t.nav.map(item => `
        <a class="mobile-drawer-link ${activeSection === item.id ? 'active' : ''}" href="/${lang}/${item.id}" data-link>
          <span class="mono" style="color:var(--maroon);">${item.num}</span>
          <span>${item.label}</span>
        </a>
      `).join('')}
    </nav>
  `;

  // Update floating Maroon CTA copy
  const flLabel = document.getElementById('floating-cta-label');
  const flKicker = document.getElementById('floating-cta-kicker');
  if (flLabel) flLabel.textContent = zh ? '启动运行档案播放器' : 'Launch Run Viewer';
  if (flKicker) flKicker.textContent = zh ? 'v0.4.1 · 同步多视角' : 'v0.4.1 · SYNC ARCHIVE';

  header.querySelectorAll('[data-switch-lang]').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetLang = btn.dataset.switchLang;
      if (targetLang === state.lang) return;
      const { section, sub, hash } = parseRoute();
      const rest = [section, sub].filter(Boolean).join('/');
      navigate(routeUrl(`/${targetLang}/${rest}${hash || ''}`));
    });
  });

  const menuBtn = header.querySelector('#mobile-menu-toggle');
  menuBtn?.addEventListener('click', () => {
    const open = drawer.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
}

function renderFooter(lang) {
  const t = UI[lang];
  const p = state.data.project;
  const zh = lang === 'zh';
  const footer = document.getElementById('site-footer');

  footer.innerHTML = `
    <div class="container">
      <div class="footer-grid">
        <div>
          <div class="badge-chain" style="margin-bottom:16px;">
            <span class="badge-rect">CHEMCLAW</span>
            <span class="badge-stem"></span>
            <span class="badge-pill is-maroon">${p.currentVersion} ARCHIVE</span>
          </div>
          <p style="margin:0;font-size:14px;color:var(--ink);font-weight:500;">${pick(p.tagline, lang)}</p>
          <p class="footer-motto">${pick(p.motto, lang)}</p>
        </div>

        <div>
          <h3 class="footer-col-title">${t.footer.navTitle}</h3>
          <ul class="footer-links">
            ${t.nav.map(n => `<li><a href="/${lang}/${n.id}" data-link style="white-space:nowrap;">${n.num} ${n.label}</a></li>`).join('')}
          </ul>
        </div>

        <div>
          <h3 class="footer-col-title">${t.footer.resTitle}</h3>
          <ul class="footer-links">
            ${p.links.github ? `<li><a href="${p.links.github}" target="_blank" rel="noreferrer">GitHub ↗</a></li>` : ''}
            <li><a href="/${lang}/resources" data-link>${zh ? '论文与预印本' : 'Publications'}</a></li>
            <li><a href="/${lang}/resources#documentation" data-link>${zh ? '技术文档' : 'Documentation'}</a></li>
            <li><a href="/${lang}/resources#glossary" data-link>${zh ? '双语术语表' : 'Glossary'}</a></li>
          </ul>
        </div>

        <div>
          <h3 class="footer-col-title">${t.footer.contactTitle}</h3>
          <ul class="footer-links">
            <li><a href="${p.links.researcher}">Yu Zhao · ${zh ? '研究主页' : 'Research profile'} ↗</a></li>
            <li><span class="mono" style="font-size:10.5px;color:var(--ink-45);white-space:nowrap;">${p.currentVersion} · ${p.year}</span></li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <span>© ${p.year} CHEMCLAW RESEARCH PORTAL</span>
        <span>${t.footer.statusPrefix} ${pick(p.status, lang)}</span>
      </div>
    </div>
    <div class="container">
      <div class="footer-giant-mark" aria-hidden="true">CHEMCLAW</div>
    </div>
  `;
}

function openRunModal(runId) {
  const modal = document.getElementById('run-modal');
  const body = document.getElementById('run-modal-body');
  const title = document.getElementById('run-modal-title');
  const run = state.data.runs.runs.find(r => r.run_id === runId);
  if (!run) return;

  if (state.cleanupModal) {
    state.cleanupModal();
    state.cleanupModal = null;
  }

  title.textContent = `CHEMCLAW RUN VIEWER · ${run.run_id} (${run.version})`;
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
  state.modalTrigger = document.activeElement;
  document.getElementById('run-modal-close').focus();
  document.getElementById('portal-shell').inert = true;
  document.getElementById('floating-run-cta').inert = true;
  state.cleanupModal = mountRunViewer(body, run, state.lang, state.data.assets);
}

function closeRunModal() {
  const modal = document.getElementById('run-modal');
  if (!modal.classList.contains('open')) return;
  if (state.cleanupModal) {
    state.cleanupModal();
    state.cleanupModal = null;
  }
  modal.classList.remove('open');
  document.body.style.overflow = '';
  document.getElementById('portal-shell').inert = false;
  document.getElementById('floating-run-cta').inert = false;
  state.modalTrigger?.focus();
}

function renderApp() {
  if (!state.data) return;
  const { lang, section, sub, hash, extra } = parseRoute();
  state.lang = lang;
  document.documentElement.lang = lang;
  document.body.dataset.section = section || 'home';
  document.body.toggleAttribute('data-inline-viewer', !!sub && ['experiments', 'evidence'].includes(section));
  closeRunModal();

  document.getElementById('mobile-drawer')?.classList.remove('open');

  if (state.cleanupPage) {
    state.cleanupPage();
    state.cleanupPage = null;
  }

  renderSidebar(lang, section, sub);
  renderHeader(lang, section);
  renderFooter(lang);

  const main = document.getElementById('app-main');
  const ctx = { lang, data: state.data, navigate, openRunModal };

  let page;
  const valid = !extra && (!sub || (section === 'experiments' && state.data.experiments.experiments.some(e => e.slug === sub))
    || (section === 'evidence' && state.data.runs.runs.some(r => r.run_id === sub)));
  if (!valid) {
    page = missingPage(lang);
  } else if (!section) {
    page = renderHomePage(ctx);
  } else if (section === 'platform') {
    page = renderPlatformPage(ctx);
  } else if (section === 'experiments') {
    page = sub ? renderExperimentDetail(ctx, sub) : renderExperimentsOverview(ctx);
  } else if (section === 'capabilities') {
    page = renderCapabilitiesPage(ctx);
  } else if (section === 'evidence') {
    page = sub ? renderRunDetailPage(ctx, sub) : renderEvidencePortal(ctx);
  } else if (section === 'development') {
    page = renderDevelopmentPage(ctx);
  } else if (section === 'resources') {
    page = renderResourcesPage(ctx);
  } else {
    page = missingPage(lang);
  }

  main.innerHTML = page.html;
  document.querySelectorAll('a[data-link][href^="/"]').forEach(link => {
    link.setAttribute('href', routeUrl(link.getAttribute('href')));
  });
  const metadata = state.data.routes[[lang, section, sub].filter(Boolean).join('/') + '/'];
  document.title = metadata?.title ?? `${main.querySelector('h1')?.textContent.trim() || 'Archive'} | ChemClaw`;
  if (metadata) {
    for (const [selector, attribute, value] of [
      ['meta[name="description"]','content',metadata.description],
      ['meta[property="og:title"]','content',metadata.title],
      ['meta[property="og:description"]','content',metadata.description],
      ['meta[property="og:url"]','content',metadata[lang]],
      ['meta[name="twitter:title"]','content',metadata.title],
      ['meta[name="twitter:description"]','content',metadata.description],
      ['link[rel="canonical"]','href',metadata[lang]],
      ['link[hreflang="en"]','href',metadata.en],
      ['link[hreflang="zh-Hans"]','href',metadata.zh],
      ['link[hreflang="x-default"]','href',metadata.en]
    ]) document.querySelector(selector)?.setAttribute(attribute, value);
  }
  state.cleanupPage = page.mount(main);
  setupScrollSpy();

  if (hash) {
    requestAnimationFrame(() => {
      const target = document.getElementById(hash.slice(1));
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  }
}

function missingPage(lang) {
  return {
    html: `<div class="container section"><p class="eyebrow">404</p>
      <h1 class="h-section">${lang === 'zh' ? '找不到这个页面' : 'Page not found'}</h1>
      <p><a class="link-editorial" href="/${lang}/" data-link>${lang === 'zh' ? '返回首页' : 'Back to ChemClaw'}</a></p></div>`,
    mount: () => {}
  };
}

document.addEventListener('click', (e) => {
  const link = e.target.closest('a[data-link]');
  if (!link) return;
  if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const href = link.getAttribute('href');
  if (!href || href.startsWith('http') || href.startsWith('mailto:')) return;
  e.preventDefault();
  navigate(href);
});

window.addEventListener('popstate', renderApp);

document.getElementById('floating-run-cta')?.addEventListener('click', () => {
  if (state.data) openRunModal(state.data.runs.featured_run_id);
});
document.getElementById('run-modal-close')?.addEventListener('click', closeRunModal);
document.getElementById('run-modal')?.addEventListener('click', (e) => {
  if (e.target.id === 'run-modal') closeRunModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeRunModal();
  const dialog = document.getElementById('run-modal');
  if (e.key !== 'Tab' || !dialog.classList.contains('open')) return;
  const controls = [...dialog.querySelectorAll('button,select,input,video[controls],a[href]')]
    .filter(control => !control.disabled && !control.closest('[hidden]'));
  const boundary = e.shiftKey ? controls[0] : controls.at(-1);
  if (document.activeElement !== boundary) return;
  e.preventDefault();
  (e.shiftKey ? controls.at(-1) : controls[0])?.focus();
});

loadAllData().then(data => {
  state.data = data;
  renderApp();
}).catch(err => {
  document.getElementById('app-main').innerHTML = `
    <div class="container" style="padding:80px 24px;">
      <h1 class="h-sub">Unable to load ChemClaw data manifests</h1>
      <p style="color:var(--ink-60);">Run <code class="code-inline">powershell -ExecutionPolicy Bypass -File .\\serve.ps1</code> from the project root.</p>
      <pre class="code-inline">${err.message}</pre>
    </div>
  `;
});
