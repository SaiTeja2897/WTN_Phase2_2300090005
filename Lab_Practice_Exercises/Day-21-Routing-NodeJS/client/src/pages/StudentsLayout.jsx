import { Link, Outlet } from 'react-router-dom';
import { STUDENTS_DATA } from '../data/students.js';

function StudentsLayout() {
  return (
    <div className="split-layout">
      <aside className="sidebar">
        <h3>Students</h3>
        <p className="muted">Select a student (Nested + Dynamic Route)</p>
        <ul className="student-nav">
          {STUDENTS_DATA.map((s) => (
            <li key={s.id}>
              <Link to={`/students/${s.id}`}>
                <strong>{s.name}</strong>
                <span>{s.department}</span>
              </Link>
            </li>
          ))}
        </ul>
      </aside>

      <section className="detail-pane">
        <Outlet />
      </section>
    </div>
  );
}

export default StudentsLayout;
