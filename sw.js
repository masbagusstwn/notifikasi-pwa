'use strict';
/* Notification App — service worker
   - Cache app shell versi notifikasi-v16
   - Navigasi network-first, fallback cache saat offline
   - Push: tampilkan notifikasi {title, body, url, tag}
   - Klik notifikasi: fokus tab yang ada atau buka url tujuan */

var CACHE = 'notifikasi-v16';
var APP_SHELL = [
  './',
  './index.html',
  './manifest.json',
  './icon.svg',
  './icon-192.png',
  './icon-512.png',
  './apple-touch-icon.png'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return cache.addAll(APP_SHELL);
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (key) {
        return key === CACHE ? null : caches.delete(key);
      }));
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;

  // Navigasi: network-first supaya versi terbaru selalu tampil,
  // cache hanya jadi cadangan saat offline.
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req, { cache: 'no-store' }).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (cache) {
          cache.put('./index.html', copy);
        });
        return res;
      }).catch(function () {
        return caches.match('./index.html', { ignoreSearch: true });
      })
    );
    return;
  }

  // Aset statis se-origin: cache-first, perbarui di latar belakang.
  var url = new URL(req.url);
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.match(req, { ignoreSearch: true }).then(function (cached) {
        var jaringan = fetch(req).then(function (res) {
          if (res && res.ok) {
            var copy = res.clone();
            caches.open(CACHE).then(function (cache) { cache.put(req, copy); });
          }
          return res;
        }).catch(function () { return cached; });
        return cached || jaringan;
      })
    );
  }
});

self.addEventListener('push', function (event) {
  var data = {};
  try {
    data = event.data ? event.data.json() : {};
  } catch (e) {
    data = { body: event.data ? event.data.text() : '' };
  }
  var title = data.title || 'Notification App';
  var options = {
    body: data.body || 'Ada aktivitas baru.',
    icon: './icon-192.png',
    badge: './icon-192.png',
    tag: data.tag || 'notifikasi-mas',
    renotify: true,
    data: { url: data.url || './' }
  };
  var janji = [self.registration.showNotification(title, options)];
  // Tanda terima: laporkan ke Worker bahwa push benar-benar sampai
  // dan ditampilkan perangkat ini. Gagal melapor tidak mengganggu
  // notifikasinya.
  if (data.ack) {
    janji.push(fetch(data.ack, { method: 'POST' }).catch(function () {}));
  }
  event.waitUntil(Promise.all(janji));
});

self.addEventListener('notificationclick', function (event) {
  event.notification.close();
  var tujuan = (event.notification.data && event.notification.data.url) || './';
  var urlTujuan = new URL(tujuan, self.registration.scope).href;
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (clients) {
      for (var i = 0; i < clients.length; i++) {
        var client = clients[i];
        if (client.url.indexOf(self.registration.scope) === 0 && 'focus' in client) {
          if ('navigate' in client) {
            return client.navigate(urlTujuan).then(function (c) {
              return (c || client).focus();
            }).catch(function () { return client.focus(); });
          }
          return client.focus();
        }
      }
      return self.clients.openWindow(urlTujuan);
    })
  );
});
