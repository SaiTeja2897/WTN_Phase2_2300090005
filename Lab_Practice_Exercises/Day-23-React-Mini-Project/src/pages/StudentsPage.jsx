import { useState } from 'react';
import { Link } from 'react-router-dom';
import StudentForm from '../components/StudentForm.jsx';

function StudentsPage({ students, loading, onCreate, onUpdate, onDelete }) {
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('ALL');
  const [editingStudent, setEditingStudent] = useState(null);

  const filtered = students.filter((s) => {
    const q = search.toLowerCase();
    const matchesSearch =
      (s.name || '').toLowerCase().includes(q) ||
      (s.rollNumber || '').toLowerCase().includes(q) ||
      (s.email || '').toLowerCase().includes(q);
    const matchesDept = deptFilter === 'ALL' || s.department === deptFilter;
    return matchesSearch && matchesDept;
  });

  const handleSave = async (payload) => {
    if (editingStudent) {
      await onUpdate(editingStudent.id, payload);
      setEditingStudent(null);
    } else {
      await onCreate(payload);
    }
  };

  return (
    <div className="crud-grid">
      <StudentForm
        editingStudent={editingStudent}
        onSave={handleSave}
        onCancel={() => setEditingStudent(null)}
      />

      <section className="panel">
        <div className="toolbar">
          <h3>Student Directory ({filtered.length})</h3>
          <div className="filter-controls">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, roll no, email..."
            />
            <select value={deptFilter} onChange={(e) => setDeptFilter(e.target.value)}>
              <option value="ALL">All Depts</option>
              <option value="CSE">CSE</option>
              <option value="IT">IT</option>
              <option value="ECE">ECE</option>
              <option value="EEE">EEE</option>
            </select>
          </div>
        </div>

        {loading ? (
          <p className="muted">Loading students...</p>
        ) : filtered.length === 0 ? (
          <p className="muted">No matching students found.</p>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>Roll No</th>
                <th>Name</th>
                <th>Dept</th>
                <th>Marks</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((s) => (
                <tr key={s.id}>
                  <td>{s.rollNumber || `ID-${s.id}`}</td>
                  <td>
                    <Link to={`/students/${s.id}`} className="table-link">
                      {s.name}
                    </Link>
                    <div className="sub-text">{s.email}</div>
                  </td>
                  <td>{s.department}</td>
                  <td>
                    <span className={Number(s.marks) >= 40 ? 'pass-text' : 'fail-text'}>
                      {s.marks}%
                    </span>
                  </td>
                  <td>
                    <div className="btn-row">
                      <button
                        type="button"
                        className="secondary small"
                        onClick={() => setEditingStudent(s)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="danger small"
                        onClick={() => onDelete(s.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}

export default StudentsPage;
