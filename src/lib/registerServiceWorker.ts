/**
 * PWA offline dimatikan saat pindah ke Astro + Cloudflare Pages (21 Des 2026).
 *
 * Versi lama mendaftarkan /sw.js (Vite PWA) yang menyimpan halaman lama di cache.
 * Agar tidak ada pengguna yang tersaji versi lama: (1) /sw.js di public/ kini
 * service worker pembunuh yang menghapus cache dan membatalkan dirinya sendiri;
 * (2) fungsi ini membatalkan registrasi lama dan menghapus cache saat aplikasi dibuka.
 * Tidak ada service worker baru yang didaftarkan. Manifest tetap ada (bisa dipasang).
 */
export const registerAppServiceWorker = async (
  _callbacks: { onNeedRefresh?: () => void; onOfflineReady?: () => void } = {},
): Promise<(() => Promise<void>) | null> => {
  if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) return null;
  try {
    const registrations = await navigator.serviceWorker.getRegistrations();
    await Promise.allSettled(registrations.map((r) => r.unregister()));
    if (registrations.length > 0 && 'caches' in window) {
      const keys = await window.caches.keys();
      await Promise.allSettled(keys.map((k) => window.caches.delete(k)));
    }
  } catch {
    /* noop */
  }
  return null;
};
