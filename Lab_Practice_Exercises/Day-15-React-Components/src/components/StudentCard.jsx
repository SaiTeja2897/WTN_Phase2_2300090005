function StudentCard({ student, isSelected, onSelect }) {
  return (
    <article
      className={`student-card ${isSelected ? 'selected' : ''}`}
      onClick={() => onSelect(student)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(student);
        }
      }}
    >
      <div className="card-top">
        <span className="roll-chip">{student.rollNo}</span>
        <span className="dept-chip">{student.department}</span>
      </div>
      <h3>{student.name}</h3>
      <p className="card-email">{student.email}</p>
      <div className="card-footer">
        <span>Semester {student.semester}</span>
        <strong>GPA: {student.gpa}</strong>
      </div>
    </article>
  );
}

export default StudentCard;
