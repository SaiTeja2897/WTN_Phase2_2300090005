package com.example.studentmanagement.controller;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.Map;

@RestController
@RequestMapping("/api/courses")
public class CourseController {

    private static final Map<Long, Map<String, Object>> COURSES = Map.of(
            1L, Map.of("id", 1L, "courseCode", "CS101", "courseName", "Spring Microservices", "credits", 4),
            2L, Map.of("id", 2L, "courseCode", "CS102", "courseName", "Distributed Systems", "credits", 4)
    );

    @GetMapping("/{id}")
    public Map<String, Object> getCourseById(
            @PathVariable Long id,
            @RequestParam(name = "fail", defaultValue = "false") boolean fail) {
        if (fail) {
            throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, "Simulated Course Service failure");
        }
        return COURSES.getOrDefault(id, Map.of("id", id, "courseCode", "GEN100", "courseName", "General Elective", "credits", 3));
    }
}
