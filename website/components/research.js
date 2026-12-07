import { assetUrl } from '../js/paths.js';

export const homeSections = [
  ['sec-vision', 'Research vision', '研究愿景'],
  ['sec-pipeline', 'Core architecture', '核心架构'],
  ['sec-experiments', 'Featured experiments', '代表实验'],
  ['sec-capabilities', 'Capabilities', '技术能力'],
  ['sec-evidence', 'Validation & traceability', '验证与追溯'],
  ['sec-roadmap', 'Research trajectory', '研究路线']
];

export function runSlot(run, data, lang, id) {
  const zh = lang === 'zh';
  const asset = data.assets.get(run.media.overview);
  const href = assetUrl(asset?.src || run.events || run.report);
  return `<div id="${id}" class="replay-slot" data-run-slot>
    ${asset ? `<img src="${assetUrl(asset.poster)}" width="${asset.resolution[0]}" height="${asset.resolution[1]}"
      loading="lazy" alt="${zh ? '归档仿真录像画面' : 'Frame from the archived simulation'}">` : ''}
    <div class="replay-slot-copy"><p class="mono">${run.run_id}</p>
      <a class="btn btn-primary" href="${href}" data-inline-run="${run.run_id}"><span aria-hidden="true">▶</span>
        ${zh ? '打开运行回放' : 'Open run replay'}</a>
    </div></div>`;
}

export function architecture(lang, copy, compact = false) {
  const zh = lang === 'zh';
  return `<figure class="system-diagram ${compact ? 'is-compact' : ''}" aria-label="${zh ? 'ChemClaw 系统架构及状态反馈' : 'ChemClaw system architecture and feedback'}">
    <ol class="system-stages">
      ${copy.stages.map(([name, detail]) => `<li><strong>${name}</strong><span>${detail}</span></li>`).join('')}
    </ol>
    <figcaption class="system-feedback"><span aria-hidden="true">↶</span><div><strong>${copy.feedbackTitle}</strong>
      <p>${copy.feedback}</p></div></figcaption>
  </figure>`;
}

export function scheduleComparison(benchmark, lang) {
  const zh = lang === 'zh';
  const b1 = benchmark.rows.find(row => row.strategy === 'B1');
  const b2 = benchmark.rows.find(row => row.strategy === 'B2');
  const reduction = ((1 - b2.time_s / b1.time_s) * 100).toFixed(1);
  const points = (b2.utilization - b1.utilization).toFixed(1);
  const tips = b2.tips - b1.tips;
  const values = [
    [zh ? '仿真时长' : 'Simulated campaign time', b1.time_s, b2.time_s, 's'],
    [zh ? '搅拌站利用率' : 'Stirrer utilization', b1.utilization, b2.utilization, '%'],
    [zh ? '已用枪头' : 'Tips used', b1.tips, b2.tips, ''],
    [zh ? '已归档样品' : 'Archived samples', b1.samples, b2.samples, '']
  ];
  return `<figure class="schedule-figure">
    <figcaption><strong>${zh ? 'B1 与 B2 的调度取舍' : 'Scheduling trade-offs for B1 and B2'}</strong>
      <p>${zh ? `B2 的仿真时长缩短约 ${reduction}%，搅拌站利用率提高 ${points} 个百分点，增加使用 ${tips} 支枪头。两次运行归档样品相同。`
        : `B2 reduced simulated campaign time by ${reduction}% and raised stirrer utilization by ${points} percentage points. It used ${tips} more tips and archived the same number of samples.`}</p>
    </figcaption>
    <div class="schedule-grid">${values.map(([label,a,b,unit]) => `
      <section><h3>${label}</h3>${[[a,'B1'],[b,'B2']].map(([value,strategy]) =>
        `<div class="schedule-row"><span>${strategy}</span><span class="schedule-bar ${strategy.toLowerCase()}" aria-hidden="true" style="--bar:${value / Math.max(a,b) * 100}%"></span>
        <strong>${value.toLocaleString('en-US')}${unit === '%' ? unit : unit ? ' ' + unit : ''}</strong></div>`).join('')}</section>`).join('')}</div>
    <p class="schedule-provenance">${zh ? '基准运行' : 'Benchmark runs'} · <span>B1 ${b1.run_id}</span> · <span>B2 ${b2.run_id}</span>
      · <a href="${assetUrl(benchmark.source)}">${zh ? '来源记录' : 'Source record'}</a></p>
  </figure>`;
}
