package com.example.student_management.repository;

import com.example.student_management.entity.Student;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface StudentRepository extends JpaRepository<Student, Long> {

    // Derived query: department name is reached through the Department relationship.
    List<Student> findByDepartment_DepartmentNameIgnoreCase(String departmentName);

    // JPQL query: uses Java entity and field names, not database table names.
    @Query("SELECT s FROM Student s WHERE s.marks > :minimumMarks ORDER BY s.marks DESC")
    List<Student> findStudentsWithMarksGreaterThan(@Param("minimumMarks") double minimumMarks);

    @Query("SELECT s FROM Student s WHERE LOWER(s.department.departmentName) = LOWER(:departmentName)")
    Page<Student> findPageByDepartmentName(
        @Param("departmentName") String departmentName,
        Pageable pageable
    );
}
