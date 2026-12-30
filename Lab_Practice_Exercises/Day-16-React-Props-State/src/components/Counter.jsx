import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <section className="panel">
      <h2>Attendance / Seat Counter (useState)</h2>
      <p className="muted">
        Demonstrates basic state updates with increment, decrement, and reset.
      </p>
      <div className="counter-box">
        <span className="counter-value">{count}</span>
        <div className="btn-row">
          <button type="button" onClick={() => setCount((c) => Math.max(0, c - 1))}>
            - Decrement
          </button>
          <button type="button" className="secondary" onClick={() => setCount(0)}>
            Reset
          </button>
          <button type="button" onClick={() => setCount((c) => c + 1)}>
            + Increment
          </button>
        </div>
      </div>
    </section>
  );
}

export default Counter;
