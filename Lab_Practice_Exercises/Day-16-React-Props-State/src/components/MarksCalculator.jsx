import { useState } from 'react';

const INITIAL_MARKS = {
  java: '',
  springBoot: '',
  react: '',
  sql: '',
};

function MarksCalculator() {
  const [marks, setMarks] = useState(INITIAL_MARKS);

  const handleChange = (subject, value) => {
    if (value === '') {
      setMarks((prev) => ({ ...prev, [subject]: '' }));
      return;
    }
    const numeric = Math.max(0, Math.min(100, Number(value)));
    setMarks((prev) => ({ ...prev, [subject]: numeric }));
  };

  const values = Object.values(marks);
  const allEntered = values.every((v) => v !== '');
  const numericValues = values.map((v) => (v === '' ? 0 : Number(v)));
  const total = numericValues.reduce((sum, val) => sum + val, 0);
  const average = (total / numericValues.length).toFixed(2);
  const passedAll =
    allEntered && numericValues.every((score) => score >= 40) && Number(average) >= 40;

  return (
    <section className="panel">
      <h2>Marks Calculator</h2>
      <p className="muted">Enter marks (0–100) for each subject to compute total, average, and result.</p>

      <div className="form-grid">
        <label>
          Java Programming
          <input
            type="number"
            min="0"
            max="100"
            value={marks.java}
            placeholder="0 - 100"
            onChange={(e) => handleChange('java', e.target.value)}
          />
        </label>
        <label>
          Spring Boot
          <input
            type="number"
            min="0"
            max="100"
            value={marks.springBoot}
            placeholder="0 - 100"
            onChange={(e) => handleChange('springBoot', e.target.value)}
          />
        </label>
        <label>
          ReactJS
          <input
            type="number"
            min="0"
            max="100"
            value={marks.react}
            placeholder="0 - 100"
            onChange={(e) => handleChange('react', e.target.value)}
          />
        </label>
        <label>
          SQL &amp; Databases
          <input
            type="number"
            min="0"
            max="100"
            value={marks.sql}
            placeholder="0 - 100"
            onChange={(e) => handleChange('sql', e.target.value)}
          />
        </label>
      </div>

      <div className="calc-summary">
        <div>
          <span>Total Marks</span>
          <strong>{total} / 400</strong>
        </div>
        <div>
          <span>Average</span>
          <strong>{average}%</strong>
        </div>
        <div>
          <span>Result</span>
          {allEntered ? (
            <strong className={passedAll ? 'pass-text' : 'fail-text'}>
              {passedAll ? 'PASS' : 'FAIL'}
            </strong>
          ) : (
            <strong className="muted">Enter all marks</strong>
          )}
        </div>
      </div>

      <button
        type="button"
        className="secondary"
        onClick={() => setMarks(INITIAL_MARKS)}
      >
        Clear Marks
      </button>
    </section>
  );
}

export default MarksCalculator;
