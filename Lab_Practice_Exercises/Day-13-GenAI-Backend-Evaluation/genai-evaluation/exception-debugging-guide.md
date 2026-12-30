# GenAI Spring Boot Exception & Debugging Guide

## 1. `FeignException$ServiceUnavailable` / `UnknownHostException: COURSE-SERVICE`
- **Root Cause**: `student-service` attempted to call `COURSE-SERVICE` via OpenFeign, but either `eureka-server` is down, `COURSE-SERVICE` hasn't registered yet, or `spring-cloud-starter-loadbalancer` is missing.
- **Debugging Steps**:
  1. Check `http://localhost:8761` to confirm `COURSE-SERVICE` is `UP`.
  2. Verify `spring.application.name=COURSE-SERVICE` matches `@FeignClient(name = "COURSE-SERVICE")`.
  3. Ensure `eureka.client.service-url.defaultZone=http://localhost:8761/eureka/` is set.

## 2. `CallNotPermittedException: CircuitBreaker 'courseService' is OPEN`
- **Root Cause**: Failure rate exceeded `failureRateThreshold` (50%) in the last `slidingWindowSize` (5) calls.
- **Debugging Steps**:
  1. Inspect `/actuator/health` and `/actuator/circuitbreakerevents`.
  2. Verify the `fallbackMethod` signature matches the `@CircuitBreaker` method parameters + `Throwable`.

## 3. `SerializationException` / `JsonDeserializer` Error in Kafka Consumer
- **Root Cause**: `student-service` serialized `StudentRegisteredEvent` with type headers from a different package (`com.example...`), and `marks-service` couldn't deserialize it.
- **Debugging Steps**:
  1. Set `spring.kafka.producer.properties.spring.json.add.type.headers=false` on the producer.
  2. Set `spring.kafka.consumer.properties.spring.json.value.default.type=...` and `spring.json.trusted.packages=*` on the consumer.

## 4. `MethodArgumentNotValidException` (HTTP 400)
- **Root Cause**: Bean Validation (`@NotBlank`, `@Email`, `@Min`, `@Max`) failed on `@Valid @RequestBody`.
- **Debugging Steps**:
  1. Add a `@RestControllerAdvice` handler to return structured field-level error messages.
