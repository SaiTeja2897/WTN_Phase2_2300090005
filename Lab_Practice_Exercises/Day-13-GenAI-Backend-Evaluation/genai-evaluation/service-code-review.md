# GenAI Code Review: `StudentService`

## Original Issues Identified
1. **Generic `RuntimeException` on missing ID**: Returning `500 Internal Server Error` instead of `404 Not Found` when a student ID does not exist.
2. **Missing `@Transactional` boundaries**: Write operations (`createStudent`, `updateStudent`, `deleteStudent`) lacked explicit transaction demarcation.
3. **Direct Entity Exposure in Controllers**: Exposing JPA entities directly couples the REST contract to the database schema.
4. **Lack of Duplicate Email Check**: Saving a duplicate email threw an unhandled `DataIntegrityViolationException` instead of a clean `409 Conflict`.

## Recommended Improvements Applied
- Throw `ResponseStatusException(HttpStatus.NOT_FOUND, ...)` or a custom `ResourceNotFoundException` handled by `@RestControllerAdvice`.
- Annotate service class with `@Transactional(readOnly = true)` and write methods with `@Transactional`.
- Use DTOs (`StudentRequest`, `StudentResponse`) for API boundaries.
- Add unit tests with JUnit 5 & Mockito (`@ExtendWith(MockitoExtension.class)`) verifying `createStudent`, `getStudentById`, and `ResourceNotFoundException` behavior.
