function StudentCard({ studentId, studentName, department, marks }) {
  const status = marks >= 40 ? 'Pass' : 'Fail';

  return (
    <div className="student-card">
      <div className="card-header">
        <span className="id-badge">{studentId}</span>
        <span className={`status-pill ${status.toLowerCase()}`}>{status}</span>
      </div>
      <h3>{studentName}</h3>
      <p className="dept-text">Department: {department}</p>
      <p className="marks-text">
        Marks: <strong>{marks} / 100</strong>
      </p>
    </div>
  );
}

export default StudentCard;
