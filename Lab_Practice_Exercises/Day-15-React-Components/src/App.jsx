import { useState } from 'react';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import StudentList from './components/StudentList.jsx';
import StudentDetails from './components/StudentDetails.jsx';

const STUDENTS = [
  {
    id: 1,
    rollNo: 'CS2026-01',
    name: 'Aarav Sharma',
    department: 'CSE',
    semester: 'VIII',
    gpa: 9.1,
    email: 'aarav.sharma@example.edu',
    city: 'Hyderabad',
    skills: ['Java', 'Spring Boot', 'React'],
  },
  {
    id: 2,
    rollNo: 'CS2026-02',
    name: 'Priya Nair',
    department: 'IT',
    semester: 'VIII',
    gpa: 9.4,
    email: 'priya.nair@example.edu',
    city: 'Bengaluru',
    skills: ['TypeScript', 'Angular', 'MySQL'],
  },
  {
    id: 3,
    rollNo: 'EC2026-03',
    name: 'Rohan Verma',
    department: 'ECE',
    semester: 'VI',
    gpa: 8.6,
    email: 'rohan.verma@example.edu',
    city: 'Pune',
    skills: ['Embedded C', 'Java', 'REST APIs'],
  },
  {
    id: 4,
    rollNo: 'CS2026-04',
    name: 'Sneha Reddy',
    department: 'CSE',
    semester: 'VIII',
    gpa: 9.3,
    email: 'sneha.reddy@example.edu',
    city: 'Chennai',
    skills: ['React', 'Node.js', 'Docker'],
  },
  {
    id: 5,
    rollNo: 'IT2026-05',
    name: 'Karthik Rao',
    department: 'IT',
    semester: 'VI',
    gpa: 8.8,
    email: 'karthik.rao@example.edu',
    city: 'Visakhapatnam',
    skills: ['Spring Data JPA', 'PostgreSQL', 'Vite'],
  },
];

function App() {
  const [selectedStudent, setSelectedStudent] = useState(STUDENTS[0]);

  return (
    <div className="page-shell">
      <Header />
      <main className="main-layout">
        <StudentList
          students={STUDENTS}
          selectedId={selectedStudent?.id}
          onSelectStudent={setSelectedStudent}
        />
        <StudentDetails student={selectedStudent} />
      </main>
      <Footer />
    </div>
  );
}

export default App;
