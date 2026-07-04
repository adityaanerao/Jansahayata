package com.example.janshayata.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Entity
@Table(name = "user_profiles")
public class UserProfile {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String fullName;
    private String dob;
    private String gender;
    private String aadhaar;
    private String mobile;
    private String email;
    private String address;

    @ElementCollection
    private List<String> schemeInterest;

    private String aadhaarDocPath;
    private String incomeCertPath;
    private String propertyDocPath;
    private String profilePicPath;

    @OneToOne
    @JoinColumn(name = "user_id")
    private User user;

    public UserProfile() {}

    // Getters and Setters
    public Long getId() { return id; }

    public void setId(Long id) { this.id = id; }

    public String getFullName() { return fullName; }

    public void setFullName(String fullName) { this.fullName = fullName; }

    public String getDob() { return dob; }

    public void setDob(String dob) { this.dob = dob; }

    public String getGender() { return gender; }

    public void setGender(String gender) { this.gender = gender; }

    public String getAadhaar() { return aadhaar; }

    public void setAadhaar(String aadhaar) { this.aadhaar = aadhaar; }

    public String getMobile() { return mobile; }

    public void setMobile(String mobile) { this.mobile = mobile; }

    public String getEmail() { return email; }

    public void setEmail(String email) { this.email = email; }

    public String getAddress() { return address; }

    public void setAddress(String address) { this.address = address; }

    public List<String> getSchemeInterest() { return schemeInterest; }

    public void setSchemeInterest(List<String> schemeInterest) { this.schemeInterest = schemeInterest; }

    public String getAadhaarDocPath() { return aadhaarDocPath; }

    public void setAadhaarDocPath(String aadhaarDocPath) { this.aadhaarDocPath = aadhaarDocPath; }

    public String getIncomeCertPath() { return incomeCertPath; }

    public void setIncomeCertPath(String incomeCertPath) { this.incomeCertPath = incomeCertPath; }

    public String getPropertyDocPath() { return propertyDocPath; }

    public void setPropertyDocPath(String propertyDocPath) { this.propertyDocPath = propertyDocPath; }

    public String getProfilePicPath() { return profilePicPath; }

    public void setProfilePicPath(String profilePicPath) { this.profilePicPath = profilePicPath; }

    public User getUser() { return user; }

    public void setUser(User user) { this.user = user; }
}
