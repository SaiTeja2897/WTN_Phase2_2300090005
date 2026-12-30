import { useEffect, useRef, useState } from 'react';

function LifecycleHooksDemo() {
  const [count, setCount] = useState(0);
  const [logs, setLogs] = useState([]);
  const isFirstRender = useRef(true);

  const appendLog = (message) => {
    const time = new Date().toLocaleTimeString();
    setLogs((prev) => [...prev.slice(-5), `[${time}] ${message}`]);
  };

  // Equivalent to componentDidMount + componentWillUnmount
  useEffect(() => {
    appendLog('useEffect([]) — component mounted');
    return () => {
      console.log('[LifecycleHooksDemo] cleanup — component unmounted');
    };
  }, []);

  // Equivalent to componentDidUpdate for `count`
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    appendLog(`useEffect([count]) — count updated to ${count}`);
  }, [count]);

  return (
    <div className="lifecycle-card">
      <h3>Functional Component (useEffect)</h3>
      <p className="muted">Count: <strong>{count}</strong></p>
      <button type="button" onClick={() => setCount((c) => c + 1)}>
        Increment Count
      </button>
      <ul className="log-list">
        {logs.map((log, i) => (
          <li key={i}>{log}</li>
        ))}
      </ul>
    </div>
  );
}

export default LifecycleHooksDemo;
