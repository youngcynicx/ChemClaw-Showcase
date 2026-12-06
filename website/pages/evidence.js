import { pick } from '../js/i18n.js';
import { assetUrl, routeUrl } from '../js/paths.js';
import { mountRunViewer } from '../components/runViewer.js';

const runHref = (lang, id) => routeUrl(`/${lang}/evidence/${id}`);

export function renderEvidencePortal({ lang, data }) {
  const zh = lang === 'zh';
  const t = (en, cn) => zh ? cn : en;
  const { runs } = data.runs;
  const { layouts, scheduling } = data.benchmarks;
  const fields = [
    ['version', 'Version', '版本'], ['experiment', 'Experiment', '实验'],
    ['layout', 'Layout', '布局'], ['strategy', 'Scheduling', '调度'],
    ['verification_status', 'Verification', '核验']
  ];
  const fieldLabel = (field, value) => ({
    cross_material: t('Cross-material','跨材料'), stober_silica: 'Stöber SiO₂',
    zif8_synthesis: 'ZIF-8', verified: t('Verified', '已核验')
  })[value] || value;

  const html = `
    <section class="page-hero"><div class="container">
      <span class="eyebrow eyebrow-blue">${t('SIMULATION ARCHIVE','仿真档案')}</span>
      <h1 class="h-section">${t('Evidence & benchmarks','运行证据与基准对照')}</h1>
      <p class="lead">${t('Explore run records, video frame mappings and versioned comparisons from the MuJoCo archive.',
      '查看 MuJoCo 档案中的运行记录、录像帧映射与分版本对照。')}</p>
    </div></section>
    <div class="container section">
      <h2 class="h-sub">${t('Run archive','运行档案')}</h2>
      <div class="filter-bar">${fields.map(([key, en, cn]) => `
        <label class="filter-field">${t(en, cn)}
          <select data-filter="${key}"><option value="">${t('All','全部')}</option>
            ${[...new Set(runs.map(run => run[key]).filter(Boolean))].map(value =>
              `<option value="${value}">${fieldLabel(key,value)}</option>`).join('')}
          </select>
        </label>`).join('')}</div>
      <p id="run-count-label" class="mono" aria-live="polite"></p>
      <div class="grid-12" id="run-archive-grid"></div>
    </div>
    <section class="section" id="benchmarks"><div class="container">
      <h2 class="h-sub">${t('ZIF-8 layout comparison','ZIF-8 布局对照')} · v0.3</h2>
      <p>${pick(layouts.scope, lang)} <a class="link-editorial" href="${assetUrl(layouts.source)}">${t('Source extract','来源摘录')} ↗</a></p>
      <div class="table-wrap"><table class="data-table">
        <thead><tr><th>${t('Layout','布局')}</th><th>Run ID</th><th>${t('Reconfigurations','重构次数')}</th>
        <th>${t('Applied trajectories','应用轨迹')}</th><th>${t('Rejected candidates','拒绝候选')}</th><th>${t('Final event sequence','最终事件序号')}</th></tr></thead>
        <tbody>${layouts.rows.map(row => `<tr><th>${row.layout}</th><td class="mono">${row.run_id}</td>
          <td>${row.moves}</td><td>${row.applied}</td><td>${row.rejections}</td><td>${row.events}</td></tr>`).join('')}</tbody>
      </table></div>
      <h2 class="h-sub benchmark-heading">${t('Stöber scheduling benchmark','Stöber 调度基准')} · v0.4–v0.4.1</h2>
      <p>${pick(scheduling.scope, lang)} <a class="link-editorial" href="${assetUrl(scheduling.source)}">${t('Source extract','来源摘录')} ↗</a></p>
      <div class="table-wrap"><table class="data-table">
        <thead><tr><th>${t('Strategy','策略')}</th><th>Run ID</th><th>${t('Status','状态')}</th><th>${t('Samples','样品')}</th>
        <th>${t('Campaign time','仿真时长')}</th><th>${t('Used tips','已用枪头')}</th><th>${t('Stirrer utilization','搅拌站利用率')}</th></tr></thead>
        <tbody>${scheduling.rows.map(row => `<tr><th>${row.strategy} · ${row.version}</th><td class="mono">${row.run_id}</td>
          <td>${row.status === 'completed' ? t('Completed','已完成') : t('Stopped · budget exhausted','已停止 · 预算耗尽')}</td>
          <td>${row.samples}/18</td><td>${row.time_s} s</td><td>${row.tips}</td><td>${row.utilization}%</td></tr>`).join('')}</tbody>
      </table></div>
    </div></section>`;

  function mount(root) {
    const grid = root.querySelector('#run-archive-grid');
    const count = root.querySelector('#run-count-label');
    const filters = [...root.querySelectorAll('[data-filter]')];
    function renderList() {
      const result = runs.filter(run => filters.every(sel => !sel.value || run[sel.dataset.filter] === sel.value));
      count.textContent = t(`${result.length} of ${runs.length} runs`, `${runs.length} 条中匹配 ${result.length} 条`);
      grid.innerHTML = result.map(run => `
        <article class="col-6 run-archive-card">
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
        </article>`).join('') || `<p class="col-12">${t('No matching runs.','无匹配运行。')}</p>`;
    }
    filters.forEach(sel => sel.addEventListener('change', renderList));
    renderList();
  }
  return { html, mount };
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
    ['Acceptance record','验收记录',run.acceptance]
  ];
  const html = `
    <section class="page-hero"><div class="container">
      <div class="breadcrumb"><a href="/${lang}/evidence" data-link>${t('Evidence','运行证据')}</a> / <span>${run.run_id}</span></div>
      <span class="eyebrow eyebrow-blue">${run.version} · ${t('MUJOCO SIMULATION','MUJOCO 仿真')}</span>
      <h1 class="h-section">${pick(run.title, lang)}</h1>
      <p class="lead">${pick(run.notes, lang)}</p>
      <div class="metrics-strip">
        ${[[run.samples_archived,'Samples archived','归档样品'],[run.events_count.toLocaleString(),'Recorded events','记录事件'],
          [`${run.audited_trajectories}/${run.applied_trajectories}`,'Applied paths audited','已审计的应用轨迹'],
          [run.strategy || '—','Scheduling','调度策略']].map(([value,en,cn]) =>
            `<div class="metric-block"><span class="metric-figure">${value}</span><span class="metric-label">${t(en,cn)}</span></div>`).join('')}
      </div>
    </div></section>
    <div class="container section">
      <div id="run-detail-viewer"></div>
      <h2 class="h-sub benchmark-heading">${t('Evidence files','证据文件')}</h2>
      <div class="table-wrap"><table class="data-table"><thead><tr><th>${t('Artifact','证据项')}</th><th>${t('Access','公开状态')}</th></tr></thead>
        <tbody>${rows.map(([en,cn,value]) => `<tr><th>${t(en,cn)}</th><td>${[].concat(value || []).filter(Boolean).map((path,i) =>
          `<a class="link-editorial artifact-link" href="${assetUrl(path)}">${t('Open file','打开文件')}${Array.isArray(value) ? ` ${i+1}` : ''} ↗</a>`).join('') ||
          `<span class="tag">${t('Unavailable','暂无公开文件')}</span>`}</td></tr>`).join('')}</tbody>
      </table></div>
    </div>`;
  return { html, mount: root => mountRunViewer(root.querySelector('#run-detail-viewer'), run, lang, data.assets) };
}
