import { UI, pick } from '../js/i18n.js';
import { localized, runSlot, scheduleComparison, stories } from '../components/research.js';
import { assetUrl } from '../js/paths.js';

export function renderExperimentPoster(data, experiment, lang) {
  const run = data.runs.runs.find(entry => entry.run_id === experiment.primaryRunId);
  const asset = data.assets.get(run.media.overview ?? run.media.overhead);
  if (!asset) return '';
  const cleaned = experiment.slug === 'zif8' ? data.research.zif8_card : null;
  const label = lang === 'zh' ? 'MuJoCo 仿真画面' : 'MuJoCo simulation frame';
  const caption = cleaned ? (lang === 'zh' ? '跨材料运行的 ZIF-8 阶段' : 'ZIF-8 stage of the cross-material campaign') : run.version;
  return `<figure class="exp-card-visual">
    <img src="${assetUrl(cleaned?.src ?? asset.poster)}" width="960" height="600"
         alt="${label} · ${pick(experiment.category, lang)}" loading="lazy">
    <figcaption>${label} · ${caption}${cleaned ? ` · <a href="/${lang}/evidence/${cleaned.run_id}" data-link>${cleaned.member_run_id}</a>` : ''}</figcaption>
  </figure>`;
}

export function renderExperimentsOverview(ctx) {
  const { lang, data } = ctx;
  const zh = lang === 'zh';

  const html = `
    <section class="page-hero">
      <div class="container">
        <div class="breadcrumb">
          <a href="/${lang}/" data-link>CHEMCLAW</a> <span>/</span>
          <span>02 · ${zh ? '实验展示' : 'EXPERIMENTS'}</span>
        </div>
        <h1 class="h-section">${zh ? '自主湿实验的三个系统研究问题' : 'Research through three wet-lab campaigns'}</h1>
        <p class="lead">${zh ? '跨布局泛化、反应感知调度与跨材料连续执行。每项研究均关联对应仿真运行和证据。'
          : 'Layout generalization, reaction-aware scheduling, and continuous multi-material execution. Each case links its simulation run and evidence.'}</p>
      </div>
    </section>

    <section class="section-tight band-white" style="border-top:0;">
      <div class="container">
        <div class="exp-card-list" style="border-top:0;">
          ${data.experiments.experiments.map((exp, idx) => `
            <article class="exp-card">
              <div class="exp-card-body">
                <div class="exp-card-meta">
                  <span class="mono" style="font-size:11px;color:var(--brand-blue);font-weight:600;">0${idx + 1}</span>
                  <span class="eyebrow">${localized(stories[exp.slug].name, lang)}</span>
                  <span class="tag tag-sage">${pick(exp.statusBadge, lang)}</span>
                </div>
                <h2 class="exp-card-title">${pick(exp.title, lang)}</h2>
                <p style="margin:0;color:var(--ink-60);">${pick(exp.summary, lang)}</p>
                ${exp.sequenceNote ? `<div class="exp-scope-note">${pick(exp.sequenceNote, lang)}</div>` : ''}
                <div class="mecha-stat-rows">
                  ${exp.metrics.map(m => `
                    <div class="mecha-stat-row">
                      <span>${pick(m.label, lang)}</span>
                      <strong>${m.value}</strong>
                    </div>
                  `).join('')}
                </div>
                <div style="display:flex;gap:14px;flex-wrap:wrap;margin-top:10px;align-items:center;">
                  <a class="btn btn-primary" href="/${lang}/experiments/${exp.slug}" data-link>${zh ? '阅读研究案例 →' : 'Read case study →'}</a>
                  <a class="link-editorial" href="/${lang}/evidence/${exp.primaryRunId}" data-link>${exp.primaryRunId}</a>
                </div>
              </div>
              ${renderExperimentPoster(data, exp, lang)}
            </article>
          `).join('')}
        </div>
      </div>
    </section>
  `;

  return { html };
}

export function renderExperimentDetail(ctx, slug) {
  const { lang, data } = ctx;
  const zh = lang === 'zh';
  const exp = data.experiments.experiments.find(e => e.slug === slug) || data.experiments.experiments[0];
  const run = data.runs.runs.find(r => r.run_id === exp.primaryRunId) || data.runs.runs[0];

  const story = stories[slug];
  const chapters = [
    { key: 'context', num: '01', en: 'Research question', zh: '研究问题', short: zh ? '概览' : 'Overview' },
    { key: 'protocol', num: '02', en: 'System design', zh: '系统设计', short: zh ? '设计' : 'Design' },
    { key: 'reconstruction', num: '03', en: 'Workspace reconstruction', zh: '工作空间重构', short: zh ? '重构' : 'Recon' },
    { key: 'execution', num: '04', en: 'Execution', zh: '执行', short: zh ? '执行' : 'Execution' },
    { key: 'motion', num: '05', en: 'Motion evidence', zh: '运动轨迹与碰撞审计', short: zh ? '运动' : 'Motion' },
    { key: 'workbench', num: '06', en: 'Workbench evidence', zh: 'Web 程序反馈与谱系追踪', short: zh ? 'Web 反馈' : 'Web' },
    { key: 'results', num: '07', en: 'Findings', zh: '研究结果', short: zh ? '结果' : 'Results' },
    { key: 'limitations', num: '08', en: 'Limitations', zh: '研究局限与实机迁移边界', short: zh ? '局限' : 'Limits' }
  ];

  const crossMaterialStrip = exp.id === 'cross-material' ? `
    <ol class="case-sequence">${data.campaignReport.members.map((member,i) => `<li><strong>${['ZIF-8','Stöber SiO₂',zh ? 'ZIF-8 后续小批次' : 'Short ZIF-8 follow-up'][i]}</strong>
      <span>${member.archived} ${zh ? '个归档样品' : 'archived samples'}</span></li>`).join('')}</ol>` : '';
  const html = `
    <section class="page-hero">
      <div class="container">
        <div class="breadcrumb">
          <a href="/${lang}/" data-link>CHEMCLAW</a> <span>/</span>
          <a href="/${lang}/experiments" data-link>${zh ? '实验展示' : 'EXPERIMENTS'}</a> <span>/</span>
          <span>${pick(exp.category, lang)}</span>
        </div>

        <div class="grid-12" style="align-items:end;">
          <div class="col-8">
            <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px;align-items:center;">
              <span class="eyebrow">${localized(stories[exp.slug].name, lang)}</span>
              <span class="tag tag-sage">${pick(exp.statusBadge, lang)}</span>
              <span class="tag tag-blue">RUN: ${run.run_id}</span>
            </div>
            <h1 class="h-section">${pick(exp.title, lang)}</h1>
            <p class="lead" style="margin-top:12px;">${localized(story.question, lang)}</p>
            ${exp.sequenceNote ? `<div class="exp-scope-note" style="margin-top:14px;">${pick(exp.sequenceNote, lang)}</div>` : ''}
          </div>
          <div class="col-4" style="display:flex;flex-direction:column;align-items:flex-end;gap:12px;">
            <div class="depth-toggle" role="group">
              <button class="depth-btn active" data-depth="overview">${UI[lang].common.overview}</button>
              <button class="depth-btn" data-depth="technical">${UI[lang].common.technical}</button>
            </div>
            <a class="link-editorial" href="/${lang}/evidence/${run.run_id}" data-link>${zh ? '查看此 Run 原始证据 →' : 'Open Run Archive →'}</a>
          </div>
        </div>

        <div class="metrics-strip" style="margin-top:28px;grid-template-columns:repeat(3,minmax(0,1fr));background:var(--steel-100);">
          ${exp.metrics.map(m => `
            <div class="metric-block" style="padding:22px;">
              <span class="metric-figure" style="font-size:2.4rem;">${m.value}</span>
              <span class="metric-label">${pick(m.label, lang)}</span>
            </div>
          `).join('')}
        </div>

        ${crossMaterialStrip}
      </div>
    </section>

    <nav class="sticky-subnav" aria-label="Experiment Chapters">
      <div class="container sticky-subnav-inner">
        ${chapters.map((ch, idx) => `<a class="subnav-pill ${idx === 0 ? 'active' : ''}" href="#ch-${ch.key}">${ch.num} ${ch.short}</a>`).join('')}
      </div>
    </nav>

    <div class="container" style="padding-block:40px 80px;">
      <div style="margin-bottom:44px;">
        <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:12px;flex-wrap:wrap;gap:8px;">
          <span class="eyebrow eyebrow-accent">${zh ? '绑定运行录像与同步事件时间轴' : 'LINKED RUN RECORDING & SYNCHRONIZED TIMELINE'}</span>
          <span class="mono" style="font-size:11px;color:var(--ink-45);">${run.run_id} · ${run.version} · ${pick(run.layout_label, lang)} · ${run.scheduling}</span>
        </div>
        ${runSlot(run,data,lang,'exp-run-viewer')}
      </div>

      <div class="grid-12">
        <div class="col-8">
          ${chapters.map(ch => `
            <section id="ch-${ch.key}" style="scroll-margin-top:130px;padding-block:28px;border-top:1px solid var(--rule);">
              <div style="display:flex;align-items:baseline;gap:12px;margin-bottom:10px;">
                <span class="mono" style="font-size:11.5px;color:var(--brand-blue);font-weight:600;">${ch.num}</span>
                <h2 class="h-sub">${zh ? ch.zh : ch.en}</h2>
              </div>
              <p style="margin:0;color:var(--ink-60);line-height:1.72;">${pick(exp.chapters[ch.key], lang)}</p>
              ${ch.key === 'results' ? `<p class="case-finding">${localized(story.finding, lang)}</p>
                <a class="link-editorial" href="/${lang}/evidence/${run.run_id}" data-link>${zh ? '查阅运行证据' : 'Inspect the run files'} →</a>
                ${slug === 'zif8' ? ` · <a class="link-editorial" href="/${lang}/evidence#benchmarks" data-link>${zh ? '查看布局验证' : 'Compare the three layouts'} →</a>` : ''}
                ${slug === 'stober' ? scheduleComparison(data.benchmarks.scheduling,lang) : ''}` : ''}
              ${ch.key === 'protocol' || ch.key === 'motion' || ch.key === 'results' ? `
                <div class="tech-only" style="display:none;margin-top:14px;padding:14px 16px;background:var(--steel-100);border-left:2px solid var(--brand-blue);font-family:var(--font-mono);font-size:11.5px;color:var(--ink);">
                  ${ch.key === 'protocol' ? `${run.events_count} ${zh ? '条记录事件' : 'recorded events'} · ${run.strategy} · ${run.layout}` : ''}
                  ${ch.key === 'motion' ? `APPLIED_TRAJECTORIES: ${run.applied_trajectories} · AUDITED: ${run.audited_trajectories}/${run.applied_trajectories} · AUDIT: VERIFIED` : ''}
                  ${ch.key === 'results' ? `CAMPAIGN_TIME_S: ${run.campaign_time_s} s · TIPS_USED: ${run.tips_used} · SAMPLES: ${run.samples_archived}` : ''}
                </div>
              ` : ''}
            </section>
          `).join('')}
        </div>

        <aside class="col-4">
          <div class="panel-card" style="position:sticky;top:132px;background:var(--steel-100);">
            <span class="eyebrow">${zh ? '实验元数据规格' : 'CAMPAIGN SPECIFICATION'}</span>
            <div class="mecha-stat-rows" style="margin-top:14px;">
              ${exp.techSpecs.map(sp => `
                <div style="padding:10px 0;border-bottom:1px solid var(--rule);">
                  <div class="mono" style="font-size:10px;color:var(--ink-45);text-transform:uppercase;">${pick(sp.k, lang)}</div>
                  <div style="font-size:13px;font-weight:500;margin-top:3px;">${sp.v}</div>
                </div>
              `).join('')}
            </div>
            <div style="margin-top:18px;display:flex;flex-direction:column;gap:8px;">
              <a class="btn btn-primary" href="/${lang}/evidence/${run.run_id}" data-link style="width:100%;">${zh ? '打开 Run Evidence 详情' : 'Inspect Run Evidence'}</a>
              <div style="display:flex;gap:8px;">
                ${data.experiments.experiments.filter(e => e.slug !== exp.slug).map(other => `
                  <a class="btn btn-outline" href="/${lang}/experiments/${other.slug}" data-link style="flex:1;font-size:10px;padding:7px 8px;">${pick(other.category, lang)}</a>
                `).join('')}
              </div>
            </div>
          </div>
        </aside>
      </div>

      <div class="related-band">
        <span class="eyebrow">${UI[lang].common.relatedResearch}</span>
        <div class="related-grid">
          ${exp.related.map(rel => `
            <a class="related-card" href="/${lang}${rel.href}" data-link>
              <span>${pick(rel.label, lang)}</span>
              <span class="mono">→</span>
            </a>
          `).join('')}
        </div>
      </div>
    </div>
  `;

  return { html };
}
