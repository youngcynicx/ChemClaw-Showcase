import { UI, pick } from '../js/i18n.js';
import { renderClosedLoopArchitectureSVG } from '../components/diagrams.js';

export function renderPlatformPage(ctx) {
  const { lang } = ctx;
  const zh = lang === 'zh';

  let depth = 'overview'; // 'overview' | 'technical'

  const sections = [
    { id: 'overview', label: zh ? '01 系统全景' : '01 System Overview' },
    { id: 'architecture', label: zh ? '02 闭环架构' : '02 System Architecture' },
    { id: 'workcell', label: zh ? '03 模块化工作台' : '03 Modular Workcell' },
    { id: 'spatial-api', label: zh ? '04 空间接口 API' : '04 Spatial API' },
    { id: 'compiler', label: zh ? '05 协议编译器' : '05 Protocol-to-Execution' },
    { id: 'execution', label: zh ? '06 执行基础设施' : '06 Execution Stack' },
    { id: 'real-sim-real', label: zh ? '07 Real–Sim–Real' : '07 Real–Sim–Real' }
  ];

  const html = `
    <section class="page-hero">
      <div class="container">
        <div class="breadcrumb">
          <a href="/${lang}/" data-link>CHEMCLAW</a> <span>/</span>
          <span>01 · ${zh ? '平台架构' : 'PLATFORM'}</span>
        </div>
        <div class="grid-12" style="align-items:end;">
          <div class="col-8">
            <span class="eyebrow eyebrow-blue">${zh ? '系统由什么组成 · 平台技术总览' : 'WHAT THE SYSTEM IS BUILT FROM · ARCHITECTURE'}</span>
            <h1 class="h-section" style="margin-top:10px;">
              ${zh ? '模块化双臂工作台与空间可编程基础设施' : 'Modular Dual-Arm Workcell & Programmable Spatial Infrastructure'}
            </h1>
            <p class="lead" style="margin-top:14px;">
              ${zh
                ? 'Platform 专题系统性说明 ChemClaw 的硬件模块、Spatial API、协议编译器与闭环执行栈，明确区分当前已验证的仿真能力与未来实机视觉闭环边界。'
                : 'A technical reference covering ChemClaw’s physical workcell standards, Spatial API, Protocol Compiler, and closed-loop execution stack—explicitly separating verified v0.4.1 simulation capabilities from planned physical Real–Sim–Real integration.'}
            </p>
          </div>
          <div class="col-4" style="display:flex;justify-content:flex-end;">
            <div class="depth-toggle" role="group" aria-label="Reading Depth">
              <button class="depth-btn active" data-depth="overview">${UI[lang].common.overview}</button>
              <button class="depth-btn" data-depth="technical">${UI[lang].common.technical}</button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <nav class="sticky-subnav" aria-label="Section Navigation">
      <div class="container sticky-subnav-inner">
        ${sections.map((s, i) => `<a class="subnav-pill ${i === 0 ? 'active' : ''}" href="#${s.id}">${s.label}</a>`).join('')}
      </div>
    </nav>

    <div class="container" style="padding-block:48px 80px;">
      <!-- 01 System Overview -->
      <section id="overview" style="scroll-margin-top:130px;padding-bottom:48px;border-bottom:1px solid var(--rule);">
        <span class="section-index">01 — SYSTEM OVERVIEW</span>
        <h2 class="h-sub" style="margin-bottom:16px;">${zh ? '双 Franka Research 3、标准工作台与分层控制系统' : 'Dual Franka Research 3, Standardized Bench & Control Stack'}</h2>
        <div class="grid-12">
          <div class="col-7">
            <p style="margin-top:0;color:var(--ink-secondary);">
              ${zh
                ? 'ChemClaw 采用对称双 7-DoF Franka Research 3 机械臂架构，围绕一块包含 标准化机械 Dock 槽位的模块化实验桌面协同作业。左臂与右臂共享中央工艺区，同时各自拥有独立试剂存取包络，从而支持跨材料任务中的并行模块搬运、多瓶开封盖与批量移液。'
                : 'ChemClaw pairs two symmetric 7-DoF Franka Research 3 manipulators around a modular workcell table. Both arms share a central process zone while retaining dedicated staging envelopes—enabling cooperative module transport, multi-vial uncapping, and batched liquid transfers across material systems.'}
            </p>
            <div class="tech-only" style="display:none;margin-top:14px;padding:16px;background:var(--paper-subtle);border-left:2px solid var(--blue);font-family:var(--font-mono);font-size:12px;">
              <div>ROBOT_MODEL: Dual Franka Research 3 (7-DoF × 2)</div>
              <div>WORKCELL: Modular Dock interfaces</div>
              <div>ARCHIVED LAYOUTS: Grid · Services · Split · shared_v041</div>
            </div>
          </div>
          <div class="col-5">
            <div class="table-wrap">
              <table class="data-table">
                <thead>
                  <tr><th>${zh ? '子系统' : 'Subsystem'}</th><th>${zh ? '展示形式 / 实现' : 'Implementation'}</th></tr>
                </thead>
                <tbody>
                  <tr><td><strong>Dual FR3</strong></td><td>${zh ? '7-DoF 双臂协作 + 移液/夹爪工具头' : 'Dual 7-DoF arms + pipette/gripper EEF'}</td></tr>
                  <tr><td><strong>Modular Docks</strong></td><td>${zh ? '标准机械与逻辑定位槽' : 'Standardized kinematic docks'}</td></tr>
                  <tr><td><strong>Spatial API</strong></td><td>${zh ? 'SE(3) 局部到世界坐标实时解算' : 'Dynamic SE(3) local-to-world frame solver'}</td></tr>
                  <tr><td><strong>Audit Runtime</strong></td><td>${zh ? '事件日志 + Web 反馈 + 轨迹审计' : 'Event JSONL + Web Workbench + Motion Audit'}</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <!-- 02 Closed-Loop Architecture -->
      <section id="architecture" style="scroll-margin-top:130px;padding-block:48px;border-bottom:1px solid var(--rule);">
        <span class="section-index">02 — CLOSED-LOOP SYSTEM ARCHITECTURE</span>
        <h2 class="h-sub" style="margin-bottom:12px;">${zh ? '具备状态反馈、重规划与异常恢复的闭环执行架构' : 'Closed-Loop Execution with State Feedback, Replanning & Recovery'}</h2>
        <p style="color:var(--ink-secondary);max-width:74ch;margin:0 0 22px;">
          ${zh
            ? '实验协议、空间编译、任务调度与运动规划之间并非单向开环。碰撞检测拒绝不可行路径时会触发局部重规划；运行期事件与库存状态持续回流至调度器，保障中断恢复与跨材料交接的状态一致性。'
            : 'Protocol compilation, workspace planning, scheduling, and motion generation are coupled through active feedback channels. Infeasible paths trigger pre-execution rejection and waypoint fallback, while continuous state telemetry maintains recovery consistency across campaign transitions.'}
        </p>
        ${renderClosedLoopArchitectureSVG(lang)}
      </section>

      <!-- 03 Modular Workcell -->
      <section id="workcell" style="scroll-margin-top:130px;padding-block:48px;border-bottom:1px solid var(--rule);">
        <span class="section-index">03 — MODULAR WORKCELL</span>
        <h2 class="h-sub" style="margin-bottom:16px;">${zh ? '标准 Dock、可换装模块与工艺设备对照' : 'Standardized Docks, Swappable Modules & Process Hardware'}</h2>
        <div class="grid-12">
          <div class="col-4 panel-card">
            <span class="tag tag-blue">DOCK INTERFACE</span>
            <h3 style="margin:12px 0 8px;font-size:17px;">${zh ? '统一物理与逻辑 Dock' : 'Unified Kinematic Dock'}</h3>
            <p style="margin:0;font-size:14px;color:var(--ink-secondary);">
              ${zh ? '每个模块底部具备统一机械定位特征与逻辑几何清单，机器人可在任意空闲 Dock 之间自主搬运并立即更新占用状态。' : 'Every bench module shares a common mechanical footprint and geometric manifest, enabling autonomous relocation across free docks with immediate occupancy tracking.'}
            </p>
          </div>
          <div class="col-4 panel-card">
            <span class="tag tag-sage">REAGENT & VIAL RACKS</span>
            <h3 style="margin:12px 0 8px;font-size:17px;">${zh ? '试剂架、瓶架与枪头盒' : 'Reagent, Vial & Tip Modules'}</h3>
            <p style="margin:0;font-size:14px;color:var(--ink-secondary);">
              ${zh ? '内部槽位坐标均以模块局部坐标系定义，更换布局无需重新人工示教单个样品瓶位姿。' : 'All well, vial, and tip positions are authored in module-local coordinates—eliminating manual per-vial re-teaching whenever layouts change.'}
            </p>
          </div>
          <div class="col-4 panel-card">
            <span class="tag">PROCESS HARDWARE</span>
            <h3 style="margin:12px 0 8px;font-size:17px;">${zh ? '工艺设备模块（老化 / 搅拌）' : 'Process Devices (Aging / Stirring)'}</h3>
            <p style="margin:0;font-size:14px;color:var(--ink-secondary);">
              ${zh ? '支持 ZIF-8 独立老化架与 Stöber 三位磁力搅拌器按需接入；v0.4.1 进一步抽象统一工艺设备调度接口与标准试剂瓶体系。' : 'Supports ZIF-8 aging racks and the Stöber 3-position magnetic stirrer as modular bench citizens; v0.4.1 generalizes this into a unified process-device scheduler.'}
            </p>
          </div>
        </div>
      </section>

      <!-- 04 Spatial API -->
      <section id="spatial-api" style="scroll-margin-top:130px;padding-block:48px;border-bottom:1px solid var(--rule);">
        <span class="section-index">04 — SPATIAL API</span>
        <h2 class="h-sub" style="margin-bottom:14px;">${zh ? '动态坐标变换树与语义操作目标解算' : 'Dynamic SE(3) Transform Tree & Semantic Target Resolution'}</h2>
        <div class="grid-12">
          <div class="col-6">
            <p style="margin-top:0;color:var(--ink-secondary);">
              ${zh
                ? '实验协议只引用语义标识（例如 reagent_rack:zn_stock_2 或 stirrer:slot_s1），从不硬编码全局 XYZ 坐标。每当工作空间重构移动模块至新 Dock，Spatial API 自动合成全局变换矩阵并重新生成运动规划目标与碰撞包围盒。'
                : 'Protocols reference semantic targets (e.g., reagent_rack:zn_stock_2 or stirrer:slot_s1) rather than hard-coded world coordinates. Whenever workspace reconstruction docks a module to a new slot, Spatial API recomputes global SE(3) frames and collision volumes automatically.'}
            </p>
          </div>
          <div class="col-6">
            <div style="background:var(--stage);color:var(--stage-ink);padding:18px 20px;font-family:var(--font-code);font-size:12px;line-height:1.7;border:1px solid var(--ink);">
              <div style="color:#91A9A2;">// Spatial API Dynamic Target Resolution</div>
              <div>T_world_vial = T_world_dock("D06")</div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;* T_dock_module("vial_rack_9x")</div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;* T_module_slot("F04_cap_approach")</div>
              <div style="color:#7FA1F5;margin-top:8px;">→ IK_solve(FR3_R, T_world_vial)</div>
            </div>
          </div>
        </div>
      </section>

      <!-- 05 Protocol-to-Execution -->
      <section id="compiler" style="scroll-margin-top:130px;padding-block:48px;border-bottom:1px solid var(--rule);">
        <span class="section-index">05 — PROTOCOL COMPILER & DAG</span>
        <h2 class="h-sub" style="margin-bottom:14px;">${zh ? '将材料配方与工艺约束编译为可执行任务图' : 'Compiling Material Formulations & Process Constraints into Execution DAGs'}</h2>
        <p style="color:var(--ink-secondary);max-width:74ch;">
          ${zh
            ? 'Protocol Compiler 解析配方矩阵、前驱体依赖、老化/搅拌时长约束以及枪头同源相容性规则，生成带时间窗约束的有向无环图（DAG），并交由 Campaign Scheduler 按 B0 / B1 / B2 策略展开为双臂动作序列。'
            : 'The Protocol Compiler parses formulation matrices, precursor dependencies, aging/stirring duration constraints, and homologous tip-compatibility rules into a timed DAG, which the Campaign Scheduler lowers under B0, B1, or B2 batching policies.'}
        </p>
      </section>

      <!-- 06 Execution Infrastructure -->
      <section id="execution" style="scroll-margin-top:130px;padding-block:48px;border-bottom:1px solid var(--rule);">
        <span class="section-index">06 — EXECUTION INFRASTRUCTURE</span>
        <h2 class="h-sub" style="margin-bottom:14px;">${zh ? 'Scheduler、Runtime 与 Web 程序反馈工作台' : 'Scheduler, Runtime Engine & Web Workbench'}</h2>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>${zh ? '层级' : 'Layer'}</th><th>${zh ? '核心职责' : 'Responsibility'}</th><th>${zh ? '产出运行证据' : 'Audit Artifacts'}</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Campaign Scheduler</strong></td><td>${zh ? '跨任务资源锁管理、批量移液编排、设备槽位轮转' : 'Cross-campaign resource locks, batch pipetting, device multiplexing'}</td><td><span class="code-inline">schedule_dag.json</span></td></tr>
              <tr><td><strong>Motion & Control Runtime</strong></td><td>${zh ? '双 FR3 逆运动学、碰撞检测、Safe Transfer 连续转移' : 'Dual-FR3 IK, collision checking, Safe Transfer with fallback'}</td><td><span class="code-inline">audit.json</span></td></tr>
              <tr><td><strong>Web Workbench & Ledger</strong></td><td>${zh ? '实时库存、父子样品谱系、人类可读反馈与断点恢复' : 'Live inventory, parent-child sample lineage, checkpoint recovery'}</td><td><span class="code-inline">events.jsonl</span>, <span class="code-inline">report.json</span></td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- 07 Real-to-Sim-to-Real Architecture -->
      <section id="real-sim-real" style="scroll-margin-top:130px;padding-top:48px;">
        <span class="section-index">07 — REAL-TO-SIM-TO-REAL ARCHITECTURE</span>
        <h2 class="h-sub" style="margin-bottom:14px;">${zh ? '从仿真验证走向顶部视觉闭环的清晰边界' : 'Explicit Boundary Between Simulation-Validated Core and Physical Vision Closed-Loop'}</h2>
        <div class="grid-12">
          <div class="col-6 panel-card" style="border-top:2.5px solid var(--sage-deep);">
            <span class="tag tag-sage">${zh ? '当前已完成 · v0.4.1 仿真验证' : 'CURRENTLY VALIDATED · v0.4.1 SIMULATION'}</span>
            <h3 style="margin:12px 0 8px;font-size:18px;">${zh ? '全栈空间重构、调度与轨迹审计' : 'Full-Stack Spatial Reconstruction, Scheduling & Motion Audit'}</h3>
            <ul style="margin:0;padding-left:18px;color:var(--ink-secondary);line-height:1.7;">
              <li>${zh ? '标准物理 Dock 与 Spatial API 坐标变换体系' : 'Standardized Dock interfaces and dynamic Spatial API transform tree'}</li>
              <li>${zh ? 'ZIF-8 与 Stöber SiO₂ 跨材料连续仿真与状态持久化' : 'Continuous ZIF-8 → Stöber SiO₂ → ZIF-8 simulation with persistent state'}</li>
              <li>${zh ? 'Safe Transfer 规划器与应用轨迹独立审计' : 'Safe Transfer planner with independent auditing of applied trajectories'}</li>
            </ul>
          </div>
          <div class="col-6 panel-card" style="border-top:2.5px solid var(--blue);">
            <span class="tag tag-blue">${zh ? '后续演进 · v0.5 REAL–SIM–REAL' : 'PLANNED ROADMAP · v0.5 REAL–SIM–REAL'}</span>
            <h3 style="margin:12px 0 8px;font-size:18px;">${zh ? '顶部视觉定位与实机零人工示教迁移' : 'Overhead Vision Perception & Physical Bench Reconstruction'}</h3>
            <ul style="margin:0;padding-left:18px;color:var(--ink-secondary);line-height:1.7;">
              <li>${zh ? '顶部 RGB-D 视觉识别实体模块位姿并实时同步至数字孪生' : 'Overhead RGB-D module pose estimation synced into the simulation twin'}</li>
              <li>${zh ? '在仿真中预演并审计轨迹后下发实体双 FR3 执行，大幅减少人工标定示教' : 'Sim-first trajectory auditing before physical dual-FR3 execution to minimize manual teaching'}</li>
              <li>${zh ? '实机视觉闭环异常处理与物理试剂瓶液面反馈' : 'Physical visual closed-loop error handling and real bottle liquid-level sensing'}</li>
            </ul>
          </div>
        </div>
      </section>

      <!-- Related Research -->
      <div class="related-band">
        <span class="eyebrow">${UI[lang].common.relatedResearch}</span>
        <div class="related-grid">
          <a class="related-card" href="/${lang}/experiments/cross-material" data-link>
            <span>${zh ? '跨材料连续实验：共享工作台实战' : 'Cross-Material Campaign: Shared Workcell in Action'}</span>
            <span class="mono">→</span>
          </a>
          <a class="related-card" href="/${lang}/capabilities#reconstruction" data-link>
            <span>${zh ? '核心能力：工作空间自主重构与 Dock 规划' : 'Capability: Autonomous Workspace Reconstruction'}</span>
            <span class="mono">→</span>
          </a>
          <a class="related-card" href="/${lang}/evidence" data-link>
            <span>${zh ? '验证与证据：布局对照与轨迹审计档案' : 'Evidence Archive: Layout Comparison & Motion Audits'}</span>
            <span class="mono">→</span>
          </a>
        </div>
      </div>
    </div>
  `;

  function mount(root) {
    const depthBtns = root.querySelectorAll('.depth-btn');
    const techBlocks = root.querySelectorAll('.tech-only');
    depthBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        depth = btn.dataset.depth;
        depthBtns.forEach(b => b.classList.toggle('active', b.dataset.depth === depth));
        techBlocks.forEach(el => {
          el.style.display = depth === 'technical' ? 'block' : 'none';
        });
      });
    });

    const subPills = root.querySelectorAll('.subnav-pill');
    subPills.forEach(pill => {
      pill.addEventListener('click', () => {
        subPills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
      });
    });
    return () => {};
  }

  return { html, mount };
}
