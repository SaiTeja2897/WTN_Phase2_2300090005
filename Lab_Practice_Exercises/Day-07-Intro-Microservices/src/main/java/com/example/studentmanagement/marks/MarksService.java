package com.example.studentmanagement.marks;

import com.example.studentmanagement.course.CourseService;
import com.example.studentmanagement.student.StudentService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MarksService {

    private final MarksRepository marksRepository;
    private final StudentService studentService;
    private final CourseService courseService;

    public MarksService(MarksRepository marksRepository,
                        StudentService studentService,
                        CourseService courseService) {
        this.marksRepository = marksRepository;
        this.studentService = studentService;
        this.courseService = courseService;
    }

    public Marks recordMarks(Marks marks) {
        if (marks.getStudent() != null && marks.getStudent().getId() != null) {
            marks.setStudent(studentService.getStudentById(marks.getStudent().getId()));
        }
        if (marks.getCourse() != null && marks.getCourse().getId() != null) {
            marks.setCourse(courseService.getCourseById(marks.getCourse().getId()));
        }
        marks.setGrade(Marks.calculateGrade(marks.getScore()));
        return marksRepository.save(marks);
    }

    public List<Marks> getAllMarks() {
        return marksRepository.findAll();
    }

    public Marks getMarksById(Long id) {
        return marksRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Marks record not found with id: " + id));
    }

    public List<Marks> getMarksByStudent(Long studentId) {
        return marksRepository.findByStudentId(studentId);
    }

    public void deleteMarks(Long id) {
        Marks existing = getMarksById(id);
        marksRepository.delete(existing);
    }
}
