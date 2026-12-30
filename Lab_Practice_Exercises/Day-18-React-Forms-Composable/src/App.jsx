import { useState } from 'react';
import StudentRegistrationForm from './components/StudentRegistrationForm.jsx';
import UncontrolledForm from './components/UncontrolledForm.jsx';

function App() {
  const [submittedStudent, setSubmittedStudent] = useState(null);

  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>Day 18 — Composable Components &amp; Form Handling</h1>
        <p>Controlled Registration Form with Validation vs. Uncontrolled useRef Form</p>
      </header>

      <main className="two-col">
        <div>
          <StudentRegistrationForm onRegister={setSubmittedStudent} />

          {submittedStudent && (
            <section className="submitted-card highlight">
              <span className="success-tag">Registration Confirmed</span>
              <h3>{submittedStudent.studentName}</h3>
              <dl className="summary-grid">
                <div>
                  <dt>Roll Number</dt>
                  <dd>{submittedStudent.rollNumber}</dd>
                </div>
                <div>
                  <dt>Email</dt>
                  <dd>{submittedStudent.email}</dd>
                </div>
                <div>
                  <dt>Department</dt>
                  <dd>{submittedStudent.department}</dd>
                </div>
                <div>
                  <dt>Gender</dt>
                  <dd>{submittedStudent.gender}</dd>
                </div>
              </dl>
            </section>
          )}
        </div>

        <UncontrolledForm />
      </main>
    </div>
  );
}

export default App;
