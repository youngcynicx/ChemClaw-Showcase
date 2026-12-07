import { pick } from '../js/i18n.js';
import { assetUrl, routeUrl } from '../js/paths.js';
import { runSlot, scheduleComparison } from '../components/research.js';

const runHref = (lang, id) => routeUrl(`/${lang}/evidence/${id}`);

export function renderEvidencePortal({ lang, data }) {
  const zh = lang === 'zh';
  const t = (en, cn) => zh ? cn : en;
  const { runs } = data.runs;
  const { layouts, scheduling } = data.benchmarks;
  const copy = data.copy.evidence[lang];
  const fields = [
    ['version', 'Version', '版本'], ['experiment', 'Experiment', '实验'],
    ['layout', 'Layout', '布局'], ['strategy', 'Scheduling', '调度'],
    ['verification_status', 'Verification', '核验']
  ];
  const fieldLabel = (field, value) => ({
    cross_material: t('Cross-material','跨材料'), stober_silica: 'Stöber SiO₂',
    zif8_synthesis: 'ZIF-8', verified: t('Verified', '已核验')
  })[value] || value;

  const cards = runs.map(run => `
        <article class="col-6 run-archive-card" data-archive-run ${fields.map(([key]) => `data-${key}="${run[key] ?? ''}"`).join(' ')}>
          <div class="archive-controls"><span class="tag tag-blue">${run.version}</span>
            <span class="tag tag-sage">${t('Simulation verified','仿真已核验')}</span>
            ${run.timeline_verified ? `<span class="tag">${t('Frame mapping verified','帧映射已核验')}</span>` : ''}
          </div>
          <h3 class="h-sub">${pick(run.title, lang)}</h3><span class="mono archive-run-id">${run.run_id}</span>
          <p>${pick(run.notes, lang)}</p>
          <div class="run-stats-row">
            <div class="run-stat"><span>${t('Samples','样品')}</span><strong>${run.samples_archived}</strong></div>
            <div class="run-stat"><span>${t('Recorded events','事件')}</span><strong>${run.events_count.toLocaleString()}</strong></div>
            <div class="run-stat"><span>${t('Trajectories audited','轨迹已审计')}</span><strong>${run.audited_trajectories}/${run.applied_trajectories}</strong></div>
          </div>
          <a class="link-editorial" href="${runHref(lang, run.run_id)}" data-link>${t('Open run archive','打开运行档案')} →</a>
        </article>`).join('');

  const html = `
    <section class="page-hero"><div class="container">
      <span class="eyebrow eyebrow-blue">${copy.eyebrow}</span>
      <h1 class="h-section">${copy.title}</h1>
      <p class="lead">${copy.lead}</p>
    </div></section>
    <div class="container section" id="run-archives">
      <h2 class="h-sub">${t('Run archive','运行档案')}</h2>
      <div class="filter-bar">${fields.map(([key, en, cn]) => `
        <label class="filter-field">${t(en, cn)}
          <select data-filter="${key}"><option value="">${t('All','全部')}</option>
            ${[...new Set(runs.map(run => run[key]).filter(Boolean))].map(value =>
              `<option value="${value}">${fieldLabel(key,value)}</option>`).join('')}
          </select>
        </label>`).join('')}</div>
      <p id="run-count-label" class="mono" aria-live="polite">${t(`${runs.length} runs`, `${runs.length} 条运行`)}</p>
      <div class="grid-12" id="run-archive-grid">${cards}</div>
    </div>
    <section class="section" id="benchmarks"><div class="container">
      <h2 class="h-sub">${copy.layoutTitle}</h2>
      <p>${copy.layoutLead} <a class="link-editorial" href="${assetUrl(layouts.source)}">${t('Source extract','原始数据摘要')} ↗</a></p>
      <div class="table-wrap"><table class="data-table">
        <thead><tr><th>${t('Layout','布局')}</th><th>Run ID</th><th>${t('Reconfigurations','重构次数')}</th>
        <th>${t('Applied trajectories','应用轨迹')}</th><th>${t('Rejected candidates','拒绝候选')}</th><th>${t('Final event sequence','最终事件序号')}</th></tr></thead>
        <tbody>${layouts.rows.map(row => `<tr><th>${row.layout}</th><td class="mono">${row.run_id}</td>
          <td>${row.moves}</td><td>${row.applied}</td><td>${row.rejections}</td><td>${row.events}</td></tr>`).join('')}</tbody>
      </table></div>
      <h2 id="scheduling-benchmark" class="h-sub benchmark-heading">${copy.schedulingTitle}</h2>
      <p>${copy.schedulingLead}</p>
      ${scheduleComparison(scheduling,lang)}
      <p>${copy.schedulingNote} <a class="link-editorial" href="${assetUrl(scheduling.source)}">${t('Source extract','原始数据摘要')} ↗</a></p>
      <div class="table-wrap"><table class="data-table">
        <thead><tr><th>${t('Strategy','策略')}</th><th>Run ID</th><th>${t('Status','状态')}</th><th>${t('Samples','样品')}</th>
        <th>${t('Campaign time','仿真时长')}</th><th>${t('Used tips','已用枪头')}</th><th>${t('Stirrer utilization','搅拌站利用率')}</th></tr></thead>
        <tbody>${scheduling.rows.map(row => `<tr><th>${row.strategy} · ${row.version}</th><td class="mono">${row.run_id}</td>
          <td>${row.status === 'completed' ? t('Completed','已完成') : t('Stopped · budget exhausted','已停止 · 预算耗尽')}</td>
          <td>${row.samples}/18</td><td>${row.time_s} s</td><td>${row.tips}</td><td>${row.utilization}%</td></tr>`).join('')}</tbody>
      </table></div>
    </div></section>`;

  return { html };
}

export function renderRunDetailPage({ lang, data }, runId) {
  const zh = lang === 'zh';
  const t = (en, cn) => zh ? cn : en;
  const run = data.runs.runs.find(r => r.run_id === runId);
  const rows = [
    ['Report extract','报告摘录',run.report],
    ['Event stream (public fields)','事件流（公开字段）',run.events],
    ['Samples','样品清单',run.samples],
    ['Inventory','物料账目',run.inventory],
    ['Motion audit summary','运动审计摘要',run.audit],
    ['Video index','录像索引',run.video_index],
    ['Web capture index','工作台录屏索引',run.web_capture_index],
    ['Event-to-frame mapping','事件帧映射',run.timeline],
    ['Original timeline','原始时间轴',run.timeline_original],
    ['Timeline CSV','时间轴 CSV',run.timeline_csv],
    ['Recording verification','录像核验报告',run.recording_report],
    ['Acceptance record','验收记录',run.acceptance]
  ];
  const html = `
    <section class="page-hero"><div class="container">
      <div class="breadcrumb"><a href="/${lang}/evidence" data-link>${t('Evidence','运行证据')}</a> / <span>${run.run_id}</span></div>
      <span class="eyebrow eyebrow-blue">${run.version} · ${t('MUJOCO SIMULATION ARCHIVE','MUJOCO 仿真档案')}</span>
      <h1 class="h-section">${pick(run.title, lang)}</h1>
      <p class="lead">${pick(run.notes, lang)}</p>
      <div class="metrics-strip">
        ${[[run.samples_archived,'Samples archived','归档样品'],[run.events_count.toLocaleString(),'Recorded events','记录事件'],
          [`${run.audited_trajectories}/${run.applied_trajectories}`,'Applied trajectories audited','已审计的应用轨迹'],
          [run.strategy || '—','Scheduling','调度策略']].map(([value,en,cn]) =>
            `<div class="metric-block"><span class="metric-figure">${value}</span><span class="metric-label">${t(en,cn)}</span></div>`).join('')}
      </div>
    </div></section>
    <div class="container section">
      <h2 class="h-sub">${t('Interactive run replay', '交互回放')}</h2>
      <p>${run.timeline_verified && run.media.web
        ? t('Inspect both camera views, recorded workbench feedback, and event markers on one timeline.', '在同一条时间轴上联动查看双机位仿真画面、程序反馈录像与已提交事件。')
        : t('Explore the recordings and event records available for this run.', '查阅本次运行公开的录像与事件档案。')}</p>
      ${runSlot(run,data,lang,'run-detail-viewer')}
      <h2 id="evidence-files" class="h-sub benchmark-heading">${t('Structured run artifacts','结构化运行文件')}</h2>
      <p>${t('Available files include machine-readable reports, sample lineage, reagent ledgers, motion audits, and frame mappings.',
        '按可用范围提供机读报告、样品谱系表、试剂台账、运动审计摘要与视频帧映射清单。')}</p>
      <div class="table-wrap"><table class="data-table"><thead><tr><th>${t('Artifact','证据项')}</th><th>${t('Access','公开状态')}</th></tr></thead>
        <tbody>${rows.map(([en,cn,value]) => `<tr><th>${t(en,cn)}</th><td>${[].concat(value || []).filter(Boolean).map((path,i) =>
          `<a class="link-editorial artifact-link" href="${assetUrl(path)}">${t('Open file','打开文件')}${Array.isArray(value) ? ` ${i+1}` : ''} ↗</a>`).join('') ||
          `<span class="tag">${t('Unavailable','暂无公开文件')}</span>`}</td></tr>`).join('')}</tbody>
      </table></div>
    </div>`;
  return { html };
}
