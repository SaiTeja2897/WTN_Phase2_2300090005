package com.example.studentmanagement;

import com.example.studentmanagement.entity.Student;
import com.example.studentmanagement.exception.StudentNotFoundException;
import com.example.studentmanagement.repository.StudentRepository;
import com.example.studentmanagement.service.StudentService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class StudentServiceTest {

    @Mock
    private StudentRepository studentRepository;

    @InjectMocks
    private StudentService studentService;

    private Student sampleStudent;

    @BeforeEach
    void setUp() {
        sampleStudent = new Student(1L, "Aarav Sharma", "aarav@example.com", "Computer Science", 92.0);
    }

    @Test
    @DisplayName("1. Should create and return a student")
    void shouldCreateStudent() {
        when(studentRepository.save(any(Student.class))).thenReturn(sampleStudent);

        Student saved = studentService.createStudent(sampleStudent);

        assertThat(saved).isNotNull();
        assertThat(saved.getId()).isEqualTo(1L);
        assertThat(saved.getName()).isEqualTo("Aarav Sharma");
        verify(studentRepository, times(1)).save(sampleStudent);
    }

    @Test
    @DisplayName("2. Should retrieve student by ID and all students")
    void shouldRetrieveStudent() {
        when(studentRepository.findById(1L)).thenReturn(Optional.of(sampleStudent));
        when(studentRepository.findAll()).thenReturn(List.of(sampleStudent));

        Student found = studentService.getStudentById(1L);
        List<Student> all = studentService.getAllStudents();

        assertThat(found.getEmail()).isEqualTo("aarav@example.com");
        assertThat(all).hasSize(1);
        verify(studentRepository, times(1)).findById(1L);
        verify(studentRepository, times(1)).findAll();
    }

    @Test
    @DisplayName("3. Should throw StudentNotFoundException when student ID does not exist")
    void shouldThrowWhenStudentNotFound() {
        when(studentRepository.findById(99L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> studentService.getStudentById(99L))
                .isInstanceOf(StudentNotFoundException.class)
                .hasMessageContaining("99");

        verify(studentRepository, times(1)).findById(99L);
    }

    @Test
    @DisplayName("4. Should delete existing student")
    void shouldDeleteStudent() {
        when(studentRepository.findById(1L)).thenReturn(Optional.of(sampleStudent));

        studentService.deleteStudent(1L);

        verify(studentRepository, times(1)).findById(1L);
        verify(studentRepository, times(1)).delete(sampleStudent);
    }

    @Test
    @DisplayName("5. Should not delete when student ID is not found")
    void shouldNotDeleteWhenStudentNotFound() {
        when(studentRepository.findById(99L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> studentService.deleteStudent(99L))
                .isInstanceOf(StudentNotFoundException.class);

        verify(studentRepository, never()).delete(any());
    }
}
