const SESSION = ['currentUser', 'adminLoggedIn'];
const synced = {};
let queue = Promise.resolve();
let alertShown = false;

export async function loadData() {
  const res = await fetch('/api/data');
  if (!res.ok) throw new Error(res.status);
  const rows = await res.json();
  if (!Object.keys(rows).length) return null; // empty database: sample data is seeded
  const data = {};
  for (const [name, json] of Object.entries(rows)) {
    try {
      data[name] = JSON.parse(json);
      synced[name] = json;
    } catch {
      console.warn(`Skipping invalid JSON stored under key "${name}"`);
    }
  }
  return Object.keys(data).length ? data : null;
}

// Sends only the sections that changed, so user and admin pages do not overwrite each other's sections.
export function saveData(state) {
  localStorage.setItem('busgo_session', JSON.stringify(Object.fromEntries(SESSION.map(k => [k, state[k]]))));
  for (const [name, value] of Object.entries(state)) {
    const json = JSON.stringify(value);
    if (SESSION.includes(name) || json === undefined || synced[name] === json) continue;
    synced[name] = json;
    queue = queue.then(async () => {
      const res = await fetch('/api/data/' + encodeURIComponent(name), {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: json
      });
      if (!res.ok) throw new Error(res.status);
      alertShown = false;
    }).catch(() => {
      delete synced[name];
      if (!alertShown) {
        alertShown = true;
        alert('Could not save to the database. Check that the backend is running on port 8085, then try again.');
      }
    });
  }
}
