
const SESSION = ['currentUser', 'adminLoggedIn'];
const synced = {};
let queue = Promise.resolve();
let alertShown = false;

// In local dev, use Vite's /api proxy to localhost:8085 unless VITE_API_BASE_URL is explicitly set.
// In production builds, use VITE_API_BASE_URL or the deployed Spring Boot backend.
const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL ||
  (import.meta.env.DEV
    ? ''
    : 'https://main-wtn-phase2-2300090005-basavas-workspace.light-cloud.io')
).replace(/\/+$/, '');

export async function loadData() {
  const res = await fetch(`${API_BASE_URL}/api/data`);

  if (!res.ok) throw new Error(res.status);

  const rows = await res.json();

  if (!Object.keys(rows).length) return null;

  const data = {};

  for (const [name, json] of Object.entries(rows)) {
    try {
      data[name] = JSON.parse(json);
      synced[name] = json;
    } catch {
      console.warn(`Skipping invalid JSON: ${name}`);
    }
  }

  const REQUIRED = ['settings', 'users', 'buses'];
  const hasCore = REQUIRED.every(k => Object.prototype.hasOwnProperty.call(data, k));
  return hasCore ? data : null;
}

export function saveData(state) {
  localStorage.setItem(
    'busgo_session',
    JSON.stringify(
      Object.fromEntries(SESSION.map(k => [k, state[k]]))
    )
  );

  for (const [name, value] of Object.entries(state)) {
    const json = JSON.stringify(value);

    if (
      SESSION.includes(name) ||
      json === undefined ||
      synced[name] === json
    ) continue;

    synced[name] = json;

    queue = queue.then(async () => {
      const res = await fetch(
        `${API_BASE_URL}/api/data/${encodeURIComponent(name)}`,
        {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: json
        }
      );

      if (!res.ok) throw new Error(res.status);

      alertShown = false;
    }).catch(error => {
      delete synced[name];
      console.error('Database save failed:', error);

      if (!alertShown) {
        alertShown = true;
        alert('Could not save data. Please check your backend connection.');
      }
    });
  }
}
