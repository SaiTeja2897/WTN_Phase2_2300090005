package com.example.studentmanagement.marks;

import com.example.studentmanagement.course.Course;
import com.example.studentmanagement.student.Student;
import jakarta.persistence.*;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;

@Entity
@Table(name = "marks")
public class Marks {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "student_id", nullable = false)
    private Student student;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "course_id", nullable = false)
    private Course course;

    @Min(value = 0, message = "Score must be >= 0")
    @Max(value = 100, message = "Score must be <= 100")
    private int score;

    private String grade;

    public Marks() {}

    public Marks(Student student, Course course, int score) {
        this.student = student;
        this.course = course;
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
    public Student getStudent() { return student; }
    public void setStudent(Student student) { this.student = student; }
    public Course getCourse() { return course; }
    public void setCourse(Course course) { this.course = course; }
    public int getScore() { return score; }
    public void setScore(int score) {
        this.score = score;
        this.grade = calculateGrade(score);
    }
    public String getGrade() { return grade; }
    public void setGrade(String grade) { this.grade = grade; }
}
