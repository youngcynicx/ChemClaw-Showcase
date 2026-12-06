// Bilingual UI strings (English default, complete Chinese parity)
export const UI = {
  en: {
    nav: [
      { num: '01', id: 'platform', label: 'Platform' },
      { num: '02', id: 'experiments', label: 'Experiments' },
      { num: '03', id: 'capabilities', label: 'Capabilities' },
      { num: '04', id: 'evidence', label: 'Evidence' },
      { num: '05', id: 'development', label: 'Development' },
      { num: '06', id: 'resources', label: 'Resources' }
    ],
    hero: {
      projectTag: 'RESEARCH PROJECT · 2026',
      domainTag: 'GENERAL-PURPOSE AUTONOMOUS WET-LAB ROBOTICS',
      title: 'A Reconfigurable Platform for Autonomous Wet-Lab Experimentation',
      subtitle: 'From experimental protocols to autonomous workspace reconstruction and robotic execution.',
      desc: 'ChemClaw Harness is a modular robotic platform designed to make wet-lab experimentation more adaptable, programmable, and reproducible across different material systems.',
      ctaPrimary: 'Explore the Platform',
      ctaSecondary: 'Open Run Viewer',
      mediaTitle: 'Featured MuJoCo Demonstration',
      mediaSub: 'Dual FR3 · Modular Workcell · CLEAN Recording',
      mediaTag1: 'CROSS-MATERIAL CAMPAIGN',
      mediaTag2: 'SIMULATION',
      openFull: 'Open Run Viewer ↗'
    },
    vision: {
      eyebrow: '02 — THE RESEARCH CHALLENGE',
      title: 'Beyond Fixed-Configuration Automation.',
      lead: 'Conventional laboratory automation often relies on predefined workstations, task-specific hardware arrangements, and manually established spatial references.',
      fixedTitle: 'Fixed Workcell',
      fixedMeta: 'Predefined layout · Task-specific configuration · Manual setup',
      reconfigTitle: 'Reconfigurable Workcell',
      reconfigMeta: 'Modular interfaces · Dynamic planning · Protocol-driven execution',
      ourVisionLabel: 'Our Vision',
      ourVisionText: 'A shared robotic infrastructure that can interpret experimental requirements, reconstruct its workspace, and execute diverse wet-lab workflows through a common set of physical and computational interfaces.'
    },
    pipeline: {
      eyebrow: '03 — FROM PROTOCOL TO EXECUTION',
      title: 'How ChemClaw Compiles Experimental Intent into Physical Action.',
      footnote: 'In actual execution, protocol compilation, spatial planning, scheduling, and motion control operate with continuous state feedback, replanning, and exception recovery—not as a rigid one-way pipeline.',
      fullArchLink: 'Inspect Full Closed-Loop Architecture →',
      stages: [
        { num: '01', verb: 'Define', title: 'Experiment Protocol', desc: 'Experimental objectives, formulation matrices, and process constraints.', href: '/platform#compiler' },
        { num: '02', verb: 'Compile', title: 'Workspace Planning', desc: 'Module selection, standardized Dock allocation, and spatial layout.', href: '/platform#workcell' },
        { num: '03', verb: 'Plan', title: 'Task & Motion Planning', desc: 'Resource scheduling, inverse kinematics, and collision verification.', href: '/platform#spatial-api' },
        { num: '04', verb: 'Execute', title: 'Robotic Operation', desc: 'Dual-arm coordination, batch pipetting, and process device operation.', href: '/platform#overview' },
        { num: '05', verb: 'Verify', title: 'Experimental Traceability', desc: 'Reagent inventory, sample lineage, and structured event auditing.', href: '/platform#execution' }
      ]
    },
    experimentsSec: {
      eyebrow: '04 — FEATURED EXPERIMENTS',
      title: 'Validated Across Distinct Material Systems.',
      viewAll: 'All Experiments & Templates →',
      exploreCta: 'Explore Campaign →'
    },
    capabilitiesSec: {
      eyebrow: '05 — CORE CAPABILITIES',
      title: 'Why the Platform Generalizes Beyond Single Protocols.',
      explore: 'Explore capability →',
      items: [
        {
          num: '01',
          id: 'reconstruction',
          title: 'Autonomous Workspace Reconstruction',
          desc: 'Standardized Dock interfaces, modular workcells, spatial reasoning, and dynamic layout planning.'
        },
        {
          num: '02',
          id: 'scheduling',
          title: 'Adaptive Experiment Scheduling',
          desc: 'Protocol DAGs, multi-sample batching, reagent-aware transfers, and process device scheduling.'
        },
        {
          num: '03',
          id: 'kinematics',
          title: 'Kinematics & Motion Planning',
          desc: 'Dynamic target resolution, inverse kinematics, collision checking, and safe continuous transfer.'
        },
        {
          num: '04',
          id: 'traceability',
          title: 'Experimental Traceability',
          desc: 'Sample lineage, reagent inventory, event-based execution records, and human-readable feedback.'
        }
      ]
    },
    evidenceSec: {
      eyebrow: '06 — SELECTED ENGINEERING RESULTS · v0.4.1',
      title: 'Reproducible Execution Records, Not Isolated Clips.',
      disclaimer: 'Scope Notice: The v0.4.1 figures describe one MuJoCo campaign. Material properties require physical measurement.',
      cta: 'View All Validation Evidence →'
    },
    roadmapSec: {
      eyebrow: '07 — DEVELOPMENT ROADMAP',
      title: 'From Simulation to General-Purpose Experimentation',
      fullLink: 'Version History & Release Notes →'
    },
    footer: {
      navTitle: 'Portal Sections',
      resTitle: 'Research Resources',
      contactTitle: 'Project Identity',
      statusPrefix: 'STATUS:'
    },
    common: {
      overview: 'Overview',
      technical: 'Technical Details',
      relatedResearch: 'Related Research',
      runArchive: 'Run Archive',
      backToEvidence: '← Back to Evidence Archive',
      openViewer: 'Launch Run Viewer',
      timelineVerified: 'Timeline Verified',
      timelineUnverified: 'Unverified Sync · Locked',
      singleView: 'Single View',
      multiView: 'Multi-View',
      synced: 'Synchronized',
      unsynced: 'Independent Playback',
      overviewCam: 'Overview',
      overheadCam: 'Overhead',
      webFeedback: 'Web Feedback',
      eventTimeline: 'Event Timeline',
      play: 'Play',
      pause: 'Pause',
      downloadOnDemand: 'On-Demand Raw Artifacts'
    }
  },
  zh: {
    nav: [
      { num: '01', id: 'platform', label: '平台架构' },
      { num: '02', id: 'experiments', label: '实验展示' },
      { num: '03', id: 'capabilities', label: '核心能力' },
      { num: '04', id: 'evidence', label: '验证与证据' },
      { num: '05', id: 'development', label: '版本演进' },
      { num: '06', id: 'resources', label: '资源与文档' }
    ],
    hero: {
      projectTag: '科研平台 · 2026',
      domainTag: '通用自主湿实验机器人系统',
      title: '面向自主湿实验的可重构机器人平台',
      subtitle: '从实验协议出发，实现工作空间自主重构与双臂机器人精确执行。',
      desc: 'ChemClaw Harness 是一套模块化自主湿实验机器人平台，致力于让跨材料体系的湿实验过程更加可适应、可编程且完整可复现。',
      ctaPrimary: '探索平台架构',
      ctaSecondary: '打开运行播放器',
      mediaTitle: '精选 MuJoCo 仿真演示',
      mediaSub: '双臂 FR3 · 模块化工作台 · CLEAN 录像',
      mediaTag1: '跨材料连续任务',
      mediaTag2: '仿真验证',
      openFull: '打开完整 Run Viewer ↗'
    },
    vision: {
      eyebrow: '02 — 研究挑战与愿景',
      title: '超越固定配置的实验自动化。',
      lead: '传统实验自动化往往依赖固定工位、专用设备布局及人工建立的空间坐标。',
      fixedTitle: '固定工作台 (Fixed Workcell)',
      fixedMeta: '预定义布局 · 任务专用硬件配置 · 人工示教标定',
      reconfigTitle: '可重构工作台 (Reconfigurable Workcell)',
      reconfigMeta: '标准模块化接口 · 动态空间规划 · 协议驱动执行',
      ourVisionLabel: '研究愿景',
      ourVisionText: 'ChemClaw 希望将实验空间本身转化为可编程、可重构的对象，让机器人能够根据实验需求自主规划模块布局、生成操作目标并通过统一的物理与计算接口完成多样化湿实验流程。'
    },
    pipeline: {
      eyebrow: '03 — 从实验协议到物理执行',
      title: '五阶段工作流：将实验意图编译为可审计的机器人操作。',
      footnote: '注：真实系统中的协议编译、空间规划、任务调度与运动控制并非单向线性流水线，而是包含实时状态反馈、动态重规划与异常恢复的闭环架构。',
      fullArchLink: '查看完整闭环系统架构 →',
      stages: [
        { num: '01', verb: '定义 Define', title: '实验协议', desc: '实验目标、配方矩阵及工艺时间与设备约束。', href: '/platform#compiler' },
        { num: '02', verb: '编译 Compile', title: '工作空间规划', desc: '模块选择、标准 Dock 槽位分配与空间布局解算。', href: '/platform#workcell' },
        { num: '03', verb: '规划 Plan', title: '任务与运动规划', desc: '资源调度、逆运动学求解与三维碰撞检查。', href: '/platform#spatial-api' },
        { num: '04', verb: '执行 Execute', title: '机器人操作', desc: '双臂协同作业、批量移液与工艺设备操作。', href: '/platform#overview' },
        { num: '05', verb: '验证 Verify', title: '实验过程可追溯性', desc: '试剂库存台账、父子样品谱系与事件审计。', href: '/platform#execution' }
      ]
    },
    experimentsSec: {
      eyebrow: '04 — 代表性实验展示',
      title: '跨材料体系的系统级验证。',
      viewAll: '查看全部实验与统一模板 →',
      exploreCta: '深入实验详情 →'
    },
    capabilitiesSec: {
      eyebrow: '05 — 核心技术能力',
      title: '支撑多协议泛化的四大底层工程支柱。',
      explore: '查看技术专题 →',
      items: [
        {
          num: '01',
          id: 'reconstruction',
          title: '工作空间自主重构',
          desc: '标准化 Dock 接口、模块化工作台、空间推理与动态布局规划。'
        },
        {
          num: '02',
          id: 'scheduling',
          title: '自适应实验调度',
          desc: '实验协议 DAG、多样品批量化、试剂感知移液与工艺设备调度。'
        },
        {
          num: '03',
          id: 'kinematics',
          title: '运动学与安全路径规划',
          desc: '动态语义目标解算、逆运动学、碰撞检测与安全连续转移。'
        },
        {
          num: '04',
          id: 'traceability',
          title: '实验过程可追溯性',
          desc: '父子样品数字档案、试剂库存、事件驱动执行日志与 Web 程序反馈。'
        }
      ]
    },
    evidenceSec: {
      eyebrow: '06 — 精选工程验证数据 · v0.4.1',
      title: '以可核查的运行证据建立科研可信度。',
      disclaimer: '口径声明：以上数据来自 v0.4.1 同一轮 MuJoCo 仿真。材料性能需经实物测量。',
      cta: '查阅完整验证与证据档案 →'
    },
    roadmapSec: {
      eyebrow: '07 — 研究演进路线',
      title: '从仿真验证走向通用自主实验平台',
      fullLink: '完整版本历史与发布说明 →'
    },
    footer: {
      navTitle: '门户栏目',
      resTitle: '科研资源',
      contactTitle: '项目身份',
      statusPrefix: '当前状态：'
    },
    common: {
      overview: '概览视图',
      technical: '技术详情',
      relatedResearch: '相关研究内容',
      runArchive: '运行档案',
      backToEvidence: '← 返回验证证据档案',
      openViewer: '启动 Run Viewer',
      timelineVerified: '时间轴同步已验证',
      timelineUnverified: '未验证映射 · 同步已锁定',
      singleView: '单视角',
      multiView: '多视角并排',
      synced: '已开启同步播放',
      unsynced: '独立播放模式',
      overviewCam: '主视角 Overview',
      overheadCam: '俯视角 Overhead',
      webFeedback: 'Web 程序反馈',
      eventTimeline: '事件时间轴导航',
      play: '播放',
      pause: '暂停',
      downloadOnDemand: '按需下载原始运行证据'
    }
  }
};

export function pick(obj, lang) {
  if (!obj) return '';
  if (typeof obj === 'string') return obj;
  return obj[lang] || obj.en || '';
}
