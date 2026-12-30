package com.example.studentmanagement.course;

import com.example.studentmanagement.department.Department;
import com.example.studentmanagement.department.DepartmentService;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class CourseService {

    private final CourseRepository courseRepository;
    private final DepartmentService departmentService;

    public CourseService(CourseRepository courseRepository, DepartmentService departmentService) {
        this.courseRepository = courseRepository;
        this.departmentService = departmentService;
    }

    public Course createCourse(Course course) {
        if (course.getDepartment() != null && course.getDepartment().getId() != null) {
            Department dept = departmentService.getDepartmentById(course.getDepartment().getId());
            course.setDepartment(dept);
        }
        return courseRepository.save(course);
    }

    public List<Course> getAllCourses() {
        return courseRepository.findAll();
    }

    public Course getCourseById(Long id) {
        return courseRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Course not found with id: " + id));
    }

    public List<Course> getCoursesByDepartment(Long departmentId) {
        return courseRepository.findByDepartmentId(departmentId);
    }

    public Course updateCourse(Long id, Course updated) {
        Course existing = getCourseById(id);
        existing.setCourseCode(updated.getCourseCode());
        existing.setCourseName(updated.getCourseName());
        existing.setCredits(updated.getCredits());
        if (updated.getDepartment() != null && updated.getDepartment().getId() != null) {
            existing.setDepartment(departmentService.getDepartmentById(updated.getDepartment().getId()));
        }
        return courseRepository.save(existing);
    }

    public void deleteCourse(Long id) {
        Course existing = getCourseById(id);
        courseRepository.delete(existing);
    }
}
