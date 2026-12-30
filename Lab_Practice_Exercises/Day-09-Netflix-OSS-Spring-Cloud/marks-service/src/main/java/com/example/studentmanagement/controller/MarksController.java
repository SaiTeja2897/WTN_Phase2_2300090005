package com.example.studentmanagement.controller;

import com.example.studentmanagement.client.CourseClient;
import com.example.studentmanagement.client.StudentClient;
import com.example.studentmanagement.entity.Marks;
import com.example.studentmanagement.repository.MarksRepository;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/marks")
public class MarksController {

    private final MarksRepository marksRepository;
    private final StudentClient studentClient;
    private final CourseClient courseClient;

    public MarksController(MarksRepository marksRepository,
                           StudentClient studentClient,
                           CourseClient courseClient) {
        this.marksRepository = marksRepository;
        this.studentClient = studentClient;
        this.courseClient = courseClient;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Marks create(@RequestBody Marks marks) {
        if (marks.getScore() >= 90) marks.setGrade("A+");
        else if (marks.getScore() >= 80) marks.setGrade("A");
        else if (marks.getScore() >= 70) marks.setGrade("B");
        else if (marks.getScore() >= 60) marks.setGrade("C");
        else marks.setGrade("F");
        return marksRepository.save(marks);
    }

    @GetMapping
    public List<Marks> getAll() {
        return marksRepository.findAll();
    }

    @GetMapping("/{id}/details")
    public Map<String, Object> getMarksDetails(@PathVariable Long id) {
        Marks marks = marksRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Marks not found: " + id));
        Map<String, Object> response = new LinkedHashMap<>();
        response.put("marks", marks);
        response.put("studentDetails", studentClient.getStudentById(marks.getStudentId()));
        response.put("courseDetails", courseClient.getCourseById(marks.getCourseId()));
        return response;
    }
}
