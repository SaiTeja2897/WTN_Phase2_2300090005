function Welcome() {
  const student = {
    id: 'WTN-2026-101',
    name: 'Basava Sai Teja',
    department: 'Computer Science & Engineering',
    semester: 'VIII',
    program: 'Wipro TalentNext Phase 2 — Full Stack Java & React',
    email: 'saiteja.basava@example.com',
  };

  return (
    <section className="welcome-card">
      <div className="welcome-header">
        <img
          src="/student-badge.svg"
          alt="Student Portal Badge"
          className="badge-icon"
        />
        <div>
          <span className="tag">React + Vite Setup</span>
          <h2>Welcome, {student.name}!</h2>
        </div>
      </div>

      <p className="intro-text">
        Your React development environment is configured and running with Vite.
        Below are your registered student details:
      </p>

      <dl className="student-info-grid">
        <div>
          <dt>Student ID</dt>
          <dd>{student.id}</dd>
        </div>
        <div>
          <dt>Department</dt>
          <dd>{student.department}</dd>
        </div>
        <div>
          <dt>Semester</dt>
          <dd>{student.semester}</dd>
        </div>
        <div>
          <dt>Email</dt>
          <dd>{student.email}</dd>
        </div>
        <div className="full-width">
          <dt>Training Program</dt>
          <dd>{student.program}</dd>
        </div>
      </dl>
    </section>
  );
}

export default Welcome;
