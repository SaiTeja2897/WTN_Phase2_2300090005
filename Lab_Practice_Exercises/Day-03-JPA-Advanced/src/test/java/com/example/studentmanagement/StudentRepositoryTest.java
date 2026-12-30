package com.example.studentmanagement;

import com.example.studentmanagement.entity.Address;
import com.example.studentmanagement.entity.Course;
import com.example.studentmanagement.entity.Department;
import com.example.studentmanagement.entity.Student;
import com.example.studentmanagement.repository.CourseRepository;
import com.example.studentmanagement.repository.DepartmentRepository;
import com.example.studentmanagement.repository.StudentRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;

import java.util.List;
import java.util.Set;

import static org.assertj.core.api.Assertions.assertThat;

@DataJpaTest
class StudentRepositoryTest {

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private DepartmentRepository departmentRepository;

    @Autowired
    private CourseRepository courseRepository;

    @BeforeEach
    void setUp() {
        Department cse = departmentRepository.save(new Department("Computer Science", "CSE"));
        Department ece = departmentRepository.save(new Department("Electronics", "ECE"));

        Course spring = courseRepository.save(new Course("Spring Boot", 4));
        Course java = courseRepository.save(new Course("Java Programming", 3));

        Student s1 = new Student("Aarav", "aarav@test.com", 92.0,
                new Address("12 MG Road", "Hyderabad", "TS", "500001"), cse);
        s1.setCourses(Set.of(spring, java));

        Student s2 = new Student("Priya", "priya@test.com", 85.0,
                new Address("34 Indiranagar", "Bengaluru", "KA", "560038"), cse);
        s2.setCourses(Set.of(spring));

        Student s3 = new Student("Rohan", "rohan@test.com", 72.0,
                new Address("56 Jubilee Hills", "Hyderabad", "TS", "500033"), ece);
        s3.setCourses(Set.of(java));

        studentRepository.saveAll(List.of(s1, s2, s3));
    }

    @Test
    void shouldPaginateAndSortStudents() {
        Page<Student> page = studentRepository.findAll(PageRequest.of(0, 2, Sort.by("marks").descending()));
        assertThat(page.getContent()).hasSize(2);
        assertThat(page.getTotalElements()).isEqualTo(3);
        assertThat(page.getContent().get(0).getName()).isEqualTo("Aarav");
    }

    @Test
    void shouldFindStudentsByDepartmentPaginated() {
        Page<Student> cseStudents = studentRepository.findByDepartmentNameIgnoreCase(
                "Computer Science", PageRequest.of(0, 5, Sort.by("name").ascending()));
        assertThat(cseStudents.getContent()).hasSize(2);
    }

    @Test
    void shouldFindTopScorersUsingJpql() {
        Page<Student> topScorers = studentRepository.findTopScorers(85.0, PageRequest.of(0, 5));
        assertThat(topScorers.getContent()).hasSize(2);
        assertThat(topScorers.getContent().get(0).getMarks()).isEqualTo(92.0);
    }

    @Test
    void shouldFindByCityAndCourseUsingJpql() {
        List<Student> hyderabadStudents = studentRepository.findByCity("Hyderabad");
        assertThat(hyderabadStudents).hasSize(2);

        List<Student> springStudents = studentRepository.findByCourseTitle("Spring");
        assertThat(springStudents).hasSize(2);
    }
}
