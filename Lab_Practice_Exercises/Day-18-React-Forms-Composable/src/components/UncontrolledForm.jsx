import { useRef, useState } from 'react';

function UncontrolledForm() {
  const nameRef = useRef(null);
  const rollRef = useRef(null);
  const deptRef = useRef(null);
  const [submitted, setSubmitted] = useState(null);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const studentName = nameRef.current.value.trim();
    const rollNumber = rollRef.current.value.trim();
    const department = deptRef.current.value;

    if (!studentName || !rollNumber) {
      setError('Both Name and Roll Number are required.');
      return;
    }

    setError('');
    setSubmitted({
      studentName,
      rollNumber: rollNumber.toUpperCase(),
      department,
    });
    e.target.reset();
  };

  return (
    <section className="panel">
      <h2>Uncontrolled Form (useRef)</h2>
      <p className="muted">
        Reads DOM input values directly on submit using <code>useRef</code> instead of component state.
      </p>

      <form onSubmit={handleSubmit} className="uncontrolled-stack">
        <div className="form-field">
          <label className="field-label">Student Name</label>
          <input ref={nameRef} type="text" placeholder="Enter name" />
        </div>

        <div className="form-field">
          <label className="field-label">Roll Number</label>
          <input ref={rollRef} type="text" placeholder="e.g., IT2026-09" />
        </div>

        <div className="form-field">
          <label className="field-label">Department</label>
          <select ref={deptRef} defaultValue="CSE">
            <option value="CSE">CSE</option>
            <option value="IT">IT</option>
            <option value="ECE">ECE</option>
          </select>
        </div>

        {error && <p className="error-text">{error}</p>}
        <button type="submit">Submit via Ref</button>
      </form>

      {submitted && (
        <div className="submitted-card">
          <h4>Uncontrolled Submission</h4>
          <p><strong>Name:</strong> {submitted.studentName}</p>
          <p><strong>Roll No:</strong> {submitted.rollNumber}</p>
          <p><strong>Department:</strong> {submitted.department}</p>
        </div>
      )}
    </section>
  );
}

export default UncontrolledForm;
