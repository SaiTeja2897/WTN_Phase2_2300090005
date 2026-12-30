package com.example.studentmanagement.controller;

import com.example.studentmanagement.entity.Student;
import com.example.studentmanagement.event.StudentRegisteredEvent;
import com.example.studentmanagement.kafka.StudentEventProducer;
import com.example.studentmanagement.repository.StudentRepository;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/students")
public class StudentController {

    private final StudentRepository studentRepository;
    private final StudentEventProducer eventProducer;

    public StudentController(StudentRepository studentRepository, StudentEventProducer eventProducer) {
        this.studentRepository = studentRepository;
        this.eventProducer = eventProducer;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Student registerStudent(@RequestBody Student student) {
        Student saved = studentRepository.save(student);
        eventProducer.publishStudentRegistered(new StudentRegisteredEvent(
                saved.getId(), saved.getName(), saved.getEmail(), saved.getCourseId()));
        return saved;
    }

    @GetMapping
    public List<Student> getAll() {
        return studentRepository.findAll();
    }
}
