import { readJson } from './paths.js';
import { mountInquiry } from '../components/inquiry.js';

const zh = document.documentElement.lang === 'zh';
const text = (en, cn) => zh ? cn : en;
const inquiryForm = document.querySelector('[data-inquiry-form]');
if (inquiryForm) mountInquiry(inquiryForm, zh ? 'zh' : 'en');
const dialog = document.getElementById('run-modal');
const dialogBody = document.getElementById('run-modal-body');
const appUrl = new URL(import.meta.url);
const replayModuleUrl = new URL('../components/runViewer.js', appUrl);
replayModuleUrl.search = appUrl.search;
let cleanupModal;
let dialogTrigger;
let modalGeneration = 0;
let replayData;

function loadReplay() {
  replayData ??= Promise.all([
    import(replayModuleUrl.href),
    readJson('data/runs/run-manifest.json'), readJson('data/media/media-manifest.json')
  ]).then(([module, runs, media]) => ({
    mount: module.mountRunViewer,
    runs: new Map(runs.runs.map(run => [run.run_id,run])),
    assets: new Map(media.assets.map(asset => [asset.asset_id,asset]))
  })).catch(error => {
    replayData = undefined;
    throw error;
  });
  return replayData;
}

async function openReplay(link, inline) {
  const target = inline ? link.closest('[data-run-slot]') : dialogBody;
  if (!target) return;
  const generation = ++modalGeneration;
  if (!inline) {
    cleanupModal?.();
    cleanupModal = undefined;
    dialogTrigger = link;
    if (!dialog.open) dialog.showModal();
    document.documentElement.classList.add('dialog-open');
    dialog.querySelector('#run-modal-close').focus();
  }
  const status = document.createElement('p');
  status.className = 'replay-load-status';
  status.role = 'status';
  status.textContent = text('Loading recorded run…','正在加载运行档案…');
  if (inline) {
    target.querySelector('.replay-load-status')?.remove();
    link.after(status);
  }
  else target.replaceChildren(status);
  try {
    const { mount, runs, assets } = await loadReplay();
    if (!inline && (generation !== modalGeneration || !dialog.open)) return;
    const run = runs.get(link.dataset.openRun || link.dataset.inlineRun);
    if (!run) throw new Error('Missing run');
    if (inline) target.replaceChildren();
    const cleanup = mount(target, run, zh ? 'zh' : 'en', assets);
    if (!inline) cleanupModal = cleanup;
    else target.querySelector('[data-experience][aria-pressed="true"]')?.focus();
  } catch {
    status.textContent = text('Run replay is temporarily unavailable. Use the archive link to access the files.',
      '运行回放暂不可用，可通过档案链接访问文件。');
    if (!inline) {
      const fallback = document.createElement('a');
      fallback.href = link.href;
      fallback.textContent = text('Open the archive','打开运行档案');
      status.append(' ', fallback);
    }
  }
}

dialog?.querySelector('#run-modal-close')?.addEventListener('click', () => dialog.close());
dialog?.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
dialog?.addEventListener('close', () => {
  modalGeneration++;
  cleanupModal?.();
  cleanupModal = undefined;
  dialogBody.replaceChildren();
  document.documentElement.classList.remove('dialog-open');
  dialogTrigger?.focus();
});

const menu = document.getElementById('mobile-menu');
const menuToggle = document.getElementById('mobile-menu-toggle');
function setMenu(open, restoreFocus = false) {
  menu.open = open;
  menuToggle.setAttribute('aria-expanded', String(open));
  if (open) menu.querySelector('nav a')?.focus();
  else if (restoreFocus) menuToggle.focus();
}
menuToggle?.addEventListener('click', event => {
  event.preventDefault();
  setMenu(!menu.open);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu?.open && !dialog?.open) {
    event.preventDefault();
    setMenu(false, true);
  }
});

let pendingInline = false;
document.addEventListener('click', async event => {
  const link = event.target.closest('a');
  if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
  if (link.closest('#mobile-drawer')) setMenu(false);
  if (link.dataset.switchLang && location.hash) link.hash = location.hash;
  if (link.closest('.home-index-mobile') && link.hash) {
    const details = link.closest('details');
    details.open = false;
    details.querySelector('summary')?.focus({ preventScroll:true });
  }
  if (link.dataset.openRun || link.dataset.inlineRun) {
    event.preventDefault();
    if (link.dataset.inlineRun) {
      if (pendingInline) return;
      pendingInline = true;
      await openReplay(link, true);
      pendingInline = false;
    } else {
      await openReplay(link, false);
    }
  }
});

const toc = [...document.querySelectorAll('[data-toc-target]')];
const targets = [...new Set(toc.map(link => link.dataset.tocTarget))]
  .map(id => document.getElementById(id)).filter(Boolean);
if (targets.length) {
  let frame = 0;
  function update() {
    frame = 0;
    const header = document.getElementById('site-header');
    const index = document.querySelector('.home-index');
    const top = Math.max(header?.getBoundingClientRect().bottom || 0, index?.getBoundingClientRect().bottom || 0);
    const offset = index && top > window.innerHeight * .5 ? 134 : Math.max(110, top+24);
    const active = targets.findLast(target => target.getBoundingClientRect().top <= offset);
    for (const link of toc) {
      const current = link.dataset.tocTarget === active?.id;
      link.classList.toggle('active',current);
      if (current) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    }
  }
  const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
  addEventListener('scroll',schedule,{ passive:true });
  addEventListener('resize',schedule);
  schedule();
}

const filterGroup = document.querySelector('.filter-bar');
if (filterGroup) {
  const selects = [...filterGroup.querySelectorAll('[data-filter]')];
  const cards = [...document.querySelectorAll('[data-archive-run]')];
  filterGroup.addEventListener('change', () => {
    let count = 0;
    for (const card of cards) {
      const matched = selects.every(select => !select.value ||
        card.getAttribute('data-' + select.dataset.filter) === select.value);
      card.hidden = !matched;
      if (matched) count++;
    }
    document.getElementById('run-count-label').textContent = text(`${count} of ${cards.length} runs`,`${cards.length} 条中匹配 ${count} 条`);
  });
}

for (const button of document.querySelectorAll('[data-depth]')) {
  button.addEventListener('click', () => {
    document.querySelectorAll('[data-depth]').forEach(control => {
      control.classList.toggle('active',control === button);
      control.setAttribute('aria-pressed',String(control === button));
    });
    document.querySelectorAll('.tech-only').forEach(block => { block.style.display = button.dataset.depth === 'technical' ? 'block' : 'none'; });
  });
}

const demo = document.querySelector('[data-spatial]');
if (demo) {
  Promise.all([import('../components/spatialDemo.js'), readJson('data/showcase/research.json')])
    .then(([{ mountSpatial }, research]) => mountSpatial(demo, research.spatial))
    .catch(() => {
      demo.querySelectorAll('button').forEach(button => { button.disabled = true; });
      demo.querySelector('.spatial-source').prepend(text('Interactive controls unavailable. ','交互暂不可用。'));
    });
}

const hero = document.querySelector('.hero-video');
hero?.addEventListener('error', () => {
  const message = document.createElement('p');
  message.className = 'hero-load-error';
  message.textContent = text('Preview unavailable. The run archive provides the original recording.', '预览暂不可用。可通过运行档案查看原始录像。');
  hero.after(message);
}, { once:true });
