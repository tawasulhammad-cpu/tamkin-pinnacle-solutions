/* TAMKIN Founder dashboard PWA service worker */
const CACHE = 'tamkin-admin-v9';
const SHELL = ['/admin.html', '/admin.webmanifest', '/assets/favicon.png', '/assets/tamkin-logo.png'];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

/* Network-first so approvals are never stale; cache is only an offline fallback.
   Only same-origin GETs for the admin shell are handled — API calls pass through. */
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== self.location.origin) return;
  const isShell = SHELL.includes(url.pathname);
  if (!isShell) return; /* admin app only: never intercept the member website */
  event.respondWith(
    fetch(event.request,{cache:'no-store'})
      .then((res) => {
        if (res.ok && isShell && url.pathname !== '/admin.html') {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(url.pathname, copy));
        }
        return res;
      })
      .catch(() => caches.match(url.pathname).then((hit) => hit || caches.match('/admin.html')))
  );
});

self.addEventListener('push', (event) => {
  let data = {};
  try { data = event.data ? event.data.json() : {}; } catch (e) { data = { body: event.data ? event.data.text() : '' }; }
  const title = data.title || 'New TAMKIN registration';
  const target = data.url || '/admin.html?view=pending&source=push';
  event.waitUntil(self.registration.showNotification(title, {
    body: data.body || 'A new registration is waiting for your approval. Tap to review.',
    icon: '/assets/favicon.png',
    badge: '/assets/favicon.png',
    tag: data.tag || 'tamkin-registration',
    renotify: true,
    requireInteraction: true,
    vibrate: [200, 100, 200],
    data: { url: target },
    actions: [{ action: 'open', title: 'Review & approve' }]
  }));
});

/* Tap opens the installed app (or focuses it) straight on pending approvals. */
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const target = new URL((event.notification.data && event.notification.data.url) || '/admin.html?view=pending&source=push', self.location.origin).href;
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
      for (const client of list) {
        if (new URL(client.url).pathname === '/admin.html' && 'focus' in client) {
          if ('navigate' in client) client.navigate(target).catch(() => {});
          return client.focus();
        }
      }
      return self.clients.openWindow(target);
    })
  );
});

self.addEventListener('pushsubscriptionchange', (event) => {
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true })
      .then((list) => list.forEach((c) => c.postMessage({ type: 'tamkin-push-resubscribe' })))
  );
});
