package com.example.studentmanagement.repository;

import com.example.studentmanagement.entity.Student;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface StudentRepository extends JpaRepository<Student, Long> {

    // Exercise 1: Retrieve students belonging to a particular department with pagination & sorting
    Page<Student> findByDepartmentNameIgnoreCase(String departmentName, Pageable pageable);

    // Exercise 3: Custom JPQL Queries
    @Query("SELECT s FROM Student s WHERE s.marks >= :minMarks ORDER BY s.marks DESC")
    Page<Student> findTopScorers(@Param("minMarks") double minMarks, Pageable pageable);

    @Query("SELECT s FROM Student s JOIN s.department d WHERE LOWER(d.name) = LOWER(:deptName) AND s.marks >= :minMarks ORDER BY s.marks DESC")
    List<Student> findByDepartmentAndMinMarks(@Param("deptName") String deptName, @Param("minMarks") double minMarks);

    @Query("SELECT s FROM Student s JOIN s.address a WHERE LOWER(a.city) = LOWER(:city)")
    List<Student> findByCity(@Param("city") String city);

    @Query("SELECT DISTINCT s FROM Student s JOIN s.courses c WHERE LOWER(c.title) LIKE LOWER(CONCAT('%', :courseTitle, '%'))")
    List<Student> findByCourseTitle(@Param("courseTitle") String courseTitle);
}
