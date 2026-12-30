# Day 12 - Event-Driven Microservices using Apache Kafka

**Author:** Basava Sai Teja

## Overview
Demonstrates asynchronous event-driven communication between `student-service` (Kafka Producer) and `marks-service` (Kafka Consumer) using Apache Kafka and Spring Kafka.

## Event Flow Diagram
```mermaid
flowchart LR
    Client["Client (POST /api/students)"] --> SS["Student Service (8081)"]
    SS -->|"StudentRegisteredEvent"| KP["Kafka Producer"]
    KP -->|"Topic: student-events"| KB["Apache Kafka Broker (9092)"]
    KB -->|"groupId: marks-group"| KC["Kafka Consumer (@KafkaListener)"]
    KC --> MS["Marks Service (8083)"]
    MS --> DB[("marks_db (PENDING_EXAM record)")]
```

## Setup & Commands

1. **Start Kafka (KRaft mode via Docker Compose)**:
   ```bash
   docker compose up -d
   ```

2. **Create the `student-events` Topic**:
   ```bash
   docker exec -it kafka-broker /opt/kafka/bin/kafka-topics.sh \
     --create --topic student-events \
     --bootstrap-server localhost:9092 \
     --partitions 1 --replication-factor 1
   ```

3. **Run Services**:
   ```bash
   cd student-service && mvn spring-boot:run
   cd marks-service && mvn spring-boot:run
   ```

4. **Test**:
   - Register a student:
     ```bash
     POST http://localhost:8081/api/students
     { "name": "Basava Sai Teja", "email": "teja@example.com", "courseId": 1 }
     ```
   - Verify `marks-service` automatically created a `PENDING_EXAM` marks record:
     ```bash
     GET http://localhost:8083/api/marks
     ```
