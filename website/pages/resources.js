import { assetUrl } from '../js/paths.js';

export function renderResourcesPage({ lang, data }) {
  const { project, runs } = data;
  const zh = lang === 'zh';
  const t = (en, cn) => zh ? cn : en;
  const copy = data.copy.resources[lang];
  const projectUrls = [project.links.github, project.links.researcher, project.links.demo[lang]];
  const documentUrls = ['data/runs/run-manifest.json', 'data/media/media-manifest.json', 'data/runs/artifacts/v041-acceptance.json']
    .map(assetUrl).concat(`/${lang}/evidence/${runs.featured_run_id}`);
  const html = `
    <section class="page-hero"><div class="container">
      <span class="eyebrow eyebrow-blue">${copy.eyebrow}</span>
      <h1 class="h-section">${copy.title}</h1>
      <p class="lead">${copy.lead}</p>
    </div></section>
    <div class="container section">
      <section id="publications">
        <h2 class="h-sub">${t('Project & publications','项目与公开资料')}</h2>
        <p>${copy.projectIntro}</p>
        <div class="archive-controls">
          ${copy.projectLinks.map((label, i) => `<a class="btn ${i ? 'btn-outline' : 'btn-primary'}" href="${projectUrls[i]}">${label}</a>`).join('')}
        </div>
      </section>
      <section id="documentation" class="resource-section">
        <h2 class="h-sub">${t('Technical documentation','公开档案与技术清单')}</h2>
        <ul class="resource-list">
          ${copy.documents.map(([title, description], i) => `<li><a class="link-editorial" href="${documentUrls[i]}" ${i === 3 ? 'data-link' : ''}>${title} ${i === 3 ? '→' : '↗'}</a><p>${description}</p></li>`).join('')}
        </ul>
      </section>
      <section id="glossary" class="resource-section">
        <h2 class="h-sub">${t('Bilingual glossary','双语术语表')}</h2>
        <div class="table-wrap"><table class="data-table"><thead><tr><th>English</th><th>中文</th><th>${t('Definition','简明释义')}</th></tr></thead>
          <tbody>${copy.glossary.map(([en, cn, description]) => `<tr><th scope="row" lang="en">${en}</th><td lang="zh">${cn}</td><td>${description}</td></tr>`).join('')}</tbody>
        </table></div>
      </section>
    </div>`;
  return { html, mount: () => {} };
}
