// Service worker pembunuh. Versi lama aplikasi (Vite PWA) mendaftarkan /sw.js dan menyimpan
// halaman lama di cache. Browser pengguna memeriksa /sw.js berkala: berkas ini mengganti
// worker lama, menghapus semua cache, lalu mendaftar-batal dirinya sendiri.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.map((k) => caches.delete(k)));
      await self.registration.unregister();
      const clients = await self.clients.matchAll({ type: 'window' });
      clients.forEach((c) => c.navigate(c.url).catch(() => undefined));
    })(),
  );
});
