-- GenAI-Generated SQL Queries & Verification for Student Management System

-- 1. List all students with their enrolled course (Monolith / Reporting DB view)
SELECT s.id AS student_id, s.name, s.email, c.course_code, c.course_name
FROM students s
LEFT JOIN courses c ON s.course_id = c.id;

-- 2. Find top-performing students (score >= 85)
SELECT s.name, c.course_name, m.score, m.grade
FROM marks m
JOIN students s ON m.student_id = s.id
JOIN courses c ON m.course_id = c.id
WHERE m.score >= 85
ORDER BY m.score DESC;

-- 3. Average score per course
SELECT c.course_code, c.course_name, ROUND(AVG(m.score), 2) AS avg_score
FROM marks m
JOIN courses c ON m.course_id = c.id
GROUP BY c.id, c.course_code, c.course_name;

-- 4. Count students per department
SELECT department, COUNT(*) AS total_students
FROM students
GROUP BY department;

-- 5. Find students with PENDING_EXAM status (initialized by Kafka consumer)
SELECT student_id, student_name, course_id, status
FROM marks
WHERE status = 'PENDING_EXAM';
