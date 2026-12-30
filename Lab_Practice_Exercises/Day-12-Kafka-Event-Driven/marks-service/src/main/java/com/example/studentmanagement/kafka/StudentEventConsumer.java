package com.example.studentmanagement.kafka;

import com.example.studentmanagement.entity.Marks;
import com.example.studentmanagement.event.StudentRegisteredEvent;
import com.example.studentmanagement.repository.MarksRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Service;

@Service
public class StudentEventConsumer {

    private static final Logger log = LoggerFactory.getLogger(StudentEventConsumer.class);
    private final MarksRepository marksRepository;

    public StudentEventConsumer(MarksRepository marksRepository) {
        this.marksRepository = marksRepository;
    }

    @KafkaListener(topics = "student-events", groupId = "marks-group")
    public void consumeStudentRegistered(StudentRegisteredEvent event) {
        log.info("Received StudentRegisteredEvent: studentId={}, name={}, courseId={}",
                event.getStudentId(), event.getName(), event.getCourseId());
        Marks initialRecord = new Marks(
                event.getStudentId(),
                event.getName(),
                event.getCourseId(),
                0,
                "PENDING_EXAM"
        );
        marksRepository.save(initialRecord);
        log.info("Initialized PENDING_EXAM marks record for studentId={}", event.getStudentId());
    }
}
