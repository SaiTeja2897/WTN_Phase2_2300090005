package com.example.student_management.controller;

import com.example.student_management.entity.Course;
import com.example.student_management.repository.CourseRepository;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/courses")
public class CourseController {
    private final CourseRepository repository;

    public CourseController(CourseRepository repository) {
        this.repository = repository;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Course addCourse(@RequestBody Course course) {
        course.setId(null);
        return repository.save(course);
    }

    @GetMapping
    public List<Course> getCourses() {
        return repository.findAll();
    }
}
