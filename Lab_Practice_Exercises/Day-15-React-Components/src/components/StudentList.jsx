import StudentCard from './StudentCard.jsx';

function StudentList({ students, selectedId, onSelectStudent }) {
  return (
    <section className="student-list-section">
      <h2>Student Roster</h2>
      <p className="section-subtitle">
        Select any student card to view full academic details.
      </p>
      <div className="student-grid">
        {students.map((student) => (
          <StudentCard
            key={student.id}
            student={student}
            isSelected={student.id === selectedId}
            onSelect={onSelectStudent}
          />
        ))}
      </div>
    </section>
  );
}

export default StudentList;
