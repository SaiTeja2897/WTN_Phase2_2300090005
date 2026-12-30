import { NavLink, Route, Routes, useNavigate } from 'react-router-dom';
import StudentsLayout from './pages/StudentsLayout.jsx';
import StudentDetail from './pages/StudentDetail.jsx';

function HomePage() {
  const navigate = useNavigate();
  return (
    <section className="panel">
      <h2>Day 21 — Routing Transitions &amp; Node.js</h2>
      <p className="muted">
        Demonstrates nested routes with <code>&lt;Outlet /&gt;</code>, dynamic URL parameters (<code>/students/:id</code>), and programmatic navigation via <code>useNavigate()</code>.
      </p>
      <button type="button" onClick={() => navigate('/students/1')}>
        Open Student #1 Profile
      </button>
    </section>
  );
}

function StudentsIndex() {
  return (
    <div className="panel">
      <h2>Select a Student</h2>
      <p className="muted">
        Choose a student from the left sidebar to render the nested <code>/students/:id</code> view inside <code>&lt;Outlet /&gt;</code>.
      </p>
    </div>
  );
}

function App() {
  return (
    <div className="app-shell">
      <nav className="navbar">
        <span className="brand">Routing &amp; NodeJS Lab</span>
        <div className="nav-links">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/students">Students</NavLink>
        </div>
      </nav>

      <main className="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/students" element={<StudentsLayout />}>
            <Route index element={<StudentsIndex />} />
            <Route path=":id" element={<StudentDetail />} />
          </Route>
        </Routes>
      </main>
    </div>
  );
}

export default App;
