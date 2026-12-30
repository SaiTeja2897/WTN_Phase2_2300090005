package com.example.studentmanagement.config;

import com.example.studentmanagement.entity.Address;
import com.example.studentmanagement.entity.Course;
import com.example.studentmanagement.entity.Department;
import com.example.studentmanagement.entity.Student;
import com.example.studentmanagement.repository.CourseRepository;
import com.example.studentmanagement.repository.DepartmentRepository;
import com.example.studentmanagement.repository.StudentRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Set;

@Component
public class DataLoader implements CommandLineRunner {

    private final StudentRepository studentRepository;
    private final DepartmentRepository departmentRepository;
    private final CourseRepository courseRepository;

    public DataLoader(StudentRepository studentRepository,
                      DepartmentRepository departmentRepository,
                      CourseRepository courseRepository) {
        this.studentRepository = studentRepository;
        this.departmentRepository = departmentRepository;
        this.courseRepository = courseRepository;
    }

    @Override
    public void run(String... args) {
        if (studentRepository.count() > 0) {
            return;
        }

        Department cse = departmentRepository.save(new Department("Computer Science", "CSE"));
        Department ece = departmentRepository.save(new Department("Electronics", "ECE"));
        Department it = departmentRepository.save(new Department("Information Technology", "IT"));

        Course springBoot = courseRepository.save(new Course("Spring Boot Microservices", 4));
        Course dataStructures = courseRepository.save(new Course("Data Structures & Algorithms", 4));
        Course cloudComputing = courseRepository.save(new Course("Cloud Computing", 3));
        Course angular = courseRepository.save(new Course("Angular Full Stack", 3));

        Student s1 = new Student("Aarav Sharma", "aarav@example.com", 92.5,
                new Address("101 MG Road", "Hyderabad", "Telangana", "500001"), cse);
        s1.setCourses(Set.of(springBoot, dataStructures));

        Student s2 = new Student("Priya Nair", "priya@example.com", 88.0,
                new Address("22 Indiranagar", "Bengaluru", "Karnataka", "560038"), cse);
        s2.setCourses(Set.of(springBoot, cloudComputing));

        Student s3 = new Student("Rohan Verma", "rohan@example.com", 76.5,
                new Address("45 Jubilee Hills", "Hyderabad", "Telangana", "500033"), ece);
        s3.setCourses(Set.of(dataStructures));

        Student s4 = new Student("Sneha Reddy", "sneha@example.com", 95.0,
                new Address("88 Banjara Hills", "Hyderabad", "Telangana", "500034"), cse);
        s4.setCourses(Set.of(springBoot, dataStructures, cloudComputing));

        Student s5 = new Student("Karthik Rao", "karthik@example.com", 81.0,
                new Address("12 Anna Nagar", "Chennai", "Tamil Nadu", "600040"), it);
        s5.setCourses(Set.of(angular, springBoot));

        Student s6 = new Student("Ananya Gupta", "ananya@example.com", 69.5,
                new Address("77 Koregaon Park", "Pune", "Maharashtra", "411001"), ece);
        s6.setCourses(Set.of(cloudComputing));

        Student s7 = new Student("Vikram Joshi", "vikram@example.com", 89.5,
                new Address("33 Whitefield", "Bengaluru", "Karnataka", "560066"), it);
        s7.setCourses(Set.of(angular, dataStructures));

        Student s8 = new Student("Meera Iyer", "meera@example.com", 91.0,
                new Address("19 T Nagar", "Chennai", "Tamil Nadu", "600017"), cse);
        s8.setCourses(Set.of(springBoot, angular));

        studentRepository.saveAll(List.of(s1, s2, s3, s4, s5, s6, s7, s8));
    }
}
