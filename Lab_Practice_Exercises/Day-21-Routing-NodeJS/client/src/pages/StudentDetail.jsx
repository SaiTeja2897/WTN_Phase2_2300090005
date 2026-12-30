import { useNavigate, useParams } from 'react-router-dom';
import { STUDENTS_DATA } from '../data/students.js';

function StudentDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const student = STUDENTS_DATA.find((s) => s.id === id);

  if (!student) {
    return (
      <div className="panel">
        <h2>Student Not Found</h2>
        <p className="muted">No student exists with ID &ldquo;{id}&rdquo;.</p>
        <button type="button" onClick={() => navigate('/students')}>
          Back to Students
        </button>
      </div>
    );
  }

  return (
    <div className="panel">
      <span className="chip">Dynamic Route: /students/{student.id}</span>
      <h2>{student.name}</h2>
      <dl className="detail-grid">
        <div>
          <dt>Student ID</dt>
          <dd>{student.id}</dd>
        </div>
        <div>
          <dt>Department</dt>
          <dd>{student.department}</dd>
        </div>
        <div>
          <dt>Email</dt>
          <dd>{student.email}</dd>
        </div>
        <div>
          <dt>GPA</dt>
          <dd>{student.gpa}</dd>
        </div>
      </dl>

      <div className="btn-row">
        <button type="button" className="secondary" onClick={() => navigate(-1)}>
          &larr; Go Back
        </button>
        <button type="button" onClick={() => navigate('/')}>
          Home
        </button>
      </div>
    </div>
  );
}

export default StudentDetail;
