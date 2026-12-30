package com.example.studentmanagement.controller;

import com.example.studentmanagement.client.CourseClient;
import com.example.studentmanagement.dto.CourseDto;
import com.example.studentmanagement.dto.StudentWithCourseResponse;
import com.example.studentmanagement.entity.Student;
import com.example.studentmanagement.repository.StudentRepository;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/api/students")
public class StudentController {

    private final StudentRepository studentRepository;
    private final CourseClient courseClient;

    public StudentController(StudentRepository studentRepository, CourseClient courseClient) {
        this.studentRepository = studentRepository;
        this.courseClient = courseClient;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Student create(@RequestBody Student student) {
        return studentRepository.save(student);
    }

    @GetMapping
    public List<Student> getAll() {
        return studentRepository.findAll();
    }

    @GetMapping("/{id}")
    public StudentWithCourseResponse getStudentWithCourse(@PathVariable Long id) {
        Student student = studentRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Student not found: " + id));
        CourseDto course = student.getCourseId() != null
                ? courseClient.getCourseById(student.getCourseId())
                : null;
        return new StudentWithCourseResponse(student, course);
    }
}
