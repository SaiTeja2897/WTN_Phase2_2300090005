import { useEffect, useState } from 'react';
import { Link, NavLink, Route, Routes } from 'react-router-dom';
import { useAuth } from './context/AuthContext.jsx';
import {
  createStudentApi,
  deleteStudentApi,
  fetchStudentsWithFallback,
  updateStudentApi,
} from './services/studentApi.js';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import StudentsPage from './pages/StudentsPage.jsx';
import StudentDetailPage from './pages/StudentDetailPage.jsx';
import MarksCalculatorPage from './pages/MarksCalculatorPage.jsx';
import LoginPage from './pages/LoginPage.jsx';

function HomePage({ isOffline }) {
  return (
    <section className="panel">
      <span className={`mode-badge ${isOffline ? 'offline' : 'online'}`}>
        {isOffline ? 'Offline Mock Mode (Spring Boot Offline)' : 'Live Spring Boot API'}
      </span>
      <h2 style={{ marginTop: '0.6rem' }}>Student Management Mini-Project</h2>
      <p className="muted">
        Complete React 18 application combining React Router, Context API Authentication, Protected Dashboard, Student CRUD, Search/Filter, Marks Calculator, and Spring Boot REST integration with automatic offline fallback.
      </p>
      <div className="btn-row">
        <Link className="btn-link" to="/students">Open Student CRUD</Link>
        <Link className="btn-link secondary" to="/calculator">Marks Calculator</Link>
        <Link className="btn-link" to="/dashboard">Protected Dashboard</Link>
      </div>
    </section>
  );
}

function App() {
  const { isAuthenticated, user, logout } = useAuth();
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isOffline, setIsOffline] = useState(false);

  useEffect(() => {
    let active = true;
    (async () => {
      setLoading(true);
      const result = await fetchStudentsWithFallback();
      if (active) {
        setStudents(result.data);
        setIsOffline(result.isOffline);
        setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const handleCreate = async (payload) => {
    const created = await createStudentApi(payload, isOffline);
    setStudents((prev) => [...prev, created]);
  };

  const handleUpdate = async (id, payload) => {
    const updated = await updateStudentApi(id, payload, isOffline);
    setStudents((prev) => prev.map((s) => (s.id === id ? updated : s)));
  };

  const handleDelete = async (id) => {
    await deleteStudentApi(id, isOffline);
    setStudents((prev) => prev.filter((s) => s.id !== id));
  };

  return (
    <div className="app-shell">
      <nav className="navbar">
        <span className="brand">WTN Student Portal</span>
        <div className="nav-links">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/students">Students</NavLink>
          <NavLink to="/calculator">Marks Calculator</NavLink>
          <NavLink to="/dashboard">Dashboard</NavLink>
          {isAuthenticated ? (
            <button type="button" className="nav-btn" onClick={logout}>
              Logout ({user.username})
            </button>
          ) : (
            <NavLink to="/login">Login</NavLink>
          )}
        </div>
      </nav>

      <main className="main-content">
        <Routes>
          <Route path="/" element={<HomePage isOffline={isOffline} />} />
          <Route
            path="/students"
            element={
              <StudentsPage
                students={students}
                loading={loading}
                onCreate={handleCreate}
                onUpdate={handleUpdate}
                onDelete={handleDelete}
              />
            }
          />
          <Route path="/students/:id" element={<StudentDetailPage students={students} />} />
          <Route path="/calculator" element={<MarksCalculatorPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardPage students={students} isOffline={isOffline} />
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>
    </div>
  );
}

export default App;
