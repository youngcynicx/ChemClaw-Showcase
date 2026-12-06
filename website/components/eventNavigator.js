import { assetUrl } from '../js/paths.js';

const pageSize = 16;
const escape = value => String(value ?? '').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const tr = (lang,en,zh) => lang === 'zh' ? zh : en;

const groups = [
  ['layout','Workspace','工作空间'], ['liquid','Liquid handling','液体操作'], ['sample','Sample','样品'],
  ['device','Devices','设备'], ['campaign','Campaign','运行阶段'], ['cap','Vials and caps','瓶与瓶盖'],
  ['tip','Tips','枪头'], ['clock','Clock','时钟'], ['aging','Aging','老化'],
  ['skill','Skill','技能'], ['vial','Vial handling','瓶体搬运'], ['schedule','Scheduling','调度']
];
const phaseRules = [
  ['Workspace reconstruction','工作空间重构',(row) => row.kind === 'layout.placed.committed'],
  ['Reagent preparation','试剂准备',(row,r) => row.kind === 'liquid.dispense.committed' && /^(WORK-|W\d|BLEND)/i.test(r?.step_id || '')],
  ['Batch transfer','批次移液',(row,r) => row.kind === 'liquid.dispense.committed' && /^(SYN-|PROC-|S\d)/i.test(r?.step_id || '')],
  ['Reaction and mixing','反应与混匀',(row,r) => row.kind === 'device.process.started' || (row.kind === 'liquid.mix.committed' && /^(SYN-|PROC-|S\d)/i.test(r?.step_id || ''))],
  ['Sample processing','样品处理',(row,r) => /^(CHAR-|SAMPLE-|CI\d|C\d)/i.test(r?.step_id || '') && /^(liquid|vial|cap)\./.test(row.kind)],
  ['Sample archiving','样品归档',(row) => row.kind === 'sample.archived.committed']
];

export function archiveNavigatorMarkup(lang, run) {
  const t = (en,zh) => tr(lang,en,zh);
  const fields = [
    ['Samples and final state','样品与终态',run.samples],
    ['Inventory ledger','库存账目',run.inventory],
    ['Trajectory audit','轨迹审计',run.audit],
    ['Run report','运行报告',run.report],
    ['Original event index','原始事件索引',run.timeline_original || run.video_index],
    ['Recorded events','记录事件',run.events]
  ];
  return `
    <nav class="milestone-nav" data-milestone-nav aria-label="${t('Run chapters','运行章节')}" hidden>
      <h3>${t('Run chapters','运行章节')}</h3><div data-milestones></div>
    </nav>
    <section data-event-research class="event-research" aria-label="${t('Research event navigator','研究事件导航')}" hidden>
      <div class="archive-event-filters" data-event-filters hidden>
        <label>${t('Search events','检索事件')}<input type="search" data-event-query placeholder="${t('ID, action, or sequence','事件编号、动作或序号')}"></label>
        <label>${t('Category','事件类别')}<select data-event-category><option value="">${t('All categories','全部类别')}</option></select></label>
        <label>${t('Sample ID','样品编号')}<select data-event-sample><option value="">${t('All samples','全部样品')}</option></select></label>
      </div>
      <div class="event-page-controls" data-event-pages hidden>
        <span data-event-count role="status"></span>
        <button class="btn" type="button" data-event-prev>${t('Previous event','上一事件')}</button>
        <button class="btn" type="button" data-event-next>${t('Next event','下一事件')}</button>
      </div>
      <ol data-event-results class="event-results" hidden></ol>
      <div class="event-page-controls" data-pagination hidden>
        <button class="btn" type="button" data-page-prev>${t('Previous page','上一页')}</button>
        <span data-event-page></span>
        <button class="btn" type="button" data-page-next>${t('Next page','下一页')}</button>
      </div>
      <dl class="archive-event" data-event hidden></dl>
      <details class="viewer-evidence"><summary>${t('Samples, inventory, and audit files','样品、库存与审计文件')}</summary>
        <ul>${fields.map(([en,cn,files]) => `<li><span>${t(en,cn)}</span> ${[].concat(files || []).map((path,i,list) =>
          `<a href="${assetUrl(path)}">${t('Open','打开')}${list.length > 1 ? ' ' + (i+1) : ''}</a>`).join(' ') || t('Unavailable','暂无公开数据')}</li>`).join('')}</ul>
        <div data-sample-state hidden></div>
      </details>
    </section>`;
}

function parseCsv(text) {
  const rows = [];
  let row = [];
  let value = '';
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const character = text[i];
    if (character === '"') {
      if (quoted && text[i+1] === '"') value += text[++i];
      else quoted = !quoted;
    } else if (!quoted && (character === ',' || character === '\n')) {
      row.push(value);
      value = '';
      if (character === '\n') { rows.push(row); row = []; }
    } else if (character !== '\r') value += character;
  }
  if (row.length || value) rows.push([...row,value]);
  const keys = rows.shift()?.map(k => k.replace(/^\uFEFF/, '')) || [];
  return rows.map(values => Object.fromEntries(keys.map((key,i) => [key,values[i] || ''])));
}

export function mountEventNavigator(root, run, lang, signal, jump, formatTime) {
  const find = selector => root.querySelector(selector);
  const t = (en, zh) => tr(lang,en,zh);
  const research = find('[data-event-research]');
  const query = find('[data-event-query]');
  const category = find('[data-event-category]');
  const sample = find('[data-event-sample]');
  const resultList = find('[data-event-results]');
  const pageCount = find('[data-event-page]');
  const matchesLabel = find('[data-event-count]');
  const statePanel = find('[data-sample-state]');
  let rows = [];
  let records = [];
  let selected = 0;
  let result = [];
  let sampleRows = [];
  let page = 0;
  let sampleRequest;
  let rowIndex = new Map();
  const prefix = kind => kind.split('.',1)[0];
  const annex = selector => find(selector);
  const on = (el,event,fn) => el.addEventListener(event,fn,{signal});
  const getSample = () => sample.value ? sampleRows[Number(sample.value)-1] : null;

  function renderSelected() {
    for (const el of resultList.querySelectorAll('[data-row]')) {
      if (Number(el.dataset.row) === selected) el.setAttribute('aria-current','true');
      else el.removeAttribute('aria-current');
    }
    const chapters = [...find('[data-milestones]').querySelectorAll('[data-row]')];
    const winner = chapters.findLast(btn => Number(btn.dataset.row) <= selected);
    for (const el of chapters) {
      if (el === winner) el.setAttribute('aria-current','step');
      else el.removeAttribute('aria-current');
    }
    annex('[data-event-prev]').disabled = !result.some(i => i < selected);
    annex('[data-event-next]').disabled = !result.some(i => i > selected);
  }

  function refresh(jumpPage = false) {
    const terms = query.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    const chosen = getSample();
    result = rows.flatMap((row,i) => {
      const recorded = records[i];
      if (category.value && prefix(row.kind) !== category.value) return [];
      if (chosen) {
        const relatedRun = row.source_run_id || recorded?.run_id || run.run_id;
        const subject = recorded?.subject_id;
        if (chosen.runId !== relatedRun ||
          ![chosen.sample_id, chosen.container_id, 'CAP-' + chosen.sample_id].includes(subject)) return [];
      }
      return terms.every(term => rowIndex.get(i).includes(term)) ? [i] : [];
    });
    if (jumpPage) page = Math.max(0, Math.floor(result.indexOf(selected) / pageSize));
    const pages = Math.max(1,Math.ceil(result.length/pageSize));
    page = Math.min(page,pages-1);
    const shown = result.slice(page*pageSize,(page+1)*pageSize);
    resultList.innerHTML = shown.map(i => {
      const row = rows[i];
      return `<li><button type="button" data-row="${i}">
        <span class="event-seq">#${row.event_seq}</span><span class="event-kind">${escape(row.kind)}</span>
        <span class="event-subject">${escape(records[i]?.subject_id || '')}</span>
        <span>${row.presentation_time_s == null ? '—' : formatTime(row.presentation_time_s)}</span></button></li>`;
    }).join('') || `<li class="event-empty">${t('No matching events','没有匹配事件')}</li>`;
    pageCount.textContent = `${page+1} / ${pages}`;
    matchesLabel.textContent = t(`${result.length.toLocaleString('en-US')} matching events`,`${result.length.toLocaleString('en-US')} 条匹配事件`);
    annex('[data-page-prev]').disabled = page === 0;
    annex('[data-page-next]').disabled = page+1 >= pages;
    renderSelected();
  }

  function showSample() {
    const entry = getSample();
    statePanel.hidden = !entry;
    if (!entry) return;
    const labels = {
      archived:['Archived','已归档'], registered:['Registered','已登记'],
      reaction_complete:['Reaction complete','反应完成'], closed_sim:['Closed in simulation','仿真中已封盖'],
      not_measured:['Unmeasured','未测量']
    };
    const describe = value => labels[value] ? t(...labels[value]) : value || '—';
    statePanel.innerHTML = `<dl class="archive-event">
      <div><dt>${t('Sample','样品')}</dt><dd>${escape(entry.sample_id)}</dd></div>
      <div><dt>${t('Final process state','最终工艺状态')}</dt><dd>${escape(describe(entry.process_state))}</dd></div>
      <div><dt>${t('Measurement','测量状态')}</dt><dd>${escape(describe(entry.measurement_status))}</dd></div></dl>`;
    statePanel.closest('details').open = true;
  }

  async function loadSamples() {
    const files = [].concat(run.samples || []);
    const tables = await Promise.allSettled(files.map(async file => {
      const response = await fetch(assetUrl(file),{signal});
      if (!response.ok) throw new Error('Sample table unavailable');
      const path = file.split('/');
      return parseCsv(await response.text()).filter(row => row.sample_id && row.container_id)
        .map(row => ({ ...row, runId:path.at(-2) }));
    }));
    if (signal.aborted) return;
    sampleRows = tables.flatMap(table => table.value || []);
    sampleRows.forEach((entry,i) => sample.add(new Option(
      files.length > 1 ? `${entry.sample_id} · ${entry.runId}` : entry.sample_id, i+1)));
    if (files.length && !sampleRows.length) sample.options[0].textContent = t('Sample index unavailable','样品索引暂不可用');
  }

  const activateRow = event => {
    const button = event.target.closest('[data-row]');
    if (button) jump(Number(button.dataset.row));
  };
  on(resultList,'click',activateRow);
  on(find('[data-milestones]'),'click',activateRow);
  on(query,'input', () => { page = 0; refresh(); });
  on(category,'change', () => { page = 0; refresh(); });
  on(sample,'change', () => { page = 0; refresh(); showSample(); });
  on(annex('[data-event-prev]'),'click',() => {
    const previous = result.findLast(i => i < selected);
    if (previous != null) { jump(previous); refresh(true); }
  });
  on(annex('[data-event-next]'),'click',() => {
    const next = result.find(i => i > selected);
    if (next != null) { jump(next); refresh(true); }
  });
  on(annex('[data-page-prev]'),'click',() => { page--; refresh(); annex('[data-page-next]').focus(); });
  on(annex('[data-page-next]'),'click',() => { page++; refresh(); annex('[data-page-prev]').focus(); });

  return {
    setResearch(active) {
      research.hidden = !active;
      if (active) {
        sampleRequest ??= loadSamples();
        if (rows.length) refresh(true);
      }
    },
    setSelected(index) {
      selected = index;
      renderSelected();
    },
    use(events, origin) {
      rows = events;
      records = origin;
      if (!rows.length) return;
      for (const [key,en,cn] of groups) {
        if (rows.some(row => prefix(row.kind) === key)) category.add(new Option(t(en,cn),key));
      }
      const extra = [...new Set(rows.map(row => prefix(row.kind)))].filter(key => !groups.some(group => group[0] === key));
      extra.forEach(key => category.add(new Option(key,key)));
      rowIndex = new Map(rows.map((row,i) => [i,[
        row.event_seq, row.event_id, row.source_event_id, row.source_run_id, row.kind,
        records[i]?.step_id, records[i]?.subject_id, records[i]?.status
      ].filter(value => value != null).join(' ').toLowerCase()]));
      const meaningful = phaseRules.map(([en,cn,test]) => {
        const index = rows.findIndex((row,i) => test(row,records[i]));
        return { index, label:t(en,cn) };
      }).filter(item => item.index >= 0);
      rows.forEach((row,i) => {
        if (row.kind === 'campaign.member_started') meaningful.push({ index:i,label:t('Campaign handoff','运行交接') });
      });
      meaningful.sort((a,b) => a.index-b.index);
      find('[data-milestones]').innerHTML = meaningful.map(({index,label}) => {
        const row = rows[index];
        return `<button class="btn" type="button" data-row="${index}"><span>${label}</span>
          <small>${row.presentation_time_s == null ? '#' + row.event_seq : formatTime(row.presentation_time_s)}</small></button>`;
      }).join('');
      find('[data-milestone-nav]').hidden = !meaningful.length;
      for (const selector of ['[data-event-filters]','[data-event-pages]','[data-event-results]','[data-pagination]','[data-event]']) find(selector).hidden = false;
      refresh();
    }
  };
}
