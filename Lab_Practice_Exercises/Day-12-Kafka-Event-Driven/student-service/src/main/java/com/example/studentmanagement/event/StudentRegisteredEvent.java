package com.example.studentmanagement.event;

public class StudentRegisteredEvent {
    private Long studentId;
    private String name;
    private String email;
    private Long courseId;

    public StudentRegisteredEvent() {}

    public StudentRegisteredEvent(Long studentId, String name, String email, Long courseId) {
        this.studentId = studentId;
        this.name = name;
        this.email = email;
        this.courseId = courseId;
    }

    public Long getStudentId() { return studentId; }
    public void setStudentId(Long studentId) { this.studentId = studentId; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public Long getCourseId() { return courseId; }
    public void setCourseId(Long courseId) { this.courseId = courseId; }
}
