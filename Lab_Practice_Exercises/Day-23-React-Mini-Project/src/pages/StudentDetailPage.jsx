import { useNavigate, useParams } from 'react-router-dom';

function StudentDetailPage({ students }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const student = students.find((s) => String(s.id) === String(id));

  if (!student) {
    return (
      <section className="panel">
        <h2>Student Not Found</h2>
        <p className="muted">No student record found for ID {id}.</p>
        <button type="button" onClick={() => navigate('/students')}>
          Back to Students
        </button>
      </section>
    );
  }

  const passed = Number(student.marks) >= 40;

  return (
    <section className="panel">
      <span className="chip">{student.rollNumber || `ID-${student.id}`}</span>
      <h2>{student.name}</h2>
      <p className="muted">{student.email}</p>

      <dl className="detail-grid">
        <div>
          <dt>Department</dt>
          <dd>{student.department}</dd>
        </div>
        <div>
          <dt>Marks</dt>
          <dd>{student.marks}%</dd>
        </div>
        <div>
          <dt>Result Status</dt>
          <dd className={passed ? 'pass-text' : 'fail-text'}>
            {passed ? 'PASS' : 'FAIL'}
          </dd>
        </div>
      </dl>

      <button type="button" className="secondary" onClick={() => navigate('/students')}>
        &larr; Back to Directory
      </button>
    </section>
  );
}

export default StudentDetailPage;
