import axios from 'axios';

const API_URL = 'http://localhost:8080/students';

const client = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 3000,
});

export const INITIAL_MOCK_STUDENTS = [
  { id: 1, rollNumber: 'CS2026-01', name: 'Aarav Sharma', email: 'aarav@example.edu', department: 'CSE', marks: 91 },
  { id: 2, rollNumber: 'IT2026-02', name: 'Priya Nair', email: 'priya@example.edu', department: 'IT', marks: 95 },
  { id: 3, rollNumber: 'EC2026-03', name: 'Rohan Verma', email: 'rohan@example.edu', department: 'ECE', marks: 38 },
  { id: 4, rollNumber: 'CS2026-04', name: 'Sneha Reddy', email: 'sneha@example.edu', department: 'CSE', marks: 86 },
  { id: 5, rollNumber: 'IT2026-05', name: 'Karthik Rao', email: 'karthik@example.edu', department: 'IT', marks: 78 },
];

export async function fetchStudentsWithFallback() {
  try {
    const res = await client.get('');
    return { data: Array.isArray(res.data) ? res.data : [], isOffline: false };
  } catch {
    return { data: INITIAL_MOCK_STUDENTS, isOffline: true };
  }
}

export async function createStudentApi(student, isOffline) {
  if (isOffline) {
    return { ...student, id: Date.now() };
  }
  const res = await client.post('', student);
  return res.data;
}

export async function updateStudentApi(id, student, isOffline) {
  if (isOffline) {
    return { ...student, id };
  }
  const res = await client.put(`/${id}`, student);
  return res.data;
}

export async function deleteStudentApi(id, isOffline) {
  if (isOffline) return;
  await client.delete(`/${id}`);
}
