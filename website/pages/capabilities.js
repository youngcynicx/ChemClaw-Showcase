import { renderVisionReconfigSVG } from '../components/diagrams.js';

export function renderCapabilitiesPage({ lang, data }) {
  const zh = lang === 'zh';
  const t = (en, cn) => zh ? cn : en;
  const run = data.runs.runs.find(entry => entry.run_id === data.runs.featured_run_id);
  const href = `/${lang}/evidence/${run.run_id}`;
  const copy = data.copy.capabilities[lang];
  const sections = ['reconstruction', 'scheduling', 'kinematics', 'traceability'];
  const links = [href, `/${lang}/evidence#scheduling-benchmark`, `${href}#evidence-files`, `/${lang}/evidence#run-archives`];
  return {
    html: `
      <section class="page-hero"><div class="container">
        <span class="eyebrow eyebrow-blue">${copy.eyebrow}</span>
        <h1 class="h-section">${copy.title}</h1>
        <p class="lead">${copy.lead}</p>
      </div></section>
      <nav class="sticky-subnav" aria-label="${t('Capabilities navigation','能力章节导航')}">
        <div class="container sticky-subnav-inner">
          ${sections.map((id, i) => `<a class="subnav-pill" href="#${id}">${copy.panels[i][0]}</a>`).join('')}
        </div>
      </nav>
      <div class="container section">
        ${copy.panels.map(([title, body, cta], index) => `
          <section class="capability-section grid-12" id="${sections[index]}">
            <div class="${index === 0 ? 'col-5' : 'col-12'}">
              <span class="cap-big-num">0${index + 1}</span><h2 class="h-sub">${title}</h2>
              <p>${body}</p><a class="link-editorial" href="${links[index]}" data-link>${cta}</a>
            </div>
            ${index === 0 ? `<figure class="col-7 panel-card">${renderVisionReconfigSVG(lang)}
              <figcaption>${copy.caption}</figcaption></figure>` : ''}
          </section>`).join('')}
      </div>`,
    mount: () => {}
  };
}
