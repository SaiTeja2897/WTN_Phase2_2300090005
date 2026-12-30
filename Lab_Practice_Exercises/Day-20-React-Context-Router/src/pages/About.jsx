function About() {
  return (
    <section className="panel">
      <h2>About This Application</h2>
      <p className="muted">
        Built for Day 20 of Wipro TalentNext Phase 2 by Basava Sai Teja.
      </p>
      <ul className="feature-list">
        <li><strong>React Router DOM:</strong> Uses <code>BrowserRouter</code>, <code>Routes</code>, <code>Route</code>, and <code>NavLink</code>.</li>
        <li><strong>Context API:</strong> Uses <code>createContext</code> and <code>useContext</code> in <code>AuthContext.jsx</code>.</li>
        <li><strong>Protected Routes:</strong> <code>ProtectedRoute.jsx</code> redirects unauthenticated users to <code>/login</code>.</li>
      </ul>
    </section>
  );
}

export default About;
