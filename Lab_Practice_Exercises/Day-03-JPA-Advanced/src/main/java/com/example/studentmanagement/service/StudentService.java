package com.example.studentmanagement.service;

import com.example.studentmanagement.entity.Student;
import com.example.studentmanagement.repository.StudentRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StudentService {

    private final StudentRepository studentRepository;

    public StudentService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    public Page<Student> getStudentsPaginatedAndSorted(int page, int size, String sortBy, String direction) {
        Sort sort = direction.equalsIgnoreCase("desc")
                ? Sort.by(sortBy).descending()
                : Sort.by(sortBy).ascending();
        Pageable pageable = PageRequest.of(page, size, sort);
        return studentRepository.findAll(pageable);
    }

    public List<Student> getAllSorted(String sortBy, String direction) {
        Sort sort = direction.equalsIgnoreCase("desc")
                ? Sort.by(sortBy).descending()
                : Sort.by(sortBy).ascending();
        return studentRepository.findAll(sort);
    }

    public Page<Student> getStudentsByDepartment(String departmentName, int page, int size, String sortBy) {
        Pageable pageable = PageRequest.of(page, size, Sort.by(sortBy).ascending());
        return studentRepository.findByDepartmentNameIgnoreCase(departmentName, pageable);
    }

    public Page<Student> getTopScorers(double minMarks, int page, int size) {
        return studentRepository.findTopScorers(minMarks, PageRequest.of(page, size));
    }

    public List<Student> getByDepartmentAndMinMarks(String department, double minMarks) {
        return studentRepository.findByDepartmentAndMinMarks(department, minMarks);
    }

    public List<Student> getStudentsByCity(String city) {
        return studentRepository.findByCity(city);
    }

    public List<Student> getStudentsByCourse(String courseTitle) {
        return studentRepository.findByCourseTitle(courseTitle);
    }

    public Student getStudentById(Long id) {
        return studentRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Student not found with id: " + id));
    }

    public Student saveStudent(Student student) {
        return studentRepository.save(student);
    }
}
