// Offline cache for the whole site: Ordo Mundi, the game picker and every game folder.
// Each page is loaded from the network first (so uploads show up straight away) and from the cache when offline or slow.
// A navigation gets the index.html of its own folder, so /ordo-temporum/ opens Ordo Temporum, not the page at the top.
const CACHE = 'ordo-7acf685ccd';
const FILES = ["./", "./index.html", "./manifest.webmanifest", "./icon-180.png", "./icon-192.png", "./icon-512.png", "./ordo-temporum/", "./ordo-temporum/index.html", "./ordo-temporum/manifest.webmanifest", "./ordo-temporum/icon-180.png", "./ordo-temporum/icon-192.png", "./ordo-temporum/icon-512.png", "./ordo-locorum/", "./ordo-locorum/index.html", "./ordo-locorum/manifest.webmanifest", "./ordo-locorum/icon-180.png", "./ordo-locorum/icon-192.png", "./ordo-locorum/icon-512.png", "./ordo-fugae/", "./ordo-fugae/index.html", "./ordo-fugae/manifest.webmanifest", "./ordo-fugae/icon-180.png", "./ordo-fugae/icon-192.png", "./ordo-fugae/icon-512.png", "./quis-sum/", "./quis-sum/index.html", "./quis-sum/manifest.webmanifest", "./quis-sum/icon-180.png", "./quis-sum/icon-192.png", "./quis-sum/icon-512.png", "./ordo-mundi/", "./ordo-mundi/index.html", "./ordo-mundi/manifest.webmanifest", "./ordo-mundi/icon-180.png", "./ordo-mundi/icon-192.png", "./ordo-mundi/icon-512.png"];
const fresh = u => new Request(u, { cache: 'no-cache' });  // revalidate with the server, never take the browser's stale copy
self.addEventListener('install', e => {
  // a file that isn't uploaded yet must not block the rest
  e.waitUntil(caches.open(CACHE).then(c => Promise.allSettled(FILES.map(f => c.add(fresh(f))))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
const BASE = new URL('./', self.location).pathname;   // e.g. /Ordo-Mundi/
function indexFor(u) {
  if (!u.pathname.startsWith(BASE)) return null;
  let rest = u.pathname.slice(BASE.length).replace(/index\.html$/, '');
  if (rest && !rest.endsWith('/')) { if (/\.[a-z0-9]+$/i.test(rest)) return null; rest += '/'; }
  return './' + rest + 'index.html';
}
function page(e, idx) {
  const dir = idx.replace(/index\.html$/, '');
  const net = fetch(fresh(idx)).then(r => {
    if (!r.ok) throw new Error(r.status);
    const copy = r.clone();
    e.waitUntil(caches.open(CACHE).then(c => Promise.all([c.put(idx, copy.clone()), c.put(dir, copy)])));
    return r;
  });
  const cached = () => caches.match(idx).then(hit => hit || caches.match(dir));
  const slow = new Promise(res => setTimeout(res, 4000)).then(cached);
  e.waitUntil(net.catch(() => {}));
  return Promise.race([net.catch(cached), slow.then(hit => hit || net)]).then(r => r || net).catch(cached);
}
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;     // Firebase and other sites: straight to the network
  if (u.pathname.endsWith('/firebase-config.json')) return;           // always the current settings
  if (r.mode === 'navigate' || u.pathname.endsWith('/index.html')) {
    const idx = indexFor(u);
    if (idx) { e.respondWith(page(e, idx)); return; }
  }
  e.respondWith(caches.match(r, { ignoreSearch: true }).then(hit => hit || fetch(r)));
});
