package com.example.studentmanagement.controller;

import com.example.studentmanagement.entity.Marks;
import com.example.studentmanagement.repository.MarksRepository;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/marks")
public class MarksController {

    private final MarksRepository marksRepository;

    public MarksController(MarksRepository marksRepository) {
        this.marksRepository = marksRepository;
    }

    @GetMapping
    public List<Marks> getAll() {
        return marksRepository.findAll();
    }
}
