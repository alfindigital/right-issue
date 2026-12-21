import { useState, useEffect } from 'react';

export const useOnlineStatus = () => {
  // Selalu mulai true: HTML server (Node) tidak punya navigator.onLine, dan nilai awal
  // klien harus sama saat hidrasi. Status sebenarnya dibaca di effect.
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    setIsOnline(navigator.onLine);
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return isOnline;
};
