package com.example.studentmanagement.repository;

import com.example.studentmanagement.entity.Marks;
import org.springframework.data.jpa.repository.JpaRepository;

public interface MarksRepository extends JpaRepository<Marks, Long> {
}
