package com.example.studentmanagement.dto;

import com.example.studentmanagement.entity.Student;

public class StudentWithCourseResponse {
    private Student student;
    private CourseDto course;

    public StudentWithCourseResponse(Student student, CourseDto course) {
        this.student = student;
        this.course = course;
    }

    public Student getStudent() { return student; }
    public CourseDto getCourse() { return course; }
}
