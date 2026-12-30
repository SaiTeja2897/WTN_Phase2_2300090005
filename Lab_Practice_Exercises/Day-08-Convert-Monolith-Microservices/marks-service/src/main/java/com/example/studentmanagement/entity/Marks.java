package com.example.studentmanagement.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

@Entity
@Table(name = "marks")
public class Marks {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotNull(message = "studentId is required")
    private Long studentId;

    @NotNull(message = "courseId is required")
    private Long courseId;

    @Min(0)
    @Max(100)
    private int score;

    private String grade;

    public Marks() {}

    public Marks(Long studentId, Long courseId, int score) {
        this.studentId = studentId;
        this.courseId = courseId;
        this.score = score;
        this.grade = calculateGrade(score);
    }

    public static String calculateGrade(int score) {
        if (score >= 90) return "A+";
        if (score >= 80) return "A";
        if (score >= 70) return "B";
        if (score >= 60) return "C";
        if (score >= 50) return "D";
        return "F";
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Long getStudentId() { return studentId; }
    public void setStudentId(Long studentId) { this.studentId = studentId; }
    public Long getCourseId() { return courseId; }
    public void setCourseId(Long courseId) { this.courseId = courseId; }
    public int getScore() { return score; }
    public void setScore(int score) {
        this.score = score;
        this.grade = calculateGrade(score);
    }
    public String getGrade() { return grade; }
    public void setGrade(String grade) { this.grade = grade; }
}
