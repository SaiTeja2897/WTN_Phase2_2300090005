package com.example.student_management.controller;

import com.example.student_management.entity.Department;
import com.example.student_management.repository.DepartmentRepository;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/departments")
public class DepartmentController {
    private final DepartmentRepository repository;

    public DepartmentController(DepartmentRepository repository) {
        this.repository = repository;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Department addDepartment(@RequestBody Department department) {
        department.setId(null);
        return repository.save(department);
    }

    @GetMapping
    public List<Department> getDepartments() {
        return repository.findAll();
    }
}
