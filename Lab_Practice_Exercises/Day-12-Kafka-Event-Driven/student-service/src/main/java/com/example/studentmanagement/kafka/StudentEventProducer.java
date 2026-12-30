package com.example.studentmanagement.kafka;

import com.example.studentmanagement.event.StudentRegisteredEvent;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;

@Service
public class StudentEventProducer {

    private static final Logger log = LoggerFactory.getLogger(StudentEventProducer.class);
    public static final String TOPIC = "student-events";

    private final KafkaTemplate<String, StudentRegisteredEvent> kafkaTemplate;

    public StudentEventProducer(KafkaTemplate<String, StudentRegisteredEvent> kafkaTemplate) {
        this.kafkaTemplate = kafkaTemplate;
    }

    public void publishStudentRegistered(StudentRegisteredEvent event) {
        log.info("Publishing StudentRegisteredEvent to topic '{}': studentId={}, name={}",
                TOPIC, event.getStudentId(), event.getName());
        kafkaTemplate.send(TOPIC, String.valueOf(event.getStudentId()), event);
    }
}
