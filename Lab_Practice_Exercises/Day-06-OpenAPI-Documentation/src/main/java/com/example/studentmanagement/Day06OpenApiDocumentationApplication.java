package com.example.studentmanagement;

import io.swagger.v3.oas.annotations.OpenAPIDefinition;
import io.swagger.v3.oas.annotations.info.Contact;
import io.swagger.v3.oas.annotations.info.Info;
import io.swagger.v3.oas.annotations.info.License;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
@OpenAPIDefinition(
        info = @Info(
                title = "Student Management REST API",
                version = "1.0.0",
                description = "Wipro TalentNext Phase 2 - Day 06 OpenAPI 3 & Swagger UI Documentation",
                contact = @Contact(name = "Basava Sai Teja", email = "teja@example.com"),
                license = @License(name = "Apache 2.0", url = "https://www.apache.org/licenses/LICENSE-2.0")
        )
)
public class Day06OpenApiDocumentationApplication {

    public static void main(String[] args) {
        SpringApplication.run(Day06OpenApiDocumentationApplication.class, args);
    }
}
