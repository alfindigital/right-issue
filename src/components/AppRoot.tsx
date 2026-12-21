import { useEffect, useState } from 'react';
import { BrowserRouter, StaticRouter } from 'react-router-dom';
import App from '@/App';
import { LanguageProvider } from '@/contexts/LanguageContext';
import { hydration } from '@/lib/hydration';
import { watchThemeColor } from '@/lib/themeColor';

// Dipakai sebagai island Astro. Di server: StaticRouter pada path halaman sehingga HTML
// berisi konten sebenarnya. Di klien: BrowserRouter seperti sebelumnya.
export default function AppRoot({ path }: { path: string }) {
  const [version, setVersion] = useState(0);

  useEffect(() => {
    document.documentElement.classList.add('hydrated');
    // Hidrasi selesai: buka pembacaan localStorage lalu buat ulang beranda agar
    // draf kalkulator yang tersimpan terbaca (state awalnya membaca localStorage saat mount).
    if (hydration.pending) {
      hydration.pending = false;
      if (path === '/') setVersion(1);
    }
  }, [path]);

  useEffect(() => watchThemeColor(), []);

  const app = <App key={version} />;
  return (
    <LanguageProvider>
      {typeof window === 'undefined' ? (
        <StaticRouter location={path}>{app}</StaticRouter>
      ) : (
        <BrowserRouter>{app}</BrowserRouter>
      )}
    </LanguageProvider>
  );
}
