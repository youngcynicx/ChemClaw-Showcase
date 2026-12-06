import { assetUrl } from '../js/paths.js';

export const homeSections = [
  ['sec-vision', 'Research vision', '研究愿景'],
  ['sec-pipeline', 'Architecture', '系统架构'],
  ['sec-experiments', 'Experiments', '代表实验'],
  ['sec-capabilities', 'Capabilities', '技术能力'],
  ['sec-evidence', 'Evidence', '验证证据'],
  ['sec-roadmap', 'Roadmap', '研究路线']
];

export const stories = {
  zif8: {
    name: ['Layout generalization', '跨布局泛化'],
    question: ['Can one experimental protocol carry across differently arranged workcells?', '同一套实验协议能否在不同布局的工作台上执行？'],
    finding: ['Grid, Services, and Split ran the same protocol. The archived runs record module moves, rejected candidates, applied trajectories, and sample ledgers.', 'Grid、Services 和 Split 使用同一套协议。归档记录包含模块移动、被拒候选、已应用轨迹与样品账目。']
  },
  stober: {
    name: ['Reaction-aware resource scheduling', '反应感知的资源调度'],
    question: ['How can overlapping reactions share a stirrer and reagent pools without losing track of individual sample clocks?', '多个反应重叠时，如何共享搅拌设备与试剂池，同时保持各自的样品时钟？'],
    finding: ['Independent reaction clocks and three stirring positions let the scheduler prepare later samples during active reactions and account for ethanol across separate containers.', '独立反应时钟与三个搅拌工位使调度器能在反应期间准备后续样品，并追踪不同容器中的乙醇账目。']
  },
  'cross-material': {
    name: ['Continuous multi-material execution', '跨材料连续执行'],
    question: ['Can one workcell change material systems while carrying its execution state forward?', '同一工作台切换材料体系时，能否完整继承运行状态？'],
    finding: ['Full ZIF-8, full Stöber SiO₂, and a short ZIF-8 follow-up share two FR3 arms, one workcell, and one Spatial API. State readback reconciles each handoff.', '完整 ZIF-8、完整 Stöber SiO₂ 与后续 ZIF-8 小批次共享双 FR3、同一工作台与同一 Spatial API。两次交接均经过状态读回复核。']
  }
};
export const localized = (text, lang) => text[lang === 'zh' ? 1 : 0];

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

const stages = [
  ['Experimental intent','实验意图','Define samples, dependencies, and allowable operations.','定义样品、依赖与允许的操作。'],
  ['Protocol compiler','协议编译器','Compile the protocol into an executable dependency graph.','将协议编译为可执行的依赖图。'],
  ['Workspace compiler + scheduler','工作空间编译与调度','Assign modular Docks and schedule shared devices, reagents, and reaction clocks.','分配模块化 Dock，调度共享设备、试剂与反应时钟。'],
  ['Spatial API + motion planning','Spatial API 与运动规划','Resolve semantic targets in the world frame and check dual-arm trajectories.','将语义目标解算到世界坐标系，并核验双臂轨迹。'],
  ['Robotic execution','机器人执行','Coordinate FR3 arms, tooling, and process devices on one workcell.','在同一工作台上协调 FR3 双臂、操作工具与工艺设备。'],
  ['Evidence + world state','证据与世界状态','Record applied trajectories, sample lineage, inventory, and state readback.','记录已应用轨迹、样品谱系、库存与状态读回。']
];

export function architecture(lang, compact = false) {
  const zh = lang === 'zh';
  return `<figure class="system-diagram ${compact ? 'is-compact' : ''}" aria-label="${zh ? 'ChemClaw 系统架构及状态反馈' : 'ChemClaw system architecture and feedback'}">
    <ol class="system-stages">
      ${stages.map(([en, cn, explain, explainZh]) => `<li><strong>${zh ? cn : en}</strong>
        ${compact ? '' : `<span>${zh ? explainZh : explain}</span>`}</li>`).join('')}
    </ol>
    <figcaption class="system-feedback"><span aria-hidden="true">↶</span><div><strong>${zh ? '执行反馈回路' : 'Execution feedback'}</strong>
      <p>${zh ? '世界状态 → 状态读回 → 重规划 → 再执行。顶视感知是后续实机集成方向。'
        : 'World state → state readback → replanning → execution. Overhead perception is planned for physical integration.'}</p></div></figcaption>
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
