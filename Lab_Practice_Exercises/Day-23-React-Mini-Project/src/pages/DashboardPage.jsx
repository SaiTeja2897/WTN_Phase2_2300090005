import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

function DashboardPage({ students, isOffline }) {
  const { user } = useAuth();

  const total = students.length;
  const avgMarks = total
    ? (students.reduce((sum, s) => sum + Number(s.marks || 0), 0) / total).toFixed(1)
    : '0.0';
  const passedCount = students.filter((s) => Number(s.marks || 0) >= 40).length;
  const passRate = total ? Math.round((passedCount / total) * 100) : 0;

  const deptCounts = students.reduce((acc, s) => {
    acc[s.department] = (acc[s.department] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="stack">
      <section className="panel">
        <div className="dash-top">
          <div>
            <h2>Student Management Dashboard</h2>
            <p className="muted">
              Signed in as <strong>{user?.username}</strong> ({user?.role}) since {user?.loginTime}
            </p>
          </div>
          <span className={`mode-badge ${isOffline ? 'offline' : 'online'}`}>
            {isOffline ? 'Offline Mock Mode' : 'Spring Boot API Connected'}
          </span>
        </div>

        <div className="kpi-grid">
          <div className="kpi-card">
            <span>Total Students</span>
            <strong>{total}</strong>
          </div>
          <div className="kpi-card">
            <span>Average Marks</span>
            <strong>{avgMarks}%</strong>
          </div>
          <div className="kpi-card">
            <span>Pass Rate</span>
            <strong>{passRate}%</strong>
          </div>
          <div className="kpi-card">
            <span>Departments</span>
            <strong>{Object.keys(deptCounts).length}</strong>
          </div>
        </div>
      </section>

      <section className="panel">
        <h3>Department Breakdown</h3>
        <div className="dept-pills">
          {Object.entries(deptCounts).map(([dept, count]) => (
            <div key={dept} className="dept-pill">
              <span>{dept}</span>
              <strong>{count} students</strong>
            </div>
          ))}
        </div>
        <div className="btn-row" style={{ marginTop: '1rem' }}>
          <Link className="btn-link" to="/students">Manage Students</Link>
          <Link className="btn-link secondary" to="/calculator">Open Marks Calculator</Link>
        </div>
      </section>
    </div>
  );
}

export default DashboardPage;
