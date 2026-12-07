import { assetUrl } from '../js/paths.js';

function rotate([x, y, z], degrees) {
  const angle = degrees * Math.PI / 180;
  return [x * Math.cos(angle) - y * Math.sin(angle), x * Math.sin(angle) + y * Math.cos(angle), z];
}

const add = (a, b) => a.map((value, i) => value + b[i]);
const millimeters = p => p.map(n => (n * 1000).toFixed(1)).join(', ');

function resolve(input, dock) {
  const seat = add(dock.table_m, [0, 0, input.seat_height_m]);
  const module = add(input.table_world_m, rotate(seat, input.table_yaw_deg));
  const yaw = input.table_yaw_deg + dock.local_yaw_deg;
  return {
    module,
    target: add(module, rotate(input.target_module_m, yaw)),
    yaw: yaw + input.target_local_yaw_deg
  };
}

export function spatialDemo(input, lang) {
  const zh = lang === 'zh';
  const t = (en, cn) => zh ? cn : en;
  const pose = resolve(input, input.docks[0]);
  return `<section class="spatial-demo panel-card" data-spatial>
    <div class="spatial-intro">
      <span class="eyebrow eyebrow-blue">${t('Interactive frame composition', '交互式坐标变换')}</span>
      <h3>${t('Move the rack. Keep the target.', '移动试剂架，保留语义目标')}</h3>
      <p>${t('Select a Dock for the working-solution rack. The same vial identifier resolves to a new world pose.',
        '为工作液架选择 Dock。相同瓶标识将解算出新的世界位姿。')}</p>
      <div class="archive-controls" role="group" aria-label="${t('Select a Dock', '选择 Dock')}">
        ${input.docks.map((dock,i) => `<button type="button" class="btn btn-outline" data-dock="${i}" aria-pressed="${i === 0}">Dock ${dock.id.slice(1).padStart(2,'0')}</button>`).join('')}
      </div>
      <p class="spatial-source">${t('Illustrative remount using archived shared_v041 geometry. Dock choices calculate a pose without planning or executing motion.',
        '示意换装使用归档的 shared_v041 几何参数。选择 Dock 会计算位姿，不执行运动规划或机器人动作。')}
        <a href="${assetUrl('data/showcase/research.json')}">${t('Model inputs', '模型参数')}</a>
      </p>
    </div>
    <div>
      <svg class="dock-plan" viewBox="0 0 455 180" role="img" aria-label="${t('Schematic of the three Dock positions and current rack location','三个 Dock 与当前试剂架位置示意图')}">
        <rect x="22" y="18" width="411" height="130" fill="#e7ecea" stroke="#91a9a2"/>
        <path d="M44 44H410M44 71H410M44 98H410M44 125H410" stroke="#c6d1cc"/>
        ${input.docks.map((dock,i) => `<g transform="translate(${84 + i*142} 81)">
          <rect x="-35" y="-24" width="70" height="48" rx="2" fill="#f6f7f4" stroke="#657977" stroke-dasharray="4 3"/>
          <text x="0" y="48" text-anchor="middle" fill="#202629" font-size="13">${dock.id}</text>
        </g>`).join('')}
        <g data-rack transform="translate(84 81)">
          <rect x="-35" y="-24" width="70" height="48" fill="#3155b8"/>
          <circle cx="-15" cy="0" r="9" fill="white"/><circle cx="11" cy="0" r="7" fill="#a5baff"/>
          <path d="M-15 -15v30m-15-15h30" stroke="#3155b8" stroke-width="1.4"/>
        </g>
      </svg>
      <dl class="spatial-readout" aria-live="polite">
        <div><dt>${t('Semantic target','语义目标')}</dt><dd>${input.target}</dd></div>
        <div><dt>${t('Rack origin · world mm','试剂架原点 · 世界坐标 mm')}</dt><dd data-module-pose>${millimeters(pose.module)}</dd></div>
        <div><dt>${t('Vial pose · world mm / yaw','样品瓶位姿 · 世界坐标 mm / yaw')}</dt><dd data-vial-pose>${millimeters(pose.target)} · ${pose.yaw.toFixed(1)}°</dd></div>
      </dl>
    </div>
  </section>`;
}

export function mountSpatial(root, input) {
  const controls = [...root.querySelectorAll('[data-dock]')];
  for (const button of controls) {
    button.addEventListener('click', () => {
      const index = Number(button.dataset.dock);
      const pose = resolve(input, input.docks[index]);
      controls.forEach(control => control.setAttribute('aria-pressed', String(control === button)));
      root.querySelector('[data-rack]').setAttribute('transform', `translate(${84 + index*142} 81)`);
      root.querySelector('[data-module-pose]').textContent = millimeters(pose.module);
      root.querySelector('[data-vial-pose]').textContent = `${millimeters(pose.target)} · ${pose.yaw.toFixed(1)}°`;
    });
  }
}

export function physicalFoundations(data, lang) {
  const zh = lang === 'zh';
  const t = (en, cn) => zh ? cn : en;
  const asset = data.assets.get(data.runs.hero_asset_id);
  return `<section id="physical-foundations" class="physical-section">
    <span class="eyebrow eyebrow-blue">${t('Physical foundations','实机基础')}</span>
    <h2 class="h-section">${t('From the workbench to the digital twin','从实机工作台到数字孪生')}</h2>
    <div class="foundation-pair">
      <figure><img src="${assetUrl(data.research.physical.src)}" alt="${t('Two robot arms over a modular bench in the v0.1 hardware demonstration','v0.1 实机演示的双臂机器人与模块化工作台')}" width="900" height="504" loading="lazy">
        <figcaption><strong>${t('Physical prototype · v0.1','实机原型 · v0.1')}</strong>
          <p>${t('Dual-arm bench with vial racks and liquid-handling tooling. Frame from the published hardware demo.','双臂工作台配有瓶架与移液工具。画面取自已公开实机演示。')}</p>
          <a class="link-editorial" href="${data.project.links.demo[lang]}">${t('Watch the hardware demo','观看实机演示')} ↗</a></figcaption>
      </figure>
      <figure><img src="${assetUrl(asset.poster)}" alt="${t('The v0.4.1 shared MuJoCo workcell with two FR3 arms and modular racks','v0.4.1 MuJoCo 共享工作台，配有双 FR3 与模块架')}" width="${asset.resolution[0]}" height="${asset.resolution[1]}" loading="lazy">
        <figcaption><strong>${t('Simulation-validated infrastructure · v0.4.1','仿真验证的基础设施 · v0.4.1')}</strong>
          <p>${t('The digital twin supports recorded reconfiguration, resource scheduling, dual-arm motion, and audited campaign execution.','数字孪生支持有记录的空间重构、资源调度、双臂运动与运行审计。')}</p>
          <a class="link-editorial" href="/${lang}/evidence/${data.runs.featured_run_id}" data-link>${t('Inspect simulation evidence','查看仿真证据')} →</a></figcaption>
      </figure>
    </div>
    <div class="foundation-plan"><strong>${t('Planned physical integration','计划中的实机集成')}</strong>
    <p>${t('Overhead perception, bench registration, trajectory transfer, and physical material measurements are future work.',
      '顶部视觉、台面注册、轨迹迁移与实物材料测量属于后续研究。')}</p></div>
  </section>`;
}
