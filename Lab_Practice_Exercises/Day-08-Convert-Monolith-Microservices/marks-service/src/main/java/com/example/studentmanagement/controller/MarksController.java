package com.example.studentmanagement.controller;

import com.example.studentmanagement.entity.Marks;
import com.example.studentmanagement.service.MarksService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/marks")
public class MarksController {

    private final MarksService marksService;

    public MarksController(MarksService marksService) {
        this.marksService = marksService;
    }

    @PostMapping
    public ResponseEntity<Marks> record(@Valid @RequestBody Marks marks) {
        return new ResponseEntity<>(marksService.recordMarks(marks), HttpStatus.CREATED);
    }

    @GetMapping
    public List<Marks> getAll() {
        return marksService.getAllMarks();
    }

    @GetMapping("/{id}")
    public Marks getById(@PathVariable Long id) {
        return marksService.getMarksById(id);
    }

    @GetMapping("/student/{studentId}")
    public List<Marks> getByStudent(@PathVariable Long studentId) {
        return marksService.getMarksByStudent(studentId);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        marksService.deleteMarks(id);
        return ResponseEntity.noContent().build();
    }
}
