import { renderVisionReconfigSVG } from '../components/diagrams.js';

export function renderCapabilitiesPage({ lang, data }) {
  const zh = lang === 'zh';
  const t = (en, cn) => zh ? cn : en;
  const run = data.runs.runs.find(entry => entry.run_id === data.runs.featured_run_id);
  const href = `/${lang}/evidence/${run.run_id}`;
  const sections = [
    ['reconstruction', 'Workspace reconstruction', '工作空间自主重构',
      'The planner searches dock assignments, checks candidates before motion, and recomputes operation targets after each confirmed module move.',
      '规划器搜索 Dock 分配方案，在运动前检查候选，并在确认模块移动后重新计算操作目标。'],
    ['scheduling', 'Adaptive scheduling', '自适应实验调度',
      'The unified scheduler uses process dependencies, independent reaction clocks and resource availability to interleave preparation with stirring. Compare the applied runs in the scheduling benchmark.',
      '统一调度器根据工艺依赖、独立反应时钟及资源可用性，在搅拌期间安排准备操作。调度基准提供已应用运行对照。'],
    ['kinematics', 'Kinematics & Safe Transfer', '运动学与安全转移',
      'The planner evaluates candidate transfers against the simulated workcell geometry. The independent audit checks applied trajectories using recorded readbacks.',
      '规划器依据仿真工作台几何检查候选转移。独立审计以记录读回核对已应用轨迹。'],
    ['traceability', 'Experimental traceability', '实验过程可追溯性',
      'The public archive links run reports, sample and inventory tables, event sequences and synchronized recording frames to the same run ID.',
      '公开档案把运行报告、样品与物料账目、事件序列及同步录像帧绑定到同一个运行编号。']
  ];
  return {
    html: `
      <section class="page-hero"><div class="container">
        <span class="eyebrow eyebrow-blue">${t('TECHNICAL CAPABILITIES','核心能力')}</span>
        <h1 class="h-section">${t('Engineering a reconfigurable workcell','可重构工作台的工程能力')}</h1>
        <p class="lead">${t('From assigning docks to verifying applied motion and tracing sample history.',
          '从分配 Dock、核验已应用的运动，到追踪样品历史。')}</p>
      </div></section>
      <nav class="sticky-subnav" aria-label="${t('Capabilities navigation','能力章节导航')}">
        <div class="container sticky-subnav-inner">
          ${sections.map(([id,en,cn]) => `<a class="subnav-pill" href="#${id}">${t(en,cn)}</a>`).join('')}
        </div>
      </nav>
      <div class="container section">
        ${sections.map(([id,en,cn,textEn,textCn], index) => `
          <section class="capability-section grid-12" id="${id}">
            <div class="${index === 0 ? 'col-5' : 'col-12'}">
              <span class="cap-big-num">0${index + 1}</span><h2 class="h-sub">${t(en,cn)}</h2>
              <p>${t(textEn,textCn)}</p>
              ${index === 1 ? `<a class="link-editorial" href="/${lang}/evidence#benchmarks" data-link>${t('Compare scheduling runs','对照调度运行')} →</a>` :
                `<a class="link-editorial" href="${href}" data-link>${t('Inspect cross-material evidence','查看跨材料证据')} →</a>`}
            </div>
            ${index === 0 ? `<figure class="col-7 panel-card">${renderVisionReconfigSVG(lang)}
              <figcaption>${t('Schematic of dock reassignment','Dock 重分配示意图')}</figcaption></figure>` : ''}
          </section>`).join('')}
      </div>`,
    mount: () => {}
  };
}
