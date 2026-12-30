import { useEffect, useState } from 'react';
import { loadData, saveData } from './api';

let started = false;

export default function App({ admin }) {
  const [error, setError] = useState('');

  useEffect(() => {
    if (started) return;
    started = true;
    const guard = () => {
      const isAdmin = location.hash.startsWith('#/admin');
      if (admin && location.hash === '#/home') { location.href = '/'; return; }
      if (admin && !isAdmin) location.hash = '#/admin';
      if (!admin && isAdmin) location.hash = '#/home';
    };
    loadData().then(data => {
      window.__DB = data;
      window.__save = saveData;
      guard();
      window.addEventListener('hashchange', guard);
      const loadScript = (src) => new Promise((res, rej) => {
        const s = document.createElement('script');
        s.src = src;
        s.onload = res;
        s.onerror = rej;
        document.body.appendChild(s);
      });
      loadScript('/apsrtc-data.js')
        .catch(() => console.warn('Could not load /apsrtc-data.js'))
        .finally(() => loadScript('/busgo.js').catch(() => setError('Failed to load BusGo application script (/busgo.js).')));
    }).catch(() => setError('Cannot reach the backend. Start Spring Boot on port 8085 and refresh.'));
    return () => window.removeEventListener('hashchange', guard);
  }, [admin]);

  return (
    <>
      {error && <p style={{ padding: 24 }}>{error}</p>}
      <div id="loadingBar" className="loading-bar" style={{ width: 0 }} />
      <div id="app" />
      <div id="modalRoot" />
      <div id="toastContainer" className="toast-container" />
    </>
  );
}
