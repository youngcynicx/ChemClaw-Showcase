import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';

const [baseArg, playwrightPath] = process.argv.slice(2);
const base = new URL(baseArg);
const { chromium } = createRequire(import.meta.url)(resolve(playwrightPath));

async function json(path) {
  const response = await fetch(new URL(path, base), { cache: 'no-store' });
  assert.equal(response.status, 200, path);
  return response.json();
}

const [runs, media, routes, experimentData] = await Promise.all([
  json('data/runs/run-manifest.json'), json('data/media/media-manifest.json'), json('data/routes.json'),
  json('data/experiments/experiments.json'),
]);
const index = new Map(runs.runs.map(run => [run.run_id, run]));
const assets = new Map(media.assets.map(asset => [asset.asset_id, asset]));
const entries = ['cross-material', 'stober', 'zif8'].map(slug => {
  const experiment = experimentData.experiments.find(entry => entry.slug === slug);
  assert(experiment, slug);
  return [slug, experiment.primaryRunId];
});
const hero = assets.get(runs.hero_asset_id);
assert.equal(hero.asset_status, 'current');
assert.equal(hero.source_asset_id, index.get(runs.featured_run_id).media.overview);
assert.equal(hero.render_id, 'c01-reference-r1');
for (const asset of new Map(media.assets.map(asset => [asset.src, asset])).values()) {
  const response = await fetch(new URL(asset.src, base), { headers: { Range: 'bytes=0-1023' } });
  assert.equal(response.status, 206, asset.src);
  assert.equal(response.headers.get('content-range'), 'bytes 0-1023/' + asset.file_size);
  assert.equal((await response.arrayBuffer()).byteLength, 1024);
}

const browser = await chromium.launch({ channel: 'chrome', headless: true });
try {
  for (const [width, height] of [[1440, 900], [1920, 1080], [390, 844]]) {
    const page = await browser.newPage({ viewport: { width, height }, hasTouch: width < 500 });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    const go = async path => {
      assert.equal((await page.goto(new URL(path, base).href)).status(), 200, path);
      await page.locator('#app-main h1').first().waitFor();
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2), path);
    };
    const lang = width < 500 ? 'zh' : 'en';
    if (width === 1440) {
      for (const route of Object.keys(routes)) await go(route);
    }
    await go(lang + '/');
    await page.locator('.hero-video').evaluate(video => video.play());
    await page.waitForFunction(() => document.querySelector('.hero-video').currentTime > 0.2);
    assert.deepEqual(await page.locator('.hero-video').evaluate(video => [video.videoWidth, video.videoHeight]), hero.resolution);
    const appUrl = new URL(await page.locator('script[type="module"]').evaluate(script => script.src));
    const appVersion = appUrl.searchParams.get('v');
    assert.match(appVersion ?? '', /^[a-f0-9]{12}$/);
    const [replayResponse] = await Promise.all([
      page.waitForResponse(response => new URL(response.url()).pathname.endsWith('/components/runViewer.js')),
      page.locator(`[data-open-run="${runs.featured_run_id}"]`).first().click()
    ]);
    assert.equal(new URL(replayResponse.url()).searchParams.get('v'), appVersion);
    await page.locator('#run-modal [data-mode=multi][aria-pressed=true]').waitFor();
    await page.locator('#run-modal-close').click();
    await page.locator('[data-switch-lang="' + (lang === 'zh' ? 'en' : 'zh') + '"]').click();
    await page.waitForURL('**/' + (lang === 'zh' ? 'en' : 'zh') + '/');
    await go(lang + '/experiments/');
    const posters = await page.locator('.exp-card-visual img').evaluateAll(images => images.map(image => image.src));
    for (const [experiment, id] of entries) {
      const run = index.get(id);
      assert(run.recording_report && run.timeline_verified);
      assert.equal(run.render_id, 'c01-console-r2');
      const overview = assets.get(run.media.overview);
      assert.deepEqual(overview.resolution, [1088, 782]);
      assert(posters.some(poster => poster.endsWith('/' + overview.poster)), experiment);
      await go(lang + '/experiments/' + experiment + '/');
      const event = Math.floor(run.events_count / 2);
      const mapping = (await json(run.timeline)).events[event - 1];
      await go(lang + '/evidence/' + id + '/');
      const launch = page.locator('[data-inline-run="' + id + '"]');
      if (await launch.count()) await launch.first().click();
      const research = page.locator('[data-experience=research]');
      await research.waitFor();
      assert.equal(await research.getAttribute('aria-pressed'), 'true');
      assert.equal(await page.locator('[data-mode=multi]').getAttribute('aria-pressed'), 'true');
      assert.deepEqual(await page.locator('[data-pane]:visible').evaluateAll(panes =>
        panes.map(pane => pane.dataset.pane)), ['overview', 'overhead', 'web']);
      await page.locator('[data-event-query]').fill(mapping.event_id);
      await page.locator('[data-event-results] [data-row="' + (event - 1) + '"]').click();
      const wanted = [mapping.overview_frame_index, mapping.overhead_frame_index, mapping.web_frame_index].map(frame => frame / 24);
      await page.waitForFunction(expected => {
        const videos = [...document.querySelectorAll('.archive-grid video')];
        return videos.length === 3 && videos.every((video, i) =>
          video.readyState >= 2 && !video.seeking && Math.abs(video.currentTime - expected[i]) < .08);
      }, wanted, { timeout: 35000 });
      await page.locator('[data-track=web]').click();
      await page.locator('[data-mode=single]').click();
      assert.equal(await page.locator('[data-pane]:visible').count(), 1);
      assert(await page.locator('[data-pane=web] video').isVisible());
      const download = await page.request.get(new URL(run.recording_report, base).href);
      assert.equal(download.status(), 200);
      const report = await download.json();
      assert.equal(report.run_id, id);
      assert.equal(report.camera_provenance.camera, 'Cam_Product_65mm');
      assert.equal(report.web_interface, 'console-r2');
      assert.equal((await page.request.get(new URL(run.timeline_csv, base).href)).status(), 200);
    }
    assert.deepEqual(errors, []);
    console.log(base.href, width + '×' + height, 'hero, language, 3 synchronized runs, downloads');
    await page.close();
  }
} finally {
  await browser.close();
}
