// Ordo Mundi offline cache
// The game page is loaded from the network first (so uploads show up straight away) and from the cache when offline or slow.
const CACHE = 'ordomundi-355ffb4c5d';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png'];
const fresh = u => new Request(u, { cache: 'no-cache' });  // revalidate with the server, never take the browser's stale copy
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(fresh))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
function page(e) {
  const net = fetch(fresh('./index.html')).then(r => {
    if (!r.ok) throw new Error(r.status);
    const copy = r.clone();
    e.waitUntil(caches.open(CACHE).then(c => Promise.all([c.put('./index.html', copy.clone()), c.put('./', copy)])));
    return r;
  });
  const cached = () => caches.match('./index.html');
  const slow = new Promise(res => setTimeout(res, 4000)).then(cached);
  e.waitUntil(net.catch(() => {}));
  return Promise.race([net.catch(cached), slow.then(hit => hit || net)]).then(r => r || net).catch(cached);
}
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;     // Firebase and other sites: straight to the network
  if (u.pathname.endsWith('/firebase-config.json')) return;           // always the current settings
  if (r.mode === 'navigate' || u.pathname.endsWith('/index.html')) { e.respondWith(page(e)); return; }
  e.respondWith(caches.match(r, { ignoreSearch: true }).then(hit => hit || fetch(r)));
});
