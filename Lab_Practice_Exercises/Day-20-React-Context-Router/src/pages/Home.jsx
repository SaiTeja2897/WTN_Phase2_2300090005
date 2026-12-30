import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

function Home() {
  const { isAuthenticated, user } = useAuth();

  return (
    <section className="panel">
      <h2>Welcome to the Student Portal</h2>
      <p className="muted">
        Day 20 demonstrates client-side routing with React Router v6 and global authentication state using React Context API.
      </p>
      <div className="cta-row">
        <Link className="btn-link" to="/students">View Students</Link>
        <Link className="btn-link secondary" to="/courses">Browse Courses</Link>
        <Link className="btn-link" to="/dashboard">
          {isAuthenticated ? `Go to Dashboard (${user.username})` : 'Student Dashboard (Protected)'}
        </Link>
      </div>
    </section>
  );
}

export default Home;
