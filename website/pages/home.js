import { pick } from '../js/i18n.js';
import { assetUrl } from '../js/paths.js';
import { architecture, homeSections, localized, stories } from '../components/research.js';
import { renderVisionFixedSVG, renderVisionReconfigSVG } from '../components/diagrams.js';
import { renderExperimentPoster } from './experiments.js';

export function renderHomePage({ lang, data }) {
  const zh = lang === 'zh';
  const t = (en, cn) => zh ? cn : en;
  const featured = data.runs.runs.find(run => run.run_id === data.runs.featured_run_id);
  const hero = data.assets.get(data.runs.hero_asset_id);
  const evidence = `/${lang}/evidence/${featured.run_id}`;
  const readouts = [
    [new Set(data.benchmarks.layouts.rows.map(item => item.layout)).size, t('Workcell layouts','工作台布局'), t('ZIF-8 layout study','ZIF-8 布局验证'), `/${lang}/evidence#benchmarks`],
    [data.research.cross_material_systems.length, t('Material systems','材料体系'), t('Cross-material campaign','跨材料运行'), evidence],
    [`${featured.audited_trajectories}/${featured.applied_trajectories}`, t('Applied trajectories audited','已审计的应用轨迹'), featured.run_id, evidence],
    [`${Object.values(data.acceptance.checks).filter(Boolean).length}/${Object.keys(data.acceptance.checks).length}`, t('Final simulation checks','最终仿真验收项'), `Harness v${data.acceptance.release}`, assetUrl(featured.acceptance)]
  ];

  function section(index, title, content, className = '') {
    const [id,en,cn] = homeSections[index];
    return `<section class="research-section ${className}" id="${id}"><div class="container">
      <header class="research-section-head"><p class="eyebrow eyebrow-blue">0${index+1} / ${t(en,cn)}</p><h2 class="h-section">${title}</h2></header>
      ${content}</div></section>`;
  }

  const capabilities = [
    ['Workspace reconstruction','工作空间重构','Compile the bench layout from the resources and operations a protocol requires.','根据协议所需的物料与操作编译台面布局。','reconstruction'],
    ['Reaction-aware scheduling','反应感知调度','Coordinate independent reaction clocks, devices, and shared inventories.','协调独立反应时钟、工艺设备与共享库存。','scheduling'],
    ['Motion planning','运动规划','Resolve semantic targets and preflight dual-arm trajectories before application.','解算语义目标，并在应用双臂轨迹前完成预检。','kinematics'],
    ['Execution traceability','执行追溯','Connect run reports, sample lineage, and recorded state to audited motion.','把运行报告、样品谱系与记录状态关联到已审计运动。','traceability']
  ];

  return { html: `
    <section class="research-hero">
      <div class="container research-hero-grid">
        <div class="research-hero-copy">
          <p class="eyebrow eyebrow-blue">${t('ChemClaw / Experimental robotics','ChemClaw / 实验机器人研究')}</p>
          <h1>${t('The laboratory itself becomes programmable','让实验室本身成为可编程系统')}</h1>
          <p class="research-definition">${pick(data.project.tagline, lang)}</p>
          <p class="research-lead">${t('ChemClaw Harness turns experimental protocols into spatial plans, coordinated robotic actions, and traceable execution records.',
            'ChemClaw Harness 将实验协议转化为空间规划、协调的机器人动作和可追溯的执行记录。')}</p>
          <div class="research-actions">
            <a class="btn btn-primary" href="/${lang}/platform" data-link>${t('Explore the platform','探索平台架构')} <span aria-hidden="true">→</span></a>
            <a class="btn btn-outline" href="${evidence}" data-link data-open-run="${featured.run_id}"><span aria-hidden="true">▶</span> ${t('Explore run replay','查看运行回放')}</a>
          </div>
        </div>
        <figure class="research-film">
          <video class="hero-video" src="${assetUrl(hero.src)}" poster="${assetUrl(hero.poster)}" controls muted playsinline preload="none"
            width="${hero.resolution[0]}" height="${hero.resolution[1]}" aria-label="${t('MuJoCo cross-material run excerpt','MuJoCo 跨材料运行片段')}" aria-describedby="hero-video-description"></video>
          <figcaption id="hero-video-description"><div><strong>${t('Two arms. One reconfigurable workcell.','双臂协同，共用可重构工作台')}</strong>
            <span>${t('Both arms reposition above racks and work zones during the first ZIF-8 stage.','ZIF-8 首阶段中，两台机械臂在模块架与操作区上方重新定位。')}</span></div>
            <span class="mono film-tag">MuJoCo / 20 s</span></figcaption>
        </figure>
      </div>
      <div class="container outcome-strip">
        <p class="eyebrow">${t('Verified simulation evidence','已核验的仿真证据')}</p>
        <div class="outcome-grid">${readouts.map(([value,label,source,href]) => `
          <a href="${href}" ${href.startsWith('/') ? 'data-link' : ''}><strong>${value}</strong><span>${label}</span><small>${source}</small></a>`).join('')}</div>
      </div>
    </section>
    <nav class="home-index" aria-label="${t('Home sections','首页章节')}">
      <div class="container home-index-links">${homeSections.map(([id,en,cn],i) =>
        `<a href="#${id}" data-toc-target="${id}"><span>0${i+1}</span>${t(en,cn)}</a>`).join('')}</div>
      <details class="home-index-mobile"><summary>${t('On this page','本页目录')}</summary><div>
        ${homeSections.map(([id,en,cn],i) => `<a href="#${id}" data-toc-target="${id}"><span>0${i+1}</span>${t(en,cn)}</a>`).join('')}
      </div></details>
    </nav>
    ${section(0,t('The bottleneck is the workspace','瓶颈在工作空间'),`
      <p class="research-lead section-lead">${t('Fixed stations encode assumptions about racks, tools, and access. A protocol change can become a hardware setup change. ChemClaw studies whether a modular workcell can reconstruct that setup from the experiment’s requirements.',
        '固定工位预设了模块架、工具与可达空间。协议一旦变化，硬件可能需要重新布置。ChemClaw 研究模块化工作台能否根据实验需求自主重建这套布置。')}</p>
      <div class="vision-pair">
        <figure><figcaption><h3>${t('Fixed workcell','固定工作台')}</h3><ul><li>${t('Predefined layout','预设布局')}</li><li>${t('Task-specific fixtures','专用工装')}</li><li>${t('Manual setup','手动布置')}</li></ul></figcaption>${renderVisionFixedSVG(lang)}</figure>
        <figure><figcaption><h3>${t('Reconfigurable workcell','可重构工作台')}</h3><ul><li>${t('Modular interfaces','模块化接口')}</li><li>${t('Dynamic planning','动态规划')}</li><li>${t('Protocol-driven execution','协议驱动执行')}</li></ul></figcaption>${renderVisionReconfigSVG(lang)}</figure>
      </div>`)}
    ${section(1,t('From experimental intent to audited execution','从实验意图到可审计的执行'),`
      ${architecture(lang, true)}
      <a class="link-editorial" href="/${lang}/platform#architecture" data-link>${t('Read the full system architecture','查看完整系统架构')} →</a>`,'band-steel-100')}
    ${section(2,t('Three experiments, three research questions','三项实验，三个系统研究问题'),`
      <div class="research-cases">${data.experiments.experiments.map(exp => {
        const story = stories[exp.slug];
        return `<article class="research-case">
          ${renderExperimentPoster(data, exp, lang)}
          <div class="research-case-copy"><p class="eyebrow eyebrow-blue">${localized(story.name,lang)}</p><h3>${pick(exp.category,lang)}</h3>
            <p>${localized(story.question,lang)}</p>
            <div class="research-actions">
              <a class="link-editorial" href="/${lang}/experiments/${exp.slug}" data-link>${t('Read case study','阅读研究案例')} →</a>
              <a class="btn btn-outline run-play" href="/${lang}/evidence/${exp.primaryRunId}" data-link data-open-run="${exp.primaryRunId}"><span aria-hidden="true">▶</span> ${t('Play run','播放运行')}</a>
            </div>
          </div>
        </article>`;
      }).join('')}</div>`)}
    ${section(3,t('Where the system adapts','系统如何实现适应性'),`
      <div class="research-capabilities">${capabilities.map(([en,cn,body,bodyZh,id]) => `
        <article><h3>${t(en,cn)}</h3><p>${t(body,bodyZh)}</p><a class="link-editorial" href="/${lang}/capabilities#${id}" data-link>${t('Explore capability','查看能力')} →</a></article>`).join('')}</div>`,'band-steel-100')}
    ${section(4,t('A shared workcell across material systems','同一工作台连续执行跨材料任务'),`
      <div class="evidence-feature"><div>
        <p>${t('ZIF-8 → Stöber SiO₂ → short ZIF-8 follow-up. Two verified handoffs carried the simulated workcell, inventory, and sample state across all three stages.',
          '运行从 ZIF-8 切换到 Stöber SiO₂，再执行 ZIF-8 后续小批次。两次交接均通过核验，工作台、库存与样品状态贯穿三个阶段。')}</p>
        <a class="link-editorial" href="${evidence}" data-link>${t('Inspect the run evidence','查阅本次运行证据')} →</a></div>
        <dl><div><dt>${t('Archived samples','归档样品')}</dt><dd>${featured.samples_archived}</dd></div>
        <div><dt>${t('Recorded events','记录事件')}</dt><dd>${featured.events_count.toLocaleString('en-US')}</dd></div>
        <div><dt>${t('Verified handoffs','已核验交接')}</dt><dd>${featured.handoffs_verified}</dd></div></dl></div>`,'band-steel-200')}
    ${section(5,t('Toward a perceptually grounded workcell','迈向结合感知的实机工作台'),`
      <div class="roadmap-grid research-roadmap">${data.versions.milestones.map(ms => `
        <article class="roadmap-item"><p class="eyebrow">${ms.status === 'planned' ? t('Planned','研究方向') : `Harness ${ms.version}`}</p>
          <h3 class="roadmap-title">${pick(ms.title,lang)}</h3><p>${pick(ms.summary,lang)}</p></article>`).join('')}</div>
      <a class="link-editorial" href="/${lang}/development" data-link>${t('Read the development record','查看版本演进记录')} →</a>`,'band-sand')}
    <section class="research-section research-resources"><div class="container">
      <h2 class="h-section">${t('Resources and related research','资源与相关研究')}</h2>
      <div class="research-actions"><a class="link-editorial" href="/${lang}/resources" data-link>${t('Project resources','项目资源')} →</a>
        <a class="link-editorial" href="/${lang}/platform#physical-foundations" data-link>${t('Physical prototype and digital twin','实机原型与数字孪生')} →</a>
        <a class="link-editorial" href="${data.project.links.github}">GitHub ↗</a></div>
    </div></section>
  ` };
}
