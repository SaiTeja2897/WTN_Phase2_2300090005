const http = require('http');

const PORT = 5000;

const students = [
  { id: 1, name: 'Aarav Sharma', department: 'CSE', email: 'aarav@example.edu', gpa: 9.1 },
  { id: 2, name: 'Priya Nair', department: 'IT', email: 'priya@example.edu', gpa: 9.4 },
  { id: 3, name: 'Rohan Verma', department: 'ECE', email: 'rohan@example.edu', gpa: 8.6 },
  { id: 4, name: 'Sneha Reddy', department: 'CSE', email: 'sneha@example.edu', gpa: 9.3 },
];

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
  });
  res.end(JSON.stringify(payload, null, 2));
}

const server = http.createServer((req, res) => {
  const urlPath = req.url.split('?')[0];

  if (req.method === 'GET' && urlPath === '/students') {
    return sendJson(res, 200, students);
  }

  const match = urlPath.match(/^\/students\/(\d+)$/);
  if (req.method === 'GET' && match) {
    const id = Number(match[1]);
    const student = students.find((s) => s.id === id);
    if (!student) {
      return sendJson(res, 404, { error: `Student with id ${id} not found` });
    }
    return sendJson(res, 200, student);
  }

  return sendJson(res, 404, {
    error: 'Route not found',
    availableEndpoints: ['GET /students', 'GET /students/:id'],
  });
});

server.listen(PORT, () => {
  console.log(`Node HTTP Student Server running at http://localhost:${PORT}`);
});
