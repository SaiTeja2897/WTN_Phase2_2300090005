import { useAuth } from '../context/AuthContext.jsx';

function Dashboard() {
  const { user, logout } = useAuth();

  return (
    <section className="panel">
      <div className="dash-header">
        <div>
          <span className="chip success">Authenticated Route</span>
          <h2>Student Dashboard</h2>
        </div>
        <button type="button" className="secondary" onClick={logout}>
          Logout
        </button>
      </div>

      <p className="muted">
        Welcome back, <strong>{user?.username}</strong> ({user?.role}). Signed in at {user?.loggedInAt}.
      </p>

      <div className="card-grid">
        <div className="info-card">
          <h3>Enrolled Courses</h3>
          <p>3 Active Modules</p>
        </div>
        <div className="info-card">
          <h3>Attendance</h3>
          <p>94% Overall</p>
        </div>
        <div className="info-card">
          <h3>Upcoming Assessment</h3>
          <p>ReactJS &amp; Spring Boot</p>
        </div>
      </div>
    </section>
  );
}

export default Dashboard;
