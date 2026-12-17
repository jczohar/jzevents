/* Service worker של JzEvents — עבודה מלאה בלי אינטרנט.
   המטמון נבנה מרשימת הקבצים (גרסה לפי תוכן). גרסה חדשה מותקנת ברקע וחלה בפתיחה הבאה של האפליקציה. */
const VERSION = '20261216-04-a3177fe6';
const CACHE = 'jzevents-' + VERSION;
const PRECACHE = [
 "./",
 "fonts/alef-hebrew-400-normal.woff2",
 "fonts/alef-hebrew-700-normal.woff2",
 "fonts/alef-latin-400-normal.woff2",
 "fonts/alef-latin-700-normal.woff2",
 "fonts/amatic-sc-hebrew-400-normal.woff2",
 "fonts/amatic-sc-hebrew-700-normal.woff2",
 "fonts/amatic-sc-latin-400-normal.woff2",
 "fonts/amatic-sc-latin-700-normal.woff2",
 "fonts/amatic-sc-latin-ext-400-normal.woff2",
 "fonts/amatic-sc-latin-ext-700-normal.woff2",
 "fonts/assistant-hebrew-400-normal.woff2",
 "fonts/assistant-hebrew-600-normal.woff2",
 "fonts/assistant-hebrew-700-normal.woff2",
 "fonts/assistant-latin-400-normal.woff2",
 "fonts/assistant-latin-600-normal.woff2",
 "fonts/assistant-latin-700-normal.woff2",
 "fonts/assistant-latin-ext-400-normal.woff2",
 "fonts/assistant-latin-ext-600-normal.woff2",
 "fonts/assistant-latin-ext-700-normal.woff2",
 "fonts/caveat-latin-500-normal.woff2",
 "fonts/caveat-latin-700-normal.woff2",
 "fonts/caveat-latin-ext-500-normal.woff2",
 "fonts/caveat-latin-ext-700-normal.woff2",
 "fonts/cormorant-garamond-latin-500-italic.woff2",
 "fonts/cormorant-garamond-latin-500-normal.woff2",
 "fonts/cormorant-garamond-latin-700-normal.woff2",
 "fonts/cormorant-garamond-latin-ext-500-italic.woff2",
 "fonts/cormorant-garamond-latin-ext-500-normal.woff2",
 "fonts/cormorant-garamond-latin-ext-700-normal.woff2",
 "fonts/dancing-script-latin-500-normal.woff2",
 "fonts/dancing-script-latin-700-normal.woff2",
 "fonts/dancing-script-latin-ext-500-normal.woff2",
 "fonts/dancing-script-latin-ext-700-normal.woff2",
 "fonts/david-libre-hebrew-400-normal.woff2",
 "fonts/david-libre-hebrew-500-normal.woff2",
 "fonts/david-libre-hebrew-700-normal.woff2",
 "fonts/david-libre-latin-400-normal.woff2",
 "fonts/david-libre-latin-500-normal.woff2",
 "fonts/david-libre-latin-700-normal.woff2",
 "fonts/david-libre-latin-ext-400-normal.woff2",
 "fonts/david-libre-latin-ext-500-normal.woff2",
 "fonts/david-libre-latin-ext-700-normal.woff2",
 "fonts/frank-ruhl-libre-hebrew-500-normal.woff2",
 "fonts/frank-ruhl-libre-hebrew-700-normal.woff2",
 "fonts/frank-ruhl-libre-hebrew-900-normal.woff2",
 "fonts/frank-ruhl-libre-latin-500-normal.woff2",
 "fonts/frank-ruhl-libre-latin-700-normal.woff2",
 "fonts/frank-ruhl-libre-latin-900-normal.woff2",
 "fonts/frank-ruhl-libre-latin-ext-500-normal.woff2",
 "fonts/frank-ruhl-libre-latin-ext-700-normal.woff2",
 "fonts/frank-ruhl-libre-latin-ext-900-normal.woff2",
 "fonts/great-vibes-latin-400-normal.woff2",
 "fonts/great-vibes-latin-ext-400-normal.woff2",
 "fonts/heebo-hebrew-300-normal.woff2",
 "fonts/heebo-hebrew-400-normal.woff2",
 "fonts/heebo-hebrew-500-normal.woff2",
 "fonts/heebo-hebrew-600-normal.woff2",
 "fonts/heebo-hebrew-700-normal.woff2",
 "fonts/heebo-hebrew-800-normal.woff2",
 "fonts/heebo-latin-300-normal.woff2",
 "fonts/heebo-latin-400-normal.woff2",
 "fonts/heebo-latin-500-normal.woff2",
 "fonts/heebo-latin-600-normal.woff2",
 "fonts/heebo-latin-700-normal.woff2",
 "fonts/heebo-latin-800-normal.woff2",
 "fonts/heebo-latin-ext-300-normal.woff2",
 "fonts/heebo-latin-ext-400-normal.woff2",
 "fonts/heebo-latin-ext-500-normal.woff2",
 "fonts/heebo-latin-ext-600-normal.woff2",
 "fonts/heebo-latin-ext-700-normal.woff2",
 "fonts/heebo-latin-ext-800-normal.woff2",
 "fonts/inter-latin-400-normal.woff2",
 "fonts/inter-latin-500-normal.woff2",
 "fonts/inter-latin-600-normal.woff2",
 "fonts/inter-latin-700-normal.woff2",
 "fonts/inter-latin-ext-400-normal.woff2",
 "fonts/inter-latin-ext-500-normal.woff2",
 "fonts/inter-latin-ext-600-normal.woff2",
 "fonts/inter-latin-ext-700-normal.woff2",
 "fonts/lobster-latin-400-normal.woff2",
 "fonts/lobster-latin-ext-400-normal.woff2",
 "fonts/miriam-libre-hebrew-400-normal.woff2",
 "fonts/miriam-libre-hebrew-700-normal.woff2",
 "fonts/miriam-libre-latin-400-normal.woff2",
 "fonts/miriam-libre-latin-700-normal.woff2",
 "fonts/miriam-libre-latin-ext-400-normal.woff2",
 "fonts/miriam-libre-latin-ext-700-normal.woff2",
 "fonts/pacifico-latin-400-normal.woff2",
 "fonts/pacifico-latin-ext-400-normal.woff2",
 "fonts/playfair-display-latin-600-italic.woff2",
 "fonts/playfair-display-latin-600-normal.woff2",
 "fonts/playfair-display-latin-700-normal.woff2",
 "fonts/playfair-display-latin-ext-600-italic.woff2",
 "fonts/playfair-display-latin-ext-600-normal.woff2",
 "fonts/playfair-display-latin-ext-700-normal.woff2",
 "fonts/rubik-hebrew-400-normal.woff2",
 "fonts/rubik-hebrew-500-normal.woff2",
 "fonts/rubik-hebrew-700-normal.woff2",
 "fonts/rubik-latin-400-normal.woff2",
 "fonts/rubik-latin-500-normal.woff2",
 "fonts/rubik-latin-700-normal.woff2",
 "fonts/rubik-latin-ext-400-normal.woff2",
 "fonts/rubik-latin-ext-500-normal.woff2",
 "fonts/rubik-latin-ext-700-normal.woff2",
 "fonts/secular-one-hebrew-400-normal.woff2",
 "fonts/secular-one-latin-400-normal.woff2",
 "fonts/secular-one-latin-ext-400-normal.woff2",
 "fonts/suez-one-hebrew-400-normal.woff2",
 "fonts/suez-one-latin-400-normal.woff2",
 "fonts/suez-one-latin-ext-400-normal.woff2",
 "fonts/varela-round-hebrew-400-normal.woff2",
 "fonts/varela-round-latin-400-normal.woff2",
 "fonts/varela-round-latin-ext-400-normal.woff2",
 "icons/apple-touch-icon.png",
 "icons/favicon-64.png",
 "icons/icon-192.png",
 "icons/icon-512.png",
 "icons/icon-maskable-192.png",
 "icons/icon-maskable-512.png",
 "index.html",
 "manifest.webmanifest",
 "vendor/Sortable.min.js",
 "vendor/fonts.css",
 "vendor/jspdf.umd.min.js",
 "vendor/jszip.min.js",
 "vendor/lucide.min.js",
 "vendor/tailwind.css",
 "vendor/xlsx.min.js"
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(PRECACHE.map(u => new Request(u, { cache: 'reload' })))));
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('jzevents-') && k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('message', (e) => {
  const d = e.data || {};
  if (d.type === 'GET_VERSION' && e.ports && e.ports[0]) e.ports[0].postMessage({ version: VERSION });
  else if (d.type === 'SKIP_WAITING') self.skipWaiting();
  else if (d.type === 'CACHE_URLS' && Array.isArray(d.urls)) {
    e.waitUntil(caches.open(CACHE).then(c => Promise.all(d.urls.map(u => fetch(u, { mode: 'no-cors' }).then(r => c.put(u, r)).catch(() => {})))));
  }
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;            // קריאות חוץ (בנק ישראל, ספקי SMS...) עוברות ישר לרשת
  if (req.mode === 'navigate') {                          // פתיחת האפליקציה: תמיד מהמטמון (ואם אין — מהרשת)
    e.respondWith(caches.match('./index.html', { ignoreSearch: true }).then(r => r || caches.match('./')).then(r => r || fetch(req)));
    return;
  }
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req).then(res => {
    if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  })));
});
