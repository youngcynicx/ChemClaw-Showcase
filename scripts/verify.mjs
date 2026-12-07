import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile, readdir, stat } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../_site/', import.meta.url));
const read = path => readFile(join(root,path));
const json = async path => JSON.parse(await read(path));
const [routes, manifests, media, experiments] = await Promise.all([
  json('data/routes.json'), json('data/runs/run-manifest.json'), json('data/media/media-manifest.json'),
  json('data/experiments/experiments.json')
]);
const runs = new Map(manifests.runs.map(run => [run.run_id,run]));
const assets = new Map(media.assets.map(asset => [asset.asset_id,asset]));
assert.equal(runs.size,manifests.runs.length);
assert.equal(assets.size,media.assets.length);
assert(runs.has(manifests.featured_run_id));
assert.equal(assets.get(manifests.hero_asset_id).run_id,manifests.featured_run_id);
assert.equal(Object.keys(routes).length, 2 * (7 + experiments.experiments.length + runs.size));
for (const [path, meta] of Object.entries(routes)) {
  const page = (await read(path+'index.html')).toString();
  assert(page.includes('<link rel="canonical" href="'+meta[path.split('/')[0]]+'"'));
  assert(page.includes('hreflang="zh-Hans"'));
  assert(page.includes('og:image'));
  assert(page.includes('name="twitter:card"'));
  const main = page.match(/<main\b[^>]*>([\s\S]+?)<\/main>/)?.[1];
  assert(main, path);
  assert.equal((main.match(/<h1\b/g) || []).length,1,path);
  assert(main.includes('<h2') || main.includes('<section'),path);
  assert(!main.includes('<video') || /^\w+\/$/.test(path), `Eager media element: ${path}`);
}
const home = (await read('en/index.html')).toString();
assert(home.includes('The laboratory itself becomes programmable'));
assert.equal((home.match(/<section[^>]+id="sec-/g) || []).length,6);
for (const lang of ['en', 'zh']) {
  for (const route of ['', 'platform/']) {
    const page = (await read(`${lang}/${route}index.html`)).toString();
    const stages = page.match(/<ol class="system-stages">([\s\S]+?)<\/ol>/)?.[1] ?? '';
    assert.equal((stages.match(/<li>/g) || []).length, 6, `${lang}/${route} architecture stages`);
  }
}
for (const exp of experiments.experiments) assert(runs.has(exp.primaryRunId));

for (const asset of assets.values()) {
  const video = await read(asset.src);
  assert(runs.has(asset.run_id));
  assert.equal(video.length,asset.file_size);
  assert.equal(createHash('sha256').update(video).digest('hex'),asset.sha256);
  assert(video.subarray(0,128).includes('moov'));
  assert(video.length <= 100 * 1024 ** 2);
  assert((await stat(join(root, asset.poster))).size > 0);
  if (asset.timeline_ref) assert.equal((await json(asset.timeline_ref)).run_id,asset.run_id);
}
const artifactFields = ['report','events','samples','inventory','audit','video_index','web_capture_index','timeline','timeline_csv','timeline_original','acceptance','recording_report'];
const cameras = { overview:'overview_frame_index', overhead:'overhead_frame_index', web:'web_frame_index' };
for (const run of runs.values()) {
  assert(!run.timeline_verified || run.timeline);
  for (const field of artifactFields) {
    for (const file of [].concat(run[field] || [])) assert((await stat(join(root,file))).isFile());
  }
  for (const id of Object.values(run.media)) assert.equal(assets.get(id).run_id,run.run_id);
  if (run.recording_report) {
    const report = await json(run.recording_report);
    assert.equal(report.run_id,run.run_id);
    assert.equal(report.render_id,run.render_id);
    assert.equal(report.source_event_count,run.events_count);
    assert.equal(report.timeline_status,'verified');
    assert.equal(report.execution_complete,true);
    for (const track of Object.keys(cameras)) {
      const asset = assets.get(run.media[track]);
      const result = report.tracks[track];
      assert.equal(asset.render_id,run.render_id);
      assert.equal(asset.asset_status,'current');
      assert.equal(asset.timeline_ref,run.timeline);
      assert.equal(asset.sha256,result.sha256);
      assert.equal(asset.frames,result.frame_count);
      assert.equal(asset.fps,result.fps);
      assert.deepEqual(asset.resolution,result.resolution);
    }
    for (const previous of run.media_history) {
      assert.equal((await json(previous.timeline)).run_id,run.run_id);
      for (const id of Object.values(previous.media)) assert.equal(assets.get(id).asset_status,'historical');
    }
  }
  if (!run.timeline) continue;
  const timeline = await json(run.timeline);
  const webIndex = run.web_capture_index ? await json(run.web_capture_index) : null;
  assert.equal(timeline.run_id, run.run_id);
  if (webIndex) {
    assert.equal(webIndex.run_id, run.run_id);
    assert.equal(webIndex.every_event_marker.length, timeline.events.length);
  }
  if (run.render_id === 'c01-console-r2') {
    const report = await json(run.recording_report);
    const prior = run.media_history.find(entry => entry.render_id === report.camera_provenance.source_render_id);
    assert.equal(report.web_interface, 'console-r2');
    assert.equal(webIndex.interface, report.web_interface);
    assert.equal(prior.render_id, 'c01-reference-r1');
    for (const track of ['overview', 'overhead']) {
      const current = assets.get(run.media[track]);
      const previous = assets.get(prior.media[track]);
      assert.equal(current.sha256, previous.sha256);
      assert.equal(current.src, previous.src);
    }
    assert.notEqual(assets.get(run.media.web).src, assets.get(prior.media.web).src);
    assert.deepEqual(timeline.events, (await json(prior.timeline)).events);
  }
  assert.equal(timeline.events.length,run.events_count);
  const raw = (await read(run.events)).toString().trim().split('\n').map(line => JSON.parse(line));
  assert.equal(raw.length,timeline.events.length);
  for (const [i, row] of timeline.events.entries()) {
    assert.equal(row.event_seq,raw[i].event_seq);
    assert(row.presentation_time_s >= 0);
    if (i) assert(row.presentation_time_s >= timeline.events[i-1].presentation_time_s);
    if (webIndex) {
      const marker = webIndex.every_event_marker[i];
      assert.equal(row.event_id, marker.event_id);
      assert.equal(row.web_frame_index, marker.browser_frame);
      assert.equal(row.overview_frame_index, marker.event_frame);
    }
    for (const [track, key] of Object.entries(cameras)) {
      const asset = assets.get(run.media[track]);
      if (asset) assert(Number.isInteger(row[key]) && row[key] >= 0 && row[key] < asset.frames);
    }
  }
}

async function total(path) {
  let bytes = 0;
  for (const entry of await readdir(path,{withFileTypes:true})) {
    assert(!/\.(zip|sqlite3|pem|key|log|xlsx)$/i.test(entry.name),entry.name);
    const file = join(path,entry.name);
    bytes += entry.isDirectory() ? await total(file) : (await stat(file)).size;
  }
  return bytes;
}
const bytes = await total(root);
assert(bytes <= 1_000_000_000);
console.log(`Verified ${Object.keys(routes).length} routes, ${runs.size} runs, ${assets.size} videos and ${(bytes/1e6).toFixed(2)} MB of publishable assets.`);
