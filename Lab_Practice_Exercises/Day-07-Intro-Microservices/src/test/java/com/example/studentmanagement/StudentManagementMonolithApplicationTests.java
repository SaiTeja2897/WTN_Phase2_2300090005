package com.example.studentmanagement;

import com.example.studentmanagement.course.Course;
import com.example.studentmanagement.course.CourseService;
import com.example.studentmanagement.department.Department;
import com.example.studentmanagement.department.DepartmentService;
import com.example.studentmanagement.marks.Marks;
import com.example.studentmanagement.marks.MarksService;
import com.example.studentmanagement.student.Student;
import com.example.studentmanagement.student.StudentService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
class StudentManagementMonolithApplicationTests {

    @Autowired
    private DepartmentService departmentService;

    @Autowired
    private CourseService courseService;

    @Autowired
    private StudentService studentService;

    @Autowired
    private MarksService marksService;

    @Test
    void contextLoadsAndMonolithModulesWorkTogether() {
        Department dept = departmentService.createDepartment(
                new Department("CSE", "Computer Science", "Dr. Rao"));
        Course course = courseService.createCourse(
                new Course("CS101", "Data Structures", 4, dept));
        Student student = studentService.createStudent(
                new Student("Basava Sai Teja", "teja@example.com", dept, course));
        Marks marks = marksService.recordMarks(new Marks(student, course, 92));

        assertNotNull(marks.getId());
        assertEquals("A+", marks.getGrade());
    }
}
