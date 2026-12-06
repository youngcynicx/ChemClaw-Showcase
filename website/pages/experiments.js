import { UI, pick } from '../js/i18n.js';
import { mountRunViewer } from '../components/runViewer.js';
import { assetUrl } from '../js/paths.js';

export function renderExperimentPoster(data, experiment, lang) {
  const run = data.runs.runs.find(entry => entry.run_id === experiment.primaryRunId);
  const asset = data.assets.get(run.media.overhead ?? run.media.overview);
  if (!asset) return '';
  const label = lang === 'zh' ? 'MuJoCo 运行录像画面' : 'Frame from the MuJoCo recording';
  return `<figure class="exp-card-visual">
    <img src="${assetUrl(asset.poster)}" width="${asset.resolution[0]}" height="${asset.resolution[1]}"
         alt="${label} · ${pick(experiment.category, lang)}" loading="lazy">
    <figcaption>${label} · ${run.version}</figcaption>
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
        <div class="badge-chain" style="margin-bottom:16px;">
          <span class="badge-rect">${zh ? '实验任务档案' : 'CAMPAIGN INDEX'}</span>
          <span class="badge-stem"></span>
          <span class="badge-pill is-maroon">3 MATERIAL SEQUENCES</span>
        </div>
        <h1 class="h-section">
          ${zh ? '跨材料湿实验任务与统一八章节实验报告模板' : 'Autonomous Wet-Lab Campaigns Across Material Systems'}
        </h1>
        <p class="lead" style="margin-top:14px;max-width:68ch;">
          ${zh
            ? '三个实验专题均遵循统一的八章节科研文档结构，并直接绑定真实仿真 Run Manifest 与同步时间轴录像。'
            : 'All three campaigns follow one standardized 8-chapter scientific template—bound directly to versioned Run Manifests and synchronized multi-camera timelines.'}
        </p>
      </div>
    </section>

    <section class="section-tight band-white" style="border-top:0;">
      <div class="container">
        <div class="exp-card-list" style="border-top:0;">
          ${data.experiments.experiments.map((exp, idx) => `
            <article class="exp-card">
              <div class="exp-card-body">
                <div class="exp-card-meta">
                  <span class="mono" style="font-size:11px;color:var(--maroon);font-weight:600;">0${idx + 1}</span>
                  <span class="eyebrow">${exp.campaignTag}</span>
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
                  <a class="btn btn-primary" href="/${lang}/experiments/${exp.slug}" data-link>${zh ? '进入八章节实验详情 →' : 'Open 8-Chapter Campaign →'}</a>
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

  return { html, mount: () => () => {} };
}

export function renderExperimentDetail(ctx, slug) {
  const { lang, data } = ctx;
  const zh = lang === 'zh';
  const exp = data.experiments.experiments.find(e => e.slug === slug) || data.experiments.experiments[0];
  const run = data.runs.runs.find(r => r.run_id === exp.primaryRunId) || data.runs.runs[0];

  const chapters = [
    { key: 'context', num: '01', en: 'Experiment Overview', zh: '实验概览', short: zh ? '概览' : 'Overview' },
    { key: 'protocol', num: '02', en: 'Experimental Design', zh: '实验设计', short: zh ? '设计' : 'Design' },
    { key: 'reconstruction', num: '03', en: 'Workspace Reconstruction', zh: '工作空间重构', short: zh ? '重构' : 'Recon' },
    { key: 'execution', num: '04', en: 'Autonomous Execution', zh: '自主执行', short: zh ? '执行' : 'Execution' },
    { key: 'motion', num: '05', en: 'Motion Planning', zh: '运动轨迹与碰撞审计', short: zh ? '运动' : 'Motion' },
    { key: 'workbench', num: '06', en: 'Web Workbench', zh: 'Web 程序反馈与谱系追踪', short: zh ? 'Web 反馈' : 'Web' },
    { key: 'results', num: '07', en: 'Results & Validation', zh: '仿真验证结果与统计', short: zh ? '结果' : 'Results' },
    { key: 'limitations', num: '08', en: 'Limitations', zh: '研究局限与实机迁移边界', short: zh ? '局限' : 'Limits' }
  ];

  const crossMaterialStrip = exp.id === 'cross-material' ? `
    <div style="margin-top:28px;">
      <span class="eyebrow" style="margin-bottom:10px;">ONE WORKCELL · MULTIPLE EXPERIMENTAL PROTOCOLS</span>
      <div class="cm-timeline">
        <div class="cm-node">
          <span class="cm-node-code">A · SEGMENT 1</span>
          <span class="cm-node-name">ZIF-8</span>
          <span class="mono" style="font-size:12px;color:var(--ink-60);">18 samples archived</span>
        </div>
        <div class="cm-connector">→ ${zh ? '释放资源 & 换装搅拌器' : 'RELEASE & RECONFIGURE'} →</div>
        <div class="cm-node" style="background:var(--steel-100);">
          <span class="cm-node-code">B · SEGMENT 2</span>
          <span class="cm-node-name">SiO₂</span>
          <span class="mono" style="font-size:12px;color:var(--ink-60);">18 samples archived</span>
        </div>
        <div class="cm-connector">→ ${zh ? '回切 ZIF-8 验证' : 'SWITCHBACK VERIFICATION'} →</div>
        <div class="cm-node">
          <span class="cm-node-code">A′ · SEGMENT 3</span>
          <span class="cm-node-name">ZIF-8</span>
          <span class="mono" style="font-size:12px;color:var(--ink-60);">4 samples (${zh ? '小规模回切' : 'switchback'})</span>
        </div>
      </div>
    </div>
  ` : '';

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
              <span class="eyebrow">${exp.campaignTag}</span>
              <span class="tag tag-sage">${pick(exp.statusBadge, lang)}</span>
              <span class="tag tag-blue">RUN: ${run.run_id}</span>
            </div>
            <h1 class="h-section">${pick(exp.title, lang)}</h1>
            <p class="lead" style="margin-top:12px;">${pick(exp.summary, lang)}</p>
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
          <span class="eyebrow eyebrow-maroon">${zh ? '绑定运行录像与同步事件时间轴' : 'LINKED RUN RECORDING & SYNCHRONIZED TIMELINE'}</span>
          <span class="mono" style="font-size:11px;color:var(--ink-45);">${run.run_id} · ${run.version} · ${pick(run.layout_label, lang)} · ${run.scheduling}</span>
        </div>
        <div id="exp-run-viewer"></div>
      </div>

      <div class="grid-12">
        <div class="col-8">
          ${chapters.map(ch => `
            <section id="ch-${ch.key}" style="scroll-margin-top:130px;padding-block:28px;border-top:1px solid var(--rule);">
              <div style="display:flex;align-items:baseline;gap:12px;margin-bottom:10px;">
                <span class="mono" style="font-size:11.5px;color:var(--maroon);font-weight:600;">${ch.num}</span>
                <h2 class="h-sub">${zh ? ch.zh : ch.en}</h2>
              </div>
              <p style="margin:0;color:var(--ink-60);line-height:1.72;">${pick(exp.chapters[ch.key], lang)}</p>
              ${ch.key === 'protocol' || ch.key === 'motion' || ch.key === 'results' ? `
                <div class="tech-only" style="display:none;margin-top:14px;padding:14px 16px;background:var(--steel-100);border-left:2px solid var(--maroon);font-family:var(--font-mono);font-size:11.5px;color:var(--ink);">
                  ${ch.key === 'protocol' ? `${run.events_count} ${zh ? '条记录事件' : 'recorded events'} · ${run.strategy} · ${run.layout}` : ''}
                  ${ch.key === 'motion' ? `APPLIED_TRAJECTORIES: ${run.applied_trajectories} · AUDITED: ${run.audited_trajectories}/${run.applied_trajectories} · CLEARANCE: VERIFIED` : ''}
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

  function mount(root) {
    const unmountViewer = mountRunViewer(root.querySelector('#exp-run-viewer'), run, lang, data.assets);

    const depthBtns = root.querySelectorAll('.depth-btn');
    const techBlocks = root.querySelectorAll('.tech-only');
    depthBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.depth;
        depthBtns.forEach(b => b.classList.toggle('active', b.dataset.depth === mode));
        techBlocks.forEach(el => { el.style.display = mode === 'technical' ? 'block' : 'none'; });
      });
    });

    const pills = root.querySelectorAll('.subnav-pill');
    pills.forEach(p => {
      p.addEventListener('click', () => {
        pills.forEach(x => x.classList.remove('active'));
        p.classList.add('active');
      });
    });

    return () => {
      if (unmountViewer) unmountViewer();
    };
  }

  return { html, mount };
}
