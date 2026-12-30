const COURSES = [
  { code: 'JAVA-301', title: 'Core Java & Collections', instructor: 'Dr. K. Rao', credits: 4 },
  { code: 'SPR-401', title: 'Spring Boot & REST APIs', instructor: 'Prof. M. Iyer', credits: 4 },
  { code: 'RCT-402', title: 'ReactJS & Context Architecture', instructor: 'Prof. S. Kulkarni', credits: 3 },
];

function Courses() {
  return (
    <section className="panel">
      <h2>Available Courses</h2>
      <p className="muted">Wipro TalentNext Phase 2 curriculum modules.</p>
      <div className="card-grid">
        {COURSES.map((course) => (
          <div key={course.code} className="info-card">
            <span className="chip">{course.code}</span>
            <h3>{course.title}</h3>
            <p>Instructor: {course.instructor}</p>
            <p>Credits: {course.credits}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Courses;
