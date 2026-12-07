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

export function spatialDemo(input, lang, copy) {
  const zh = lang === 'zh';
  const t = (en, cn) => zh ? cn : en;
  const pose = resolve(input, input.docks[0]);
  return `<section class="spatial-demo panel-card" data-spatial>
    <div class="spatial-intro">
      <span class="eyebrow eyebrow-blue">${copy.eyebrow}</span>
      <h3>${copy.widgetTitle}</h3>
      <p>${copy.lead}</p>
      <div class="archive-controls" role="group" aria-label="${t('Select a Dock', '选择 Dock')}">
        ${input.docks.map((dock,i) => `<button type="button" class="btn btn-outline" data-dock="${i}" aria-pressed="${i === 0}">Dock ${dock.id.slice(1).padStart(2,'0')}</button>`).join('')}
      </div>
      <p class="spatial-source">${copy.caption[0]}
        <a href="${assetUrl('data/showcase/research.json')}">${copy.caption[1]}</a>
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
  const copy = data.copy.platform[lang].physical;
  const asset = data.assets.get(data.research.archive_poster_asset_id);
  return `<section id="physical-foundations" class="physical-section">
    <span class="eyebrow eyebrow-blue">${copy.eyebrow}</span>
    <h2 class="h-section">${copy.title}</h2>
    <div class="foundation-pair">
      <figure><img src="${assetUrl(data.research.physical.src)}" alt="${t('Two robot arms over a modular bench in the v0.1 hardware demonstration','v0.1 实机演示的双臂机器人与模块化工作台')}" width="900" height="504" loading="lazy">
        <figcaption><strong>${copy.cards[0][0]}</strong><p>${copy.cards[0][1]}</p>
          <a class="link-editorial" href="${data.research.physical.video_url}">${copy.cards[0][2]}</a></figcaption>
      </figure>
      <figure><img src="${assetUrl(asset.poster)}" alt="${t('The v0.4.1 shared MuJoCo workcell with two FR3 arms and modular racks','v0.4.1 MuJoCo 共享工作台，配有双 FR3 与模块架')}" width="${asset.resolution[0]}" height="${asset.resolution[1]}" loading="lazy">
        <figcaption><strong>${copy.cards[1][0]}</strong><p>${copy.cards[1][1]}</p>
          <a class="link-editorial" href="/${lang}/evidence/${data.runs.featured_run_id}" data-link>${copy.cards[1][2]}</a></figcaption>
      </figure>
    </div>
    <div class="foundation-plan"><p>${copy.note}</p></div>
  </section>`;
}
