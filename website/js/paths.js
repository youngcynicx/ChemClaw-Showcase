export const siteRoot = new URL('../../', import.meta.url);

export function assetUrl(path) {
  return siteRoot.protocol === 'file:' ? `/${path}` : new URL(path, siteRoot).href;
}

export function routeUrl(path) {
  const url = new URL(path.replace(/^\//, ''), siteRoot.protocol === 'file:' ? 'https://showcase.invalid/' : siteRoot);
  if (!url.pathname.endsWith('/')) url.pathname += '/';
  return url.pathname + url.search + url.hash;
}

export async function readJson(path, signal) {
  const response = await fetch(assetUrl(path), { signal });
  if (!response.ok) throw new Error(`HTTP ${response.status} · ${path}`);
  return response.json();
}
