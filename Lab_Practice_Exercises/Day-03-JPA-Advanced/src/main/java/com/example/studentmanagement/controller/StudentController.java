package com.example.studentmanagement.controller;

import com.example.studentmanagement.entity.Student;
import com.example.studentmanagement.service.StudentService;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/students")
public class StudentController {

    private final StudentService studentService;

    public StudentController(StudentService studentService) {
        this.studentService = studentService;
    }

    @GetMapping
    public ResponseEntity<Page<Student>> getStudentsPaginated(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "5") int size,
            @RequestParam(defaultValue = "name") String sortBy,
            @RequestParam(defaultValue = "asc") String direction) {
        return ResponseEntity.ok(studentService.getStudentsPaginatedAndSorted(page, size, sortBy, direction));
    }

    @GetMapping("/sorted")
    public ResponseEntity<List<Student>> getStudentsSorted(
            @RequestParam(defaultValue = "marks") String sortBy,
            @RequestParam(defaultValue = "desc") String direction) {
        return ResponseEntity.ok(studentService.getAllSorted(sortBy, direction));
    }

    @GetMapping("/department/{deptName}")
    public ResponseEntity<Page<Student>> getStudentsByDepartment(
            @PathVariable String deptName,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "5") int size,
            @RequestParam(defaultValue = "name") String sortBy) {
        return ResponseEntity.ok(studentService.getStudentsByDepartment(deptName, page, size, sortBy));
    }

    @GetMapping("/top-scorers")
    public ResponseEntity<Page<Student>> getTopScorers(
            @RequestParam(defaultValue = "85.0") double minMarks,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "5") int size) {
        return ResponseEntity.ok(studentService.getTopScorers(minMarks, page, size));
    }

    @GetMapping("/search/dept-marks")
    public ResponseEntity<List<Student>> searchByDeptAndMinMarks(
            @RequestParam String department,
            @RequestParam(defaultValue = "80.0") double minMarks) {
        return ResponseEntity.ok(studentService.getByDepartmentAndMinMarks(department, minMarks));
    }

    @GetMapping("/search/city")
    public ResponseEntity<List<Student>> searchByCity(@RequestParam String city) {
        return ResponseEntity.ok(studentService.getStudentsByCity(city));
    }

    @GetMapping("/search/course")
    public ResponseEntity<List<Student>> searchByCourse(@RequestParam String title) {
        return ResponseEntity.ok(studentService.getStudentsByCourse(title));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Student> getStudentById(@PathVariable Long id) {
        return ResponseEntity.ok(studentService.getStudentById(id));
    }

    @PostMapping
    public ResponseEntity<Student> createStudent(@RequestBody Student student) {
        return new ResponseEntity<>(studentService.saveStudent(student), HttpStatus.CREATED);
    }
}
