package com.example.janshayata.model;

import jakarta.persistence.*;

import java.util.Date;

@Entity
@Table(name = "user_profiles")
public class UserProfile {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @OneToOne
    @JoinColumn(name = "user_email", referencedColumnName = "email")
    private User user;
    
    private String address;
    private String city;
    private String state;
    private String country;
    private String postalCode;
    private Date dateOfBirth;
    private String gender;
    
    // Getters and Setters
    // Add getters and setters for all fields
}