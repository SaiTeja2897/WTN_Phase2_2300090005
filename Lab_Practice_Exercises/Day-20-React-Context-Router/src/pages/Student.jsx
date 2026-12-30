const STUDENTS = [
  { id: 'WTN-101', name: 'Aarav Sharma', department: 'CSE', semester: 'VIII' },
  { id: 'WTN-102', name: 'Priya Nair', department: 'IT', semester: 'VIII' },
  { id: 'WTN-103', name: 'Rohan Verma', department: 'ECE', semester: 'VI' },
  { id: 'WTN-104', name: 'Sneha Reddy', department: 'CSE', semester: 'VIII' },
];

function Student() {
  return (
    <section className="panel">
      <h2>Enrolled Students</h2>
      <p className="muted">Directory of active students in the current semester.</p>
      <table className="data-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Department</th>
            <th>Semester</th>
          </tr>
        </thead>
        <tbody>
          {STUDENTS.map((s) => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{s.department}</td>
              <td>{s.semester}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export default Student;
