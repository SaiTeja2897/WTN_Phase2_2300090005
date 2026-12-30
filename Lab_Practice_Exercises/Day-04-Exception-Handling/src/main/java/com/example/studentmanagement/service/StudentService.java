package com.example.studentmanagement.service;

import com.example.studentmanagement.entity.Student;
import com.example.studentmanagement.exception.DuplicateStudentException;
import com.example.studentmanagement.exception.InvalidMarksException;
import com.example.studentmanagement.exception.StudentNotFoundException;
import com.example.studentmanagement.repository.StudentRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StudentService {

    private final StudentRepository studentRepository;

    public StudentService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    public Student createStudent(Student student) {
        validateMarksBusinessRule(student.getMarks());
        if (studentRepository.existsByEmailIgnoreCase(student.getEmail())) {
            throw new DuplicateStudentException("Student already exists with email: " + student.getEmail());
        }
        return studentRepository.save(student);
    }

    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    public Student getStudentById(Long id) {
        return studentRepository.findById(id)
                .orElseThrow(() -> new StudentNotFoundException("Student not found with id: " + id));
    }

    public Student updateStudent(Long id, Student updated) {
        validateMarksBusinessRule(updated.getMarks());
        Student existing = getStudentById(id);
        if (!existing.getEmail().equalsIgnoreCase(updated.getEmail())
                && studentRepository.existsByEmailIgnoreCase(updated.getEmail())) {
            throw new DuplicateStudentException("Student already exists with email: " + updated.getEmail());
        }
        existing.setStudentName(updated.getStudentName());
        existing.setEmail(updated.getEmail());
        existing.setDepartment(updated.getDepartment());
        existing.setMarks(updated.getMarks());
        return studentRepository.save(existing);
    }

    public void deleteStudent(Long id) {
        Student existing = getStudentById(id);
        studentRepository.delete(existing);
    }

    private void validateMarksBusinessRule(Double marks) {
        if (marks == null || marks < 0 || marks > 100) {
            throw new InvalidMarksException("Marks must be between 0 and 100. Provided: " + marks);
        }
    }
}
