import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderShell } from '../website/js/shell.js';
import { renderHomePage } from '../website/pages/home.js';
import { renderPlatformPage } from '../website/pages/platform.js';
import { renderExperimentsOverview, renderExperimentDetail } from '../website/pages/experiments.js';
import { renderCapabilitiesPage } from '../website/pages/capabilities.js';
import { renderEvidencePortal, renderRunDetailPage } from '../website/pages/evidence.js';
import { renderDevelopmentPage } from '../website/pages/development.js';
import { renderResourcesPage } from '../website/pages/resources.js';

const root = fileURLToPath(new URL('../', import.meta.url));
const out = join(root, '_site');
const deployRoot = new URL(process.env.SITE_URL || 'https://youngcynicx.github.io/ChemClaw-Showcase/');
deployRoot.pathname = deployRoot.pathname.replace(/\/+$/, '') + '/';
const read = name => readFile(join(root, name), 'utf8');
const json = async name => JSON.parse(await read(name));
const [shell, project, experimentData, runData, media, research, benchmarks, versions] = await Promise.all([
  read('index.html'), json('data/project.json'), json('data/experiments/experiments.json'),
  json('data/runs/run-manifest.json'), json('data/media/media-manifest.json'), json('data/showcase/research.json'),
  json('data/benchmarks/benchmarks.json'), json('data/versions/versions.json')
]);
const featured = runData.runs.find(run => run.run_id === runData.featured_run_id);
const [campaignReport, acceptance] = await Promise.all([json(featured.report), json(featured.acceptance)]);
const data = { project, experiments:experimentData, runs:runData, research, benchmarks, versions, campaignReport, acceptance,
  assets:new Map(media.assets.map(asset => [asset.asset_id,asset])) };
const renderPages = {
  '': renderHomePage,
  platform: renderPlatformPage,
  experiments: (context, sub) => sub ? renderExperimentDetail(context, sub) : renderExperimentsOverview(context),
  capabilities: renderCapabilitiesPage,
  evidence: (context, sub) => sub ? renderRunDetailPage(context, sub) : renderEvidencePortal(context),
  development: renderDevelopmentPage,
  resources: renderResourcesPage
};
const text = (en, zh) => ({ en, zh });
const sections = [
  { slug: '', title: project.fullTitle, desc: text(
    'ChemClaw is a reconfigurable robotics platform for autonomous wet-lab experimentation. Explore its MuJoCo campaigns and timestamped evidence.',
    'ChemClaw 是面向自主湿实验的可重构机器人平台，提供 MuJoCo 运行录像、事件时间轴和验证证据。') },
  { slug: 'platform', title: text('Platform architecture','平台架构'), desc: text(
    'Dual FR3 manipulators, modular docks, spatial interfaces and protocol execution.',
    '双 FR3 机械臂、模块化 Dock、空间接口与协议执行。') },
  { slug: 'experiments', title: text('Experiments','实验展示'), desc: text(
    'ZIF-8, Stöber SiO₂ and continuous cross-material simulation campaigns.',
    'ZIF-8、Stöber SiO₂ 与跨材料连续仿真实验。') },
  { slug: 'capabilities', title: text('Technical capabilities','核心能力'), desc: text(
    'Workspace reconstruction, adaptive scheduling, Safe Transfer and evidence tracking.',
    '工作空间重构、自适应调度、安全转移及证据追踪。') },
  { slug: 'evidence', title: text('Evidence & benchmarks','运行证据与基准'), desc: text(
    'Versioned run reports, independently audited trajectories, recorded events and synchronized media.',
    '分版本运行报告、独立轨迹审计、事件记录和同步录像。') },
  { slug: 'development', title: text('Development roadmap','版本演进'), desc: text(
    'ChemClaw simulation milestones from ZIF-8 to the final 68 mm tool and cross-material campaigns.',
    '从 ZIF-8 到最终 68 mm 工具与跨材料连续运行的 ChemClaw 仿真里程碑。') },
  { slug: 'resources', title: text('Resources & documentation','资源与技术文档'), desc: text(
    'Project resources, public manifests and the bilingual technical glossary.',
    '项目资源、公开清单与双语技术术语表。') },
  ...experimentData.experiments.map(e => ({ slug: `experiments/${e.slug}`, title:e.title, desc:e.summary })),
  ...runData.runs.map(r => ({ slug: `evidence/${r.run_id}`, title:r.title, desc:r.notes }))
];
const escape = value => String(value).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const pathFor = (lang, slug) => slug ? `${lang}/${slug}/` : `${lang}/`;
const canonical = (lang, slug) => new URL(pathFor(lang, slug), deployRoot).href;
const image = new URL(data.assets.get(runData.hero_asset_id).poster, deployRoot).href;
const publicPages = {};

function render(lang, entry, depth, useDeployBase = false) {
  const { slug, title, desc } = entry;
  const pageTitle = slug ? `${title[lang]} | ChemClaw` : title[lang];
  const description = desc[lang];
  const prefix = useDeployBase ? deployRoot.pathname : '../'.repeat(depth) || './';
  const url = canonical(lang, slug);
  const metadata = slug === '404' ? '<meta name="robots" content="noindex">' : [
    `<link rel="canonical" href="${escape(url)}">`,
    ...['en','zh','x-default'].map(code => `<link rel="alternate" hreflang="${code === 'zh' ? 'zh-Hans' : code}" href="${escape(canonical(code === 'zh' ? 'zh' : 'en', slug))}">`),
    '<meta property="og:type" content="website">',
    '<meta property="og:site_name" content="ChemClaw">',
    `<meta property="og:title" content="${escape(pageTitle)}">`,
    `<meta property="og:description" content="${escape(description)}">`,
    `<meta property="og:url" content="${escape(url)}">`,
    `<meta property="og:image" content="${escape(image)}">`,
    '<meta name="twitter:card" content="summary_large_image">',
    `<meta name="twitter:title" content="${escape(pageTitle)}">`,
    `<meta name="twitter:description" content="${escape(description)}">`,
    `<meta name="twitter:image" content="${escape(image)}">`
  ].join('\n  ');
  const [section, sub] = slug.split('/');
  const layout = renderShell(lang, slug, data);
  const content = slug === '404'
    ? `<section class="container section"><h1 class="h-section">${escape(title[lang])}</h1><p>${escape(description)}</p><a href="/en/">ChemClaw</a></section>`
    : renderPages[section]({lang,data},sub).html;
  return shell.replace('<html lang="en">', `<html lang="${lang}">`)
    .replace(/<title>.*?<\/title>/, `<title>${escape(pageTitle)}</title>`)
    .replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${escape(description)}">\n  ${metadata}`)
    .replace('<body>', `<body data-section="${section || 'home'}" class="${layout.sidebar ? 'has-sidebar' : 'no-sidebar'}">`)
    .replace('<!--SKIP-->', `<a class="skip-link" href="#app-main">${lang === 'zh' ? '跳到正文' : 'Skip to content'}</a>`)
    .replace('<!--SIDEBAR-->', () => layout.sidebar ? `<aside class="portal-sidebar" id="portal-sidebar">${layout.sidebar}</aside>` : '')
    .replace('<!--HEADER-->', () => layout.header)
    .replace('<!--CONTENT-->', () => content)
    .replace('<!--FOOTER-->', () => layout.footer)
    .replace('<!--MODAL-->', () => layout.modal)
    .replace(/(href|src|poster)="(?:\.\/|\/)(?!\/)([^"]+)"/g, (_, attribute, path) => {
      const [pathname, hash] = path.split('#', 2);
      const normalized = /^(en|zh)(\/|$)/.test(path) && !pathname.endsWith('/')
        ? `${pathname}/${hash ? '#' + hash : ''}` : path;
      return `${attribute}="${prefix}${normalized}"`;
    });
}

await rm(out, { recursive: true, force: true });
await mkdir(out);
for (const name of ['website','data','public']) await cp(join(root,name), join(out,name), { recursive:true });
await writeFile(join(out,'index.html'), render('en',sections[0],0));
for (const entry of sections) {
  for (const lang of ['en','zh']) {
    const relative = pathFor(lang,entry.slug);
    const dir = join(out, relative);
    await mkdir(dir,{recursive:true});
    await writeFile(join(dir,'index.html'),render(lang,entry,relative.split('/').length-1));
    publicPages[relative] = { title: entry.slug ? `${entry.title[lang]} | ChemClaw` : entry.title[lang],
      description:entry.desc[lang], en:canonical('en',entry.slug), zh:canonical('zh',entry.slug) };
  }
}
await writeFile(join(out,'data/routes.json'), JSON.stringify(publicPages));
const missing = {slug:'404',title:text('Page not found','找不到页面'),
  desc:text('Return to the ChemClaw research archive.','返回 ChemClaw 科研档案。')};
await writeFile(join(out,'404.html'), render('en',missing,0,true));
await writeFile(join(out,'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${new URL('sitemap.xml',deployRoot)}\n`);
await writeFile(join(out,'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${Object.entries(publicPages).map(([path, info]) => `  <url><loc>${escape(new URL(path,deployRoot))}</loc><xhtml:link rel="alternate" hreflang="en" href="${escape(info.en)}"/><xhtml:link rel="alternate" hreflang="zh-Hans" href="${escape(info.zh)}"/></url>`).join('\n')}
</urlset>\n`);
await writeFile(join(out,'.nojekyll'), '');
console.log(`Built ${Object.keys(publicPages).length} localized routes in ${out}`);
