package com.example.studentmanagement.student;

import com.example.studentmanagement.course.CourseService;
import com.example.studentmanagement.department.DepartmentService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StudentService {

    private final StudentRepository studentRepository;
    private final DepartmentService departmentService;
    private final CourseService courseService;

    public StudentService(StudentRepository studentRepository,
                          DepartmentService departmentService,
                          CourseService courseService) {
        this.studentRepository = studentRepository;
        this.departmentService = departmentService;
        this.courseService = courseService;
    }

    public Student createStudent(Student student) {
        if (student.getDepartment() != null && student.getDepartment().getId() != null) {
            student.setDepartment(departmentService.getDepartmentById(student.getDepartment().getId()));
        }
        if (student.getCourse() != null && student.getCourse().getId() != null) {
            student.setCourse(courseService.getCourseById(student.getCourse().getId()));
        }
        return studentRepository.save(student);
    }

    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    public Student getStudentById(Long id) {
        return studentRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Student not found with id: " + id));
    }

    public List<Student> getStudentsByDepartment(Long departmentId) {
        return studentRepository.findByDepartmentId(departmentId);
    }

    public Student updateStudent(Long id, Student updated) {
        Student existing = getStudentById(id);
        existing.setName(updated.getName());
        existing.setEmail(updated.getEmail());
        if (updated.getDepartment() != null && updated.getDepartment().getId() != null) {
            existing.setDepartment(departmentService.getDepartmentById(updated.getDepartment().getId()));
        }
        if (updated.getCourse() != null && updated.getCourse().getId() != null) {
            existing.setCourse(courseService.getCourseById(updated.getCourse().getId()));
        }
        return studentRepository.save(existing);
    }

    public void deleteStudent(Long id) {
        Student existing = getStudentById(id);
        studentRepository.delete(existing);
    }
}
