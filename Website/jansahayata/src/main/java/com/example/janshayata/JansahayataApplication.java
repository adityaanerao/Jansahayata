package com.example.janshayata;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class JansahayataApplication {

    @Autowired  // Constructor-based Dependency Injection   
    public JansahayataApplication() {
    }

    public static void main(String[] args) {
        SpringApplication.run(JansahayataApplication.class, args);
        System.out.println("🚀 Spring Boot Application Started Successfully!");
    }

}