import withLogger from '../hoc/withLogger.jsx';

function CourseList({ courses, departmentFilter }) {
  const visibleCourses =
    departmentFilter === 'ALL'
      ? courses
      : courses.filter((c) => c.department === departmentFilter);

  return (
    <div className="list-box">
      <h3>Courses ({visibleCourses.length})</h3>
      <ul>
        {visibleCourses.map((c) => (
          <li key={c.code}>
            <strong>{c.code}</strong> — {c.title} ({c.credits} Credits)
          </li>
        ))}
      </ul>
    </div>
  );
}

export default withLogger(CourseList, 'CourseList');
