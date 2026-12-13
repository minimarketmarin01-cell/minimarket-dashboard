// Service worker Minimarket Marín — v5 (ícono oficial "Marín Finanzas")
// - Permite instalar como app.
// - NUNCA cachea el HTML (siempre fresco, así el token/código nuevo entra al recargar).
// - NUNCA intercepta la llamada a Apps Script ni nada de otro dominio
//   (si lo hiciera, rompería la carga de datos por el redirect de Google).
const CACHE = 'marin-v11';

self.addEventListener('install', e => { self.skipWaiting(); });

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(k => k !== CACHE).map(k => caches.delete(k))
    )).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  // Solo intervenir en la navegación del PROPIO sitio (para bajar HTML fresco).
  // Todo lo demás (Apps Script, CDNs, imágenes) pasa directo sin tocarlo.
  if (e.request.mode === 'navigate' && url.origin === location.origin) {
    e.respondWith(fetch(e.request).catch(() => caches.match('./index.html')));
  }
  // Sin respondWith en el resto => el navegador maneja la petición normalmente.
});

// Aviso diario de cuentas por pagar (lo manda el servidor a las 9:00 hora Chile).
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (_) { d = { title: 'Aviso', body: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(d.title || 'Panel financiero', {
    body: d.body || '', icon: 'icon-192.png', badge: 'icon-192.png', data: { url: d.url || './' }, tag: 'cxp-diario'
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = new URL('./', self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => {
    for (const c of cs) { if (c.url.startsWith(url)) { try { c.postMessage({ irA: 'pagar' }); } catch (_) {} return c.focus(); } }
    return self.clients.openWindow(url + '?tab=pagar');
  }));
});
