import { assetUrl, readJson } from '../js/paths.js';
import { archiveNavigatorMarkup, mountEventNavigator } from './eventNavigator.js';

function feedbackGuide() {
  return `<details class="feedback-guide" data-feedback-guide hidden>
    <summary>Web Feedback field guide <span>Chinese-language original</span></summary>
    <p>The recording shows the original Chinese workbench for this run. The presentation clock and event markers are synchronized with the recorded MuJoCo views.</p>
    <dl>
      <div><dt lang="zh">运行状态</dt><dd>Run state. <span lang="zh">执行中</span> indicates active execution, and <span lang="zh">已完成</span> indicates completion.</dd></div>
      <div><dt lang="zh">阶段 / 批次</dt><dd>Current stage or batch identifier.</dd></div>
      <div><dt lang="zh">已提交步骤</dt><dd>Committed protocol operations.</dd></div>
      <div><dt lang="zh">样品归档</dt><dd>Archived samples for the campaign member shown.</dd></div>
      <div><dt lang="zh">试剂池 / 余量</dt><dd>Reagent pools and recorded remaining volume.</dd></div>
      <div><dt lang="zh">独立反应计时</dt><dd>Reaction clocks, device occupancy, and remaining time by sample.</dd></div>
    </dl>
  </details>`;
}

const tracks = ['overview', 'overhead', 'web'];
const frameKeys = {
  overview: 'overview_frame_index',
  overhead: 'overhead_frame_index',
  web: 'web_frame_index'
};

function lowerOrEqual(rows, value, key) {
  let first = 0;
  let last = rows.length;
  while (first < last) {
    const mid = (first + last) >>> 1;
    if (rows[mid][key] <= value) first = mid + 1;
    else last = mid;
  }
  return Math.max(0, first - 1);
}

function mapTime(anchors, time, from, to) {
  const index = lowerOrEqual(anchors, time, from);
  const left = anchors[index];
  const right = anchors[index + 1];
  if (!right || time < left[from]) return left[to] + time - left[from];
  const span = right[from] - left[from];
  return span > 0 ? left[to] + (right[to] - left[to]) * (time - left[from]) / span : left[to];
}

function formatTime(time) {
  const seconds = Math.max(0, time);
  return `${Math.floor(seconds / 60)}:${(seconds % 60).toFixed(2).padStart(5, '0')}`;
}

export function mountRunViewer(root, run, lang, assets) {
  const zh = lang === 'zh';
  const tr = (en, cn) => zh ? cn : en;
  const label = {
    overview: tr('Overview', '全景'),
    overhead: tr('Overhead', '俯视'),
    web: tr('Web Feedback', '工作台反馈')
  };
  const media = Object.fromEntries(tracks.filter(track => run.media[track]).map(track => [track, assets.get(run.media[track])]));
  const available = tracks.filter(track => media[track]);
  const aborter = new AbortController();
  const { signal } = aborter;

  root.innerHTML = `
    <section class="run-viewer archive-viewer" aria-label="${tr('Run viewer', '运行播放器')}">
      <div class="archive-toolbar">
        <div class="archive-id-line">
          <button class="btn archive-copy" type="button" data-copy-run title="${tr('Copy run ID','复制运行编号')} · ${run.run_id}"
             aria-label="${tr('Copy run ID','复制运行编号')} ${run.run_id}"><span>${run.run_id}</span><span aria-hidden="true">⧉</span></button>
          <span class="mono">${run.version}</span><span data-copy-status role="status"></span>
        </div>
        <div class="archive-controls" role="group" aria-label="${tr('Viewer mode','回放模式')}">
          <button class="btn" type="button" data-experience="presentation" aria-pressed="false">${tr('Presentation','演示模式')}</button>
          <button class="btn" type="button" data-experience="research" aria-pressed="true">${tr('Research','研究模式')}</button>
        </div>
      </div>
      <div class="archive-view-settings" data-view-settings>
        ${available.length > 1 ? `<div class="archive-controls" role="group" aria-label="${tr('Playback layout','播放布局')}">
          <button class="btn btn-outline" type="button" data-mode="single" aria-pressed="false">${tr('Single view','单视角')}</button>
          <button class="btn btn-outline" type="button" data-mode="multi" aria-pressed="true">${tr('Multi-view','多视角')}</button>
        </div>` : ''}
        <div class="archive-controls archive-tabs" role="group" aria-label="${tr('Camera or feedback','相机或反馈')}">
          ${tracks.map(track => `<button class="btn btn-outline" type="button" data-track="${track}" aria-pressed="false">${label[track]}</button>`).join('')}
        </div>
      </div>
      <div class="archive-grid">
        ${tracks.map(track => `<figure class="archive-track" data-pane="${track}" hidden>
          <figcaption>${label[track]}</figcaption>
          ${media[track] ? `<video muted playsinline preload="none" data-poster="${assetUrl(media[track].poster)}" aria-label="${label[track]}"></video>`
            : `<div class="archive-empty">${track === 'web' && run.events
                ? tr('Recording unavailable. The event panel below uses the archived event stream.', '暂无录屏。下方事件面板来自归档事件流。')
                : tr('Recording unavailable for this run.', '当前运行暂无对应录像。')}</div>`}
        </figure>`).join('')}
      </div>
      ${!zh && media.web && media.web.language !== 'en' ? feedbackGuide() : ''}
      <div class="archive-timeline">
        ${available.length ? `<div class="archive-scrubber">
          <span>${tr('Presentation time', '录像时钟')}</span>
          <input data-scrub type="range" min="0" max="0" step="0.01" value="0" aria-label="${tr('Presentation time', '录像时钟')}" disabled>
          <output data-time class="mono">0:00.00</output>
        </div>` : ''}
        <p data-status class="archive-status" role="status">${tr('Loading event archive…', '正在读取事件档案…')}</p>
        ${archiveNavigatorMarkup(lang,run)}
        <dl class="replay-metrics">
          <div><dt>${tr('Archived samples','归档样品')}</dt><dd>${run.samples_archived}</dd></div>
          <div><dt>${tr('Applied trajectories audited','已审计的应用轨迹')}</dt><dd>${run.audited_trajectories}/${run.applied_trajectories}</dd></div>
        </dl>
      </div>
    </section>`;

  const find = selector => root.querySelector(selector);
  const listen = (element, event, handler) => element?.addEventListener(event, handler, { signal });
  const video = Object.fromEntries(available.map(track => [track, find(`[data-pane="${track}"] video`)]));
  const initialized = new Set();
  const scrub = find('[data-scrub]');
  const status = find('[data-status]');
  const eventPanel = find('[data-event]');
  let active = available[0] || (run.events ? 'web' : 'overview');
  let mode = available.length > 1 ? 'multi' : 'single';
  let leader = active;
  let presentation = 0;
  let rows = [];
  let records = [];
  let anchors = {};
  let raf = 0;
  let selectedIndex = -1;
  let resume = false;
  let correctingLeader = false;
  let playbackReady = false;
  const duration = media.overview?.duration ?? media[leader]?.duration ?? 0;
  const navigator = mountEventNavigator(root,run,lang,signal,jump,formatTime);

  function connectedTracks() {
    return mode === 'multi' && !Object.keys(anchors).length
      ? [leader].filter(track => video[track])
      : mode === 'multi' ? available : [active].filter(track => video[track]);
  }

  function localTime(track, clock) {
    const mapping = anchors[track];
    return Math.max(0, Math.min(media[track].duration - 0.001,
      mapping ? mapTime(mapping, clock, 'clock', 'pts') : clock));
  }

  function toClock(track, pts) {
    const mapping = anchors[track];
    return Math.min(duration, Math.max(0, mapping ? mapTime(mapping, pts, 'pts', 'clock') : pts));
  }

  function displayEvent(index) {
    if (index === selectedIndex || !rows[index]) return;
    selectedIndex = index;
    const row = rows[index];
    const raw = records[index];
    navigator.setSelected(index);
    const details = [
      ['Event', '事件', row.event_id || row.source_event_id || `#${row.event_seq}`],
      ['Kind', '类型', row.kind],
      ['Campaign time', '仿真时钟', (row.campaign_time_s ?? raw?.campaign_time_s ?? raw?.sim_time_s) != null
        ? `${Number(row.campaign_time_s ?? raw?.campaign_time_s ?? raw?.sim_time_s).toFixed(2)} s` : '—'],
      ['Presentation', '录像时间', row.presentation_time_s != null ? formatTime(row.presentation_time_s) : '—'],
      ['Overview frame', '全景帧', row.overview_frame_index ?? '—'],
      ['Overhead frame', '俯视帧', row.overhead_frame_index ?? '—'],
      ['Web frame', '工作台帧', row.web_frame_index ?? '—']
    ];
    if (row.source_run_id) details.push(['Source run','来源运行',row.source_run_id]);
    if (raw?.world_revision != null) details.push(['World revision','世界状态版本',raw.world_revision]);
    if (raw?.subject_id) details.push(['Subject','对象',raw.subject_id]);
    if (raw?.step_id) details.push(['Step','步骤',raw.step_id]);
    if (raw?.status) details.push(['Recorded status','记录状态',raw.status]);
    eventPanel.replaceChildren(...details.map(([en, cn, value]) => {
      const item = document.createElement('div');
      const term = document.createElement('dt');
      const definition = document.createElement('dd');
      term.textContent = tr(en, cn);
      definition.textContent = value;
      item.append(term, definition);
      return item;
    }));
  }

  function updateClock(clock, followEvents = true) {
    presentation = Math.min(duration, Math.max(0, clock));
    if (scrub) scrub.value = presentation;
    if (scrub) find('[data-time]').textContent = `${formatTime(presentation)} / ${formatTime(duration)}`;
    if (followEvents && rows[0]?.presentation_time_s != null) {
      displayEvent(lowerOrEqual(rows, presentation + 0.002, 'presentation_time_s'));
    }
  }

  function align(track, clock, tolerance) {
    const element = video[track];
    if (!element?.src || element.readyState < 1) return;
    const target = localTime(track, clock);
    if (Math.abs(element.currentTime - target) > tolerance) {
      if (track === leader) correctingLeader = true;
      element.currentTime = target;
    }
  }

  function seek(clock, followEvents = true) {
    updateClock(clock, followEvents);
    connectedTracks().forEach(track => align(track, presentation, 0.0005));
  }

  function ensureSource(track) {
    if (!video[track] || video[track].getAttribute('src')) return;
    video[track].poster = video[track].dataset.poster;
    video[track].src = assetUrl(media[track].src);
    video[track].preload = 'metadata';
  }

  function setLayout() {
    const shown = mode === 'multi' ? tracks : [active];
    for (const track of tracks) {
      find(`[data-pane="${track}"]`).hidden = !shown.includes(track);
      find(`[data-track="${track}"]`).setAttribute('aria-pressed', String(active === track));
      if (video[track]) video[track].controls = track === leader && shown.includes(track);
      if (shown.includes(track)) ensureSource(track);
      if (!shown.includes(track)) video[track]?.pause();
    }
    find('.archive-grid').classList.toggle('is-multi', mode === 'multi');
    const guide = find('[data-feedback-guide]');
    if (guide) guide.hidden = !shown.includes('web');
    root.querySelectorAll('[data-mode]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.mode === mode));
    });
    if (scrub) scrub.disabled = !video[leader] || !playbackReady;
    seek(presentation, false);
  }

  function syncFollowers(play) {
    connectedTracks().filter(track => track !== leader).forEach(track => {
      const element = video[track];
      if (!play) element.pause();
      else if (element.paused) element.play().catch(() => {});
    });
  }

  function tick() {
    const current = video[leader];
    if (initialized.has(leader) && !current.seeking && !correctingLeader) {
      updateClock(toClock(leader, current.currentTime), !current.paused);
      if (mode === 'multi' && playbackReady) connectedTracks().filter(track => track !== leader)
        .forEach(track => {
          if (!video[track].seeking) align(track, presentation, current.paused ? 0.045 : 0.12);
        });
    }
    raf = requestAnimationFrame(tick);
  }

  for (const track of available) {
    const element = video[track];
    listen(element, 'loadedmetadata', () => {
      align(track, presentation, 0.001);
      initialized.add(track);
      if (track === leader && resume) {
        resume = false;
        element.play().catch(() => {});
      }
    });
    listen(element, 'seeked', () => {
      if (track === leader) correctingLeader = false;
    });
    listen(element, 'seeking', () => {
      if (track === leader && !correctingLeader) {
        updateClock(toClock(track, element.currentTime));
        connectedTracks().filter(t => t !== track).forEach(t => align(t, presentation, 0.002));
      }
    });
    listen(element, 'play', () => {
      if (track === leader && playbackReady) syncFollowers(true);
    });
    listen(element, 'pause', () => {
      if (track === leader) syncFollowers(false);
    });
    listen(element, 'ratechange', () => {
      if (track === leader) connectedTracks().filter(t => t !== track).forEach(t => {
        video[t].playbackRate = element.playbackRate;
      });
    });
    listen(element, 'error', () => {
      if (element.parentElement.querySelector('.archive-empty')) return;
      const warning = document.createElement('p');
      warning.className = 'archive-empty';
      warning.textContent = tr('Video could not be loaded.', '无法加载录像。');
      element.after(warning);
    });
  }

  function changeView(nextMode, nextTrack) {
    const before = video[leader];
    const wasPlaying = before && !before.paused;
    const priorLeader = leader;
    active = nextTrack;
    mode = nextMode;
    leader = mode === 'multi' ? (video[active] ? active : available[0]) : active;
    if (priorLeader !== leader) {
      before?.pause();
      correctingLeader = false;
    }
    setLayout();
    if (wasPlaying && video[leader]) {
      resume = video[leader].readyState < 1;
      if (!resume) video[leader].play().catch(() => {});
      if (mode === 'multi' && playbackReady) syncFollowers(true);
    } else {
      syncFollowers(false);
    }
  }

  root.querySelectorAll('[data-track]').forEach(btn => listen(btn, 'click', () => changeView(mode, btn.dataset.track)));
  root.querySelectorAll('[data-mode]').forEach(btn => listen(btn, 'click', () => changeView(btn.dataset.mode, active)));
  listen(scrub, 'input', () => seek(Number(scrub.value)));

  function jump(index) {
    const i = Math.min(rows.length - 1, Math.max(0, index));
    const row = rows[i];
    if (!row) return;
    connectedTracks().forEach(track => video[track].pause());
    displayEvent(i);
    if (row.presentation_time_s != null) seek(row.presentation_time_s, false);
  }

  root.querySelectorAll('[data-experience]').forEach(button => listen(button, 'click', () => {
    const research = button.dataset.experience === 'research';
    root.querySelectorAll('[data-experience]').forEach(control => control.setAttribute('aria-pressed', String(control === button)));
    find('[data-view-settings]').hidden = !research;
    navigator.setResearch(research);
    if (!research) changeView('single', available[0] || active);
  }));
  listen(find('[data-copy-run]'), 'click', async () => {
    try {
      await window.navigator.clipboard.writeText(run.run_id);
      find('[data-copy-status]').textContent = tr('Copied','已复制');
    } catch {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(find('[data-copy-run] span'));
      selection.removeAllRanges();
      selection.addRange(range);
      find('[data-copy-status]').textContent = tr('ID selected. Press Ctrl+C to copy.','已选中编号。按 Ctrl+C 复制。');
    }
  });
  navigator.setResearch(true);
  setLayout();
  raf = requestAnimationFrame(tick);

  const eventRequest = run.events ? fetch(assetUrl(run.events), { signal }).then(async response => {
    if (!response.ok) throw new Error('Event archive unavailable');
    return (await response.text()).trim().split('\n').filter(Boolean).map(line => JSON.parse(line));
  }) : Promise.resolve([]);
  const timelineRequest = run.timeline ? readJson(run.timeline, signal) : Promise.resolve(null);
  Promise.allSettled([eventRequest, timelineRequest]).then(([eventsResult, timelineResult]) => {
    if (signal.aborted) return;
    records = eventsResult.value ?? [];
    const timeline = timelineResult.value;
    if (timeline?.run_id === run.run_id) {
      rows = timeline.events;
      anchors = Object.fromEntries(available.map(track => [track, rows.filter(row => row[frameKeys[track]] != null).map(row => ({
        clock: row.presentation_time_s,
        pts: media[track].pts_start_s + row[frameKeys[track]] / media[track].fps
      }))]).filter(([, points]) => points.length));
    } else {
      rows = records;
    }

    playbackReady = !!duration;
    if (scrub) scrub.max = duration;
    status.textContent = rows.length
      ? (Object.keys(anchors).length > 1
        ? tr(`${rows.length.toLocaleString()} recorded events · synchronization uses frame anchors`,
             `${rows.length.toLocaleString()} 条记录事件 · 按帧锚点同步`)
        : tr(`${rows.length.toLocaleString()} recorded events · frame mapping unavailable`,
             `${rows.length.toLocaleString()} 条记录事件 · 暂无帧映射`))
      : tr('Event archive unavailable for this run.', '当前运行暂无公开事件档案。');
    if (rows.length) {
      navigator.use(rows,records);
      displayEvent(0);
    }
    setLayout();
    if (video[leader] && !video[leader].paused) syncFollowers(true);
  });

  return () => {
    aborter.abort();
    cancelAnimationFrame(raf);
    for (const element of Object.values(video)) {
      element.pause();
      element.removeAttribute('src');
      element.load();
    }
  };
}
