package com.example.student_management.controller;

import com.example.student_management.entity.Student;
import com.example.student_management.repository.StudentRepository;
import org.springframework.data.domain.*;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/api/students")
public class StudentController {

    private final StudentRepository studentRepository;

    public StudentController(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    // Pagination: /api/students/page?page=0&size=5
    @GetMapping("/page")
    public Page<Student> getStudentsPage(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "5") int size) {
        if (page < 0 || size < 1 || size > 100) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                    "Page must be 0 or greater and size must be between 1 and 100");
        }
        return studentRepository.findAll(PageRequest.of(page, size));
    }

    // Sorting: /api/students/sort?sortBy=studentName&direction=asc
    @GetMapping("/sort")
    public List<Student> getStudentsSorted(
            @RequestParam(defaultValue = "studentName") String sortBy,
            @RequestParam(defaultValue = "asc") String direction) {
        List<String> allowedFields = List.of("studentName", "marks", "email", "studentId");
        if (!allowedFields.contains(sortBy)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Unsupported sortBy field");
        }
        Sort sort = direction.equalsIgnoreCase("desc")
                ? Sort.by(sortBy).descending()
                : Sort.by(sortBy).ascending();
        return studentRepository.findAll(sort);
    }

    @GetMapping
    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    @GetMapping("/{id}")
    public Student getStudentById(@PathVariable Long id) {
        return studentRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Student not found"));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Student addStudent(@RequestBody Student student) {
        student.setStudentId(null);
        return studentRepository.save(student);
    }

    @GetMapping("/department/{departmentName}")
    public List<Student> getStudentsByDepartment(@PathVariable String departmentName) {
        return studentRepository.findByDepartment_DepartmentNameIgnoreCase(departmentName);
    }

    @GetMapping("/department/{departmentName}/page")
    public Page<Student> getDepartmentStudentsPage(
            @PathVariable String departmentName,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "5") int size) {
        return studentRepository.findPageByDepartmentName(
                departmentName, PageRequest.of(page, size));
    }

    @GetMapping("/marks-above/{minimumMarks}")
    public List<Student> getStudentsWithMarksAbove(@PathVariable double minimumMarks) {
        return studentRepository.findStudentsWithMarksGreaterThan(minimumMarks);
    }
}
