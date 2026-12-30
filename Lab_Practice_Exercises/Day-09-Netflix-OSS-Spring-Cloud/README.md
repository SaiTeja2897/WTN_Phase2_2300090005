# Day 09 - Netflix OSS & Spring Cloud (Eureka + OpenFeign + LoadBalancer)

**Author:** Basava Sai Teja

## Overview
Demonstrates **Service Discovery** with Netflix Eureka and **Declarative Inter-Service Communication** using **Spring Cloud OpenFeign** + **Spring Cloud LoadBalancer** (Spring Boot `3.4.2` + Spring Cloud `2024.0.0`).

## Services
| Service | Port | Role |
|---|---|---|
| `eureka-server` | `8761` | Service Registry (`@EnableEurekaServer`) |
| `student-service` | `8081` | Eureka Client + `CourseClient` (`@FeignClient(name = "COURSE-SERVICE")`) |
| `course-service` | `8082` | Eureka Client |
| `marks-service` | `8083` | Eureka Client + `StudentClient` & `CourseClient` |

## Startup Order
1. Start `eureka-server` -> verify dashboard at `http://localhost:8761`.
2. Start `course-service`, `student-service`, and `marks-service`.
3. Verify all 3 services appear under **Instances currently registered with Eureka**.

## Verification
1. `POST http://localhost:8082/api/courses` -> create course `1`.
2. `POST http://localhost:8081/api/students` -> create student `1` with `courseId: 1`.
3. `GET http://localhost:8081/api/students/1` -> returns combined `student` + `course` fetched via OpenFeign!
4. `POST http://localhost:8083/api/marks` -> create marks `1`.
5. `GET http://localhost:8083/api/marks/1/details` -> fetches student & course details via Feign.
