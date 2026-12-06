import { pick } from '../js/i18n.js';
import { assetUrl } from '../js/paths.js';

export function renderResourcesPage({ lang, data }) {
  const { project, runs } = data;
  const zh = lang === 'zh';
  const t = (en, cn) => zh ? cn : en;
  const html = `
    <section class="page-hero"><div class="container">
      <span class="eyebrow eyebrow-blue">${t('RESEARCH RESOURCES','科研资源')}</span>
      <h1 class="h-section">${t('Resources & documentation','资源与技术文档')}</h1>
      <p class="lead">${t('Access the project, its public evidence and the terminology used across the archive.',
        '访问项目主页、公开证据及档案所用术语。')}</p>
    </div></section>
    <div class="container section">
      <section id="publications">
        <h2 class="h-sub">${t('Project & publications','项目与论文')}</h2>
        <p>${t('Publication information will appear here when a public citation is available.',
          '公开引用信息可用后将在此更新。')}</p>
        <div class="archive-controls">
          <a class="btn btn-primary" href="${project.links.github}">${t('Showcase repository','展示站仓库')} ↗</a>
          <a class="btn btn-outline" href="${project.links.researcher}">${t('Researcher profile','研究者主页')} ↗</a>
          <a class="btn btn-outline" href="${t(project.links.demo.en,project.links.demo.zh)}">${t('v0.1 hardware demo','v0.1 实机演示')} ↗</a>
        </div>
      </section>
      <section id="documentation" class="resource-section">
        <h2 class="h-sub">${t('Technical documentation','技术文档')}</h2>
        <ul class="resource-list">
          <li><a class="link-editorial" href="${assetUrl('data/runs/run-manifest.json')}">Run Manifest ↗</a></li>
          <li><a class="link-editorial" href="${assetUrl('data/media/media-manifest.json')}">Media Manifest ↗</a></li>
          <li><a class="link-editorial" href="${assetUrl('data/runs/artifacts/v041-acceptance.json')}">${t('v0.4.1 simulation acceptance','v0.4.1 仿真验收')} ↗</a></li>
          <li><a class="link-editorial" href="/${lang}/evidence/${runs.featured_run_id}" data-link>${t('Cross-material run archive','跨材料运行档案')} →</a></li>
        </ul>
      </section>
      <section id="glossary" class="resource-section">
        <h2 class="h-sub">${t('Bilingual glossary','双语术语表')}</h2>
        <div class="table-wrap"><table class="data-table"><thead><tr><th>English</th><th>中文</th></tr></thead>
          <tbody>${project.glossary.map(entry => `<tr><td>${entry.en}</td><td>${entry.zh}</td></tr>`).join('')}</tbody>
        </table></div>
      </section>
    </div>`;
  return { html, mount: () => {} };
}
