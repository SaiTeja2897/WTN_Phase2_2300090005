import Counter from './components/Counter.jsx';
import MarksCalculator from './components/MarksCalculator.jsx';
import StudentSearch from './components/StudentSearch.jsx';

function App() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>Day 16 — React Props &amp; State</h1>
        <p>Props passing, useState Counter, Marks Calculator, and Live Student Search</p>
      </header>

      <main className="content-stack">
        <div className="two-col">
          <Counter />
          <MarksCalculator />
        </div>
        <StudentSearch />
      </main>
    </div>
  );
}

export default App;
