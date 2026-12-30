import { useState } from 'react';

const INITIAL = { java: '', spring: '', react: '', sql: '' };

function MarksCalculatorPage() {
  const [scores, setScores] = useState(INITIAL);

  const handleChange = (key, value) => {
    if (value === '') {
      setScores((prev) => ({ ...prev, [key]: '' }));
      return;
    }
    const clamped = Math.max(0, Math.min(100, Number(value)));
    setScores((prev) => ({ ...prev, [key]: clamped }));
  };

  const vals = Object.values(scores);
  const allFilled = vals.every((v) => v !== '');
  const nums = vals.map((v) => (v === '' ? 0 : Number(v)));
  const total = nums.reduce((a, b) => a + b, 0);
  const avg = (total / 4).toFixed(2);
  const passed = allFilled && nums.every((n) => n >= 40) && Number(avg) >= 40;

  let grade = '-';
  if (allFilled) {
    const a = Number(avg);
    if (!passed) grade = 'F';
    else if (a >= 90) grade = 'A+';
    else if (a >= 80) grade = 'A';
    else if (a >= 70) grade = 'B';
    else grade = 'C';
  }

  return (
    <section className="panel narrow">
      <h2>Marks &amp; Grade Calculator</h2>
      <p className="muted">Enter subject marks (0–100) to compute total, average, grade, and Pass/Fail.</p>

      <div className="calc-inputs">
        <label>
          Java Programming
          <input type="number" min="0" max="100" value={scores.java} onChange={(e) => handleChange('java', e.target.value)} />
        </label>
        <label>
          Spring Boot
          <input type="number" min="0" max="100" value={scores.spring} onChange={(e) => handleChange('spring', e.target.value)} />
        </label>
        <label>
          ReactJS
          <input type="number" min="0" max="100" value={scores.react} onChange={(e) => handleChange('react', e.target.value)} />
        </label>
        <label>
          SQL &amp; JPA
          <input type="number" min="0" max="100" value={scores.sql} onChange={(e) => handleChange('sql', e.target.value)} />
        </label>
      </div>

      <div className="kpi-grid">
        <div className="kpi-card">
          <span>Total</span>
          <strong>{total} / 400</strong>
        </div>
        <div className="kpi-card">
          <span>Average</span>
          <strong>{avg}%</strong>
        </div>
        <div className="kpi-card">
          <span>Grade</span>
          <strong>{grade}</strong>
        </div>
        <div className="kpi-card">
          <span>Status</span>
          <strong className={allFilled ? (passed ? 'pass-text' : 'fail-text') : ''}>
            {allFilled ? (passed ? 'PASS' : 'FAIL') : 'Pending'}
          </strong>
        </div>
      </div>

      <button type="button" className="secondary" style={{ marginTop: '1rem' }} onClick={() => setScores(INITIAL)}>
        Reset Calculator
      </button>
    </section>
  );
}

export default MarksCalculatorPage;
