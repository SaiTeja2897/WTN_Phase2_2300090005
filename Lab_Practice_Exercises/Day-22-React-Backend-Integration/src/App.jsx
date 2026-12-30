import { useEffect, useState } from 'react';
import {
  createStudent,
  deleteStudent,
  getAllStudents,
  updateStudent,
} from './services/studentApi.js';
import StudentForm from './components/StudentForm.jsx';
import LoadingSpinner from './components/LoadingSpinner.jsx';

function App() {
  const [students, setStudents] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [editingStudent, setEditingStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const fetchStudents = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getAllStudents();
      setStudents(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Unable to connect to Spring Boot API at http://localhost:8080/students. Ensure the backend is running with CORS enabled.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleSave = async (payload) => {
    setSubmitting(true);
    setError('');
    try {
      if (editingStudent) {
        const updated = await updateStudent(editingStudent.id, payload);
        setStudents((prev) =>
          prev.map((s) => (s.id === editingStudent.id ? updated : s))
        );
        setEditingStudent(null);
      } else {
        const created = await createStudent(payload);
        setStudents((prev) => [...prev, created]);
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Failed to save student record. Check backend connection.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    setError('');
    try {
      await deleteStudent(id);
      setStudents((prev) => prev.filter((s) => s.id !== id));
      if (editingStudent?.id === id) {
        setEditingStudent(null);
      }
    } catch (err) {
      setError(
        err.response?.data?.message || 'Failed to delete student record.'
      );
    }
  };

  const filteredStudents = students.filter((s) => {
    const q = searchQuery.toLowerCase();
    return (
      (s.name || '').toLowerCase().includes(q) ||
      (s.department || '').toLowerCase().includes(q) ||
      (s.email || '').toLowerCase().includes(q)
    );
  });

  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>Day 22 — React &amp; Spring Boot REST Integration</h1>
        <p>Connected to <code>http://localhost:8080/students</code> via Axios</p>
      </header>

      {error && (
        <div className="error-banner" role="alert">
          <span>{error}</span>
          <button type="button" className="secondary" onClick={fetchStudents}>
            Retry
          </button>
        </div>
      )}

      <main className="layout-grid">
        <StudentForm
          editingStudent={editingStudent}
          onSubmit={handleSave}
          onCancel={() => setEditingStudent(null)}
          submitting={submitting}
        />

        <section className="panel">
          <div className="list-toolbar">
            <h2>Student List ({filteredStudents.length})</h2>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, email, or dept..."
            />
          </div>

          {loading ? (
            <LoadingSpinner />
          ) : filteredStudents.length === 0 ? (
            <p className="muted">No student records found.</p>
          ) : (
            <table className="data-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Department</th>
                  <th>Marks</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.map((student) => (
                  <tr key={student.id}>
                    <td>{student.id}</td>
                    <td>
                      <strong>{student.name}</strong>
                      <div className="sub-text">{student.email}</div>
                    </td>
                    <td>{student.department}</td>
                    <td>{student.marks ?? '-'}</td>
                    <td>
                      <div className="action-btns">
                        <button
                          type="button"
                          className="secondary small"
                          onClick={() => setEditingStudent(student)}
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          className="danger small"
                          onClick={() => handleDelete(student.id)}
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
      </main>
    </div>
  );
}

export default App;
