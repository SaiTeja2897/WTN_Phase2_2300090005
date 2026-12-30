import { useState } from 'react';
import StudentList from './components/StudentList.jsx';
import CourseList from './components/CourseList.jsx';
import DataProvider from './components/DataProvider.jsx';

const STUDENTS = [
  { id: 1, name: 'Aarav Sharma', department: 'CSE', marks: 89 },
  { id: 2, name: 'Priya Nair', department: 'IT', marks: 94 },
  { id: 3, name: 'Rohan Verma', department: 'ECE', marks: 82 },
  { id: 4, name: 'Sneha Reddy', department: 'CSE', marks: 91 },
];

const COURSES = [
  { code: 'CS401', title: 'Spring Boot Microservices', department: 'CSE', credits: 4 },
  { code: 'IT402', title: 'Modern React & TypeScript', department: 'IT', credits: 4 },
  { code: 'EC305', title: 'Embedded Systems', department: 'ECE', credits: 3 },
];

function App() {
  const [departmentFilter, setDepartmentFilter] = useState('ALL');

  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>Day 19 — Higher Order Components &amp; Render Props</h1>
        <p>
          Open Browser DevTools Console to see <code>withLogger</code> mount and prop update logs.
        </p>
      </header>

      <section className="panel">
        <div className="filter-bar">
          <h2>1. Higher Order Component (withLogger)</h2>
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

        <div className="two-col">
          <StudentList students={STUDENTS} departmentFilter={departmentFilter} />
          <CourseList courses={COURSES} departmentFilter={departmentFilter} />
        </div>
      </section>

      <section className="panel">
        <h2>2. Render Props Pattern (DataProvider)</h2>
        <p className="muted">
          <code>DataProvider</code> manages loading/data state and delegates rendering via a <code>render</code> prop function.
        </p>

        <DataProvider
          render={({ data, loading, reload }) => (
            <div>
              <button type="button" onClick={reload} disabled={loading}>
                {loading ? 'Loading...' : 'Reload Data'}
              </button>
              {!loading && (
                <div className="pill-grid">
                  {data.map((student) => (
                    <div key={student.id} className="mini-card">
                      <strong>{student.name}</strong>
                      <span>{student.department} &middot; {student.marks}%</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        />
      </section>
    </div>
  );
}

export default App;
