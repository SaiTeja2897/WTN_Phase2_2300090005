import { useState } from 'react';
import StudentCard from './StudentCard.jsx';

const STUDENTS = [
  { studentId: 'S101', studentName: 'Aarav Sharma', department: 'CSE', marks: 88 },
  { studentId: 'S102', studentName: 'Priya Nair', department: 'IT', marks: 94 },
  { studentId: 'S103', studentName: 'Rohan Verma', department: 'ECE', marks: 36 },
  { studentId: 'S104', studentName: 'Sneha Reddy', department: 'CSE', marks: 79 },
  { studentId: 'S105', studentName: 'Karthik Rao', department: 'IT', marks: 65 },
  { studentId: 'S106', studentName: 'Divya Menon', department: 'ECE', marks: 91 },
];

function StudentSearch() {
  const [query, setQuery] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('ALL');

  const filteredStudents = STUDENTS.filter((student) => {
    const matchesQuery =
      student.studentName.toLowerCase().includes(query.toLowerCase()) ||
      student.studentId.toLowerCase().includes(query.toLowerCase());
    const matchesDept =
      departmentFilter === 'ALL' || student.department === departmentFilter;
    return matchesQuery && matchesDept;
  });

  return (
    <section className="panel">
      <h2>Student Search &amp; Props Demo</h2>
      <p className="muted">
        Filter students by name, ID, or department. Each card receives data via props.
      </p>

      <div className="search-controls">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by name or student ID..."
        />
        <select
          value={departmentFilter}
          onChange={(e) => setDepartmentFilter(e.target.value)}
        >
          <option value="ALL">All Departments</option>
          <option value="CSE">CSE</option>
          <option value="IT">IT</option>
          <option value="ECE">ECE</option>
        </select>
      </div>

      {filteredStudents.length === 0 ? (
        <p className="empty-state">No students match &ldquo;{query}&rdquo;.</p>
      ) : (
        <div className="card-grid">
          {filteredStudents.map((s) => (
            <StudentCard
              key={s.studentId}
              studentId={s.studentId}
              studentName={s.studentName}
              department={s.department}
              marks={s.marks}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default StudentSearch;
