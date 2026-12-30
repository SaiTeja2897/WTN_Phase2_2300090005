-- Database Schemas for Student Management Microservices (MySQL)

CREATE DATABASE IF NOT EXISTS student_db;
USE student_db;
CREATE TABLE IF NOT EXISTS students (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    department VARCHAR(80),
    course_id BIGINT
);

CREATE DATABASE IF NOT EXISTS course_db;
USE course_db;
CREATE TABLE IF NOT EXISTS courses (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    course_code VARCHAR(30) NOT NULL UNIQUE,
    course_name VARCHAR(150) NOT NULL,
    credits INT NOT NULL,
    department VARCHAR(80)
);

CREATE DATABASE IF NOT EXISTS marks_db;
USE marks_db;
CREATE TABLE IF NOT EXISTS marks (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_id BIGINT NOT NULL,
    student_name VARCHAR(120),
    course_id BIGINT NOT NULL,
    score INT NOT NULL,
    grade VARCHAR(5),
    status VARCHAR(30) DEFAULT 'GRADED'
);
