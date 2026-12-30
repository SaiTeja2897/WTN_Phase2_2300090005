package com.example.studentmanagement.service;

import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.LinkedHashMap;
import java.util.Map;

@Service
public class StudentCourseService {

    private final RestTemplate restTemplate;

    @Value("${course-service.url}")
    private String courseServiceUrl;

    public StudentCourseService(RestTemplate restTemplate) {
        this.restTemplate = restTemplate;
    }

    @CircuitBreaker(name = "courseService", fallbackMethod = "courseFallback")
    @SuppressWarnings("unchecked")
    public Map<String, Object> getCourseDetails(Long courseId, boolean simulateFailure) {
        String url = courseServiceUrl + "/api/courses/" + courseId + "?fail=" + simulateFailure;
        return restTemplate.getForObject(url, Map.class);
    }

    public Map<String, Object> courseFallback(Long courseId, boolean simulateFailure, Throwable ex) {
        Map<String, Object> fallback = new LinkedHashMap<>();
        fallback.put("id", courseId);
        fallback.put("courseCode", "FALLBACK");
        fallback.put("courseName", "Course Service is currently unavailable. Showing cached/fallback info.");
        fallback.put("fallback", true);
        fallback.put("reason", ex.getMessage());
        return fallback;
    }
}
