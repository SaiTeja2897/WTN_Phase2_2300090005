function StudentDetails({ student }) {
  if (!student) {
    return (
      <aside className="student-details empty">
        <p>Select a student from the roster to inspect their profile.</p>
      </aside>
    );
  }

  return (
    <aside className="student-details">
      <div className="details-header">
        <span className="roll-chip">{student.rollNo}</span>
        <h2>{student.name}</h2>
        <p>{student.department}</p>
      </div>

      <dl className="details-list">
        <div>
          <dt>Email</dt>
          <dd>{student.email}</dd>
        </div>
        <div>
          <dt>Semester</dt>
          <dd>{student.semester}</dd>
        </div>
        <div>
          <dt>GPA</dt>
          <dd>{student.gpa} / 10.0</dd>
        </div>
        <div>
          <dt>City</dt>
          <dd>{student.city}</dd>
        </div>
        <div>
          <dt>Core Skills</dt>
          <dd>{student.skills.join(', ')}</dd>
        </div>
      </dl>
    </aside>
  );
}

export default StudentDetails;
