import { useState } from 'react';
import EventHandlingDemo from './components/EventHandlingDemo.jsx';
import UseRefDemo from './components/UseRefDemo.jsx';
import LifecycleClassDemo from './components/LifecycleClassDemo.jsx';
import LifecycleHooksDemo from './components/LifecycleHooksDemo.jsx';

function App() {
  const [showLifecycle, setShowLifecycle] = useState(true);

  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>Day 17 — Events, Refs &amp; Component Lifecycle</h1>
        <p>Event handlers, useRef DOM access, Class Lifecycle vs. useEffect</p>
      </header>

      <main className="stack">
        <EventHandlingDemo />
        <UseRefDemo />

        <section className="panel">
          <div className="section-header">
            <div>
              <h2>Lifecycle Comparison (Class vs. Hooks)</h2>
              <p className="muted">
                Toggle mount/unmount to observe componentWillUnmount and useEffect cleanup in the browser console.
              </p>
            </div>
            <button
              type="button"
              className="secondary"
              onClick={() => setShowLifecycle((prev) => !prev)}
            >
              {showLifecycle ? 'Unmount Demos' : 'Mount Demos'}
            </button>
          </div>

          {showLifecycle ? (
            <div className="two-col">
              <LifecycleClassDemo />
              <LifecycleHooksDemo />
            </div>
          ) : (
            <p className="info-banner">
              Lifecycle components unmounted. Check DevTools Console for cleanup logs.
            </p>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
