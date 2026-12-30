
package com.example.student_management;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;

import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.atomic.AtomicLong;

@RestController
@RequestMapping("/students")
public class StudentController {

    private List<Student> students = new ArrayList<>();

    private AtomicLong idCounter = new AtomicLong(1);

    // GET: Display all students
    @GetMapping
    public List<Student> getAllStudents() {
        return students;
    }

    // GET: Display student by ID
    @GetMapping("/{id}")
    public ResponseEntity<Student> getStudentById(@PathVariable Long id) {

        for (Student student : students) {
            if (student.getStudentId().equals(id)) {
                return ResponseEntity.ok(student);
            }
        }

        return ResponseEntity.notFound().build();
    }

    // POST: Add a new student
    @PostMapping
    public Student addStudent(@RequestBody Student student) {

        student.setStudentId(idCounter.getAndIncrement());

        students.add(student);

        return student;
    }

    // PUT: Update student details
    @PutMapping("/{id}")
    public ResponseEntity<Student> updateStudent(
            @PathVariable Long id,
            @RequestBody Student updatedStudent) {

        for (Student student : students) {

            if (student.getStudentId().equals(id)) {

                student.setStudentName(updatedStudent.getStudentName());
                student.setDepartment(updatedStudent.getDepartment());
                student.setEmail(updatedStudent.getEmail());
                student.setMarks(updatedStudent.getMarks());

                return ResponseEntity.ok(student);
            }
        }

        return ResponseEntity.notFound().build();
    }

    // DELETE: Delete student
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteStudent(@PathVariable Long id) {

        for (Student student : students) {

            if (student.getStudentId().equals(id)) {

                students.remove(student);

                return ResponseEntity.ok("Student deleted successfully");
            }
        }

        return ResponseEntity.notFound().build();
    }
}
