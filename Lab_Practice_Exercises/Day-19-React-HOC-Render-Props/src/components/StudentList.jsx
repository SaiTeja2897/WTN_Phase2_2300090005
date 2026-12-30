import withLogger from '../hoc/withLogger.jsx';

function StudentList({ students, departmentFilter }) {
  const visibleStudents =
    departmentFilter === 'ALL'
      ? students
      : students.filter((s) => s.department === departmentFilter);

  return (
    <div className="list-box">
      <h3>Students ({visibleStudents.length})</h3>
      <ul>
        {visibleStudents.map((s) => (
          <li key={s.id}>
            <strong>{s.name}</strong> &middot; {s.department} ({s.marks}%)
          </li>
        ))}
      </ul>
    </div>
  );
}

export default withLogger(StudentList, 'StudentList');
