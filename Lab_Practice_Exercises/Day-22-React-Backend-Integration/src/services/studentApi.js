import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/students';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 8000,
});

export async function getAllStudents() {
  const response = await apiClient.get('');
  return response.data;
}

export async function getStudentById(id) {
  const response = await apiClient.get(`/${id}`);
  return response.data;
}

export async function createStudent(student) {
  const response = await apiClient.post('', student);
  return response.data;
}

export async function updateStudent(id, student) {
  const response = await apiClient.put(`/${id}`, student);
  return response.data;
}

export async function deleteStudent(id) {
  await apiClient.delete(`/${id}`);
}

export default apiClient;
