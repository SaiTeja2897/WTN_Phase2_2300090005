package com.example.studentmanagement.controller;

import com.example.studentmanagement.service.StudentCourseService;
import org.springframework.web.bind.annotation.*;

import java.util.LinkedHashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/students")
public class StudentController {

    private final StudentCourseService studentCourseService;

    public StudentController(StudentCourseService studentCourseService) {
        this.studentCourseService = studentCourseService;
    }

    @GetMapping("/{id}/course/{courseId}")
    public Map<String, Object> getStudentWithCourse(
            @PathVariable Long id,
            @PathVariable Long courseId,
            @RequestParam(name = "fail", defaultValue = "false") boolean fail) {
        Map<String, Object> response = new LinkedHashMap<>();
        response.put("studentId", id);
        response.put("studentName", "Basava Sai Teja");
        response.put("course", studentCourseService.getCourseDetails(courseId, fail));
        return response;
    }
}
