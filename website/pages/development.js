import { pick } from '../js/i18n.js';

export function renderDevelopmentPage(ctx) {
  const { lang, data } = ctx;
  const zh = lang === 'zh';
  const milestones = data.versions.milestones;
  const copy = data.copy.development[lang];

  const html = `
    <section class="page-hero">
      <div class="container">
        <div class="breadcrumb">
          <a href="/${lang}/" data-link>CHEMCLAW</a> <span>/</span>
          <span>05 · ${zh ? '版本演进' : 'DEVELOPMENT'}</span>
        </div>
        <span class="eyebrow eyebrow-blue">${copy.eyebrow}</span>
        <h1 class="h-section">${copy.title}</h1>
        <p class="lead">${copy.lead}</p>
      </div>
    </section>

    <div class="container" style="padding-block:48px 80px;">
      <div style="display:flex;flex-direction:column;gap:0;border-top:1px solid var(--rule-strong);">
        ${milestones.map(ms => {
          const tagCls = ms.status === 'completed' ? 'tag-sage' : (ms.status === 'planned' ? 'tag-blue' : '');
          const items = pick(ms.deliverables, lang);
          return `
            <article class="grid-12" style="padding-block:34px;border-bottom:1px solid var(--rule);align-items:start;">
              <div class="col-3">
                <div class="mono" style="font-size:24px;font-weight:600;line-height:1.1;">${ms.version}</div>
                <div style="margin-top:10px;"><span class="tag ${tagCls}">${pick(ms.statusLabel, lang)}</span></div>
              </div>
              <div class="col-9">
                <h2 class="h-sub" style="margin-bottom:8px;">${pick(ms.title, lang)}</h2>
                <p style="margin:0 0 16px;color:var(--ink-secondary);">${pick(ms.summary, lang)}</p>
                <ul style="margin:0;padding-left:18px;color:var(--ink);line-height:1.75;font-size:14.5px;">
                  ${items.map(it => `<li>${it}</li>`).join('')}
                </ul>
              </div>
            </article>
          `;
        }).join('')}
      </div>
    </div>
  `;

  return { html, mount: () => () => {} };
}
