package com.example.janshayata.controller;

import com.example.janshayata.model.User;
import com.example.janshayata.model.UserProfile;
import com.example.janshayata.repository.UserRepository;
import com.example.janshayata.service.UserProfileService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Profile;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.*;
import java.time.LocalDate;
import java.util.HashMap;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;
@CrossOrigin(origins ="http://localhost:8080")
@RestController
@RequestMapping("/api/profile")
public class UserProfileController {

    @Autowired
    private UserRepository userRepository;
    @Autowired
    private UserProfileService userProfileService;

    @PostMapping("/api/profile/update")
    public ResponseEntity<?> updateProfile(
            @RequestParam("userEmail") String userEmail,
            @RequestParam("fullName") String fullName,
            @RequestParam("dob") @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate dob,
            @RequestParam("gender") String gender,
            @RequestParam("mobile") String mobile,
            @RequestParam("email") String email,
            @RequestParam("address") String address,
            @RequestParam(value = "profilePic", required = false) MultipartFile profilePic) {

        Optional<User> userOpt = userRepository.findByEmail(userEmail);
        if (userOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("User not found.");
        }

        User user = userOpt.get();
        user.setUsername(fullName);
        user.setDob(LocalDate.parse(dob.toString()));  // ✅ This should now work
        user.setPhoneNumber(mobile);
        user.setEmail(email); // optionally validate email change

        // ⚠️ gender and address must be part of User or UserProfile
        // You need to add these in the User entity

        // Handle file upload
        if (profilePic != null && !profilePic.isEmpty()) {
            try {
                String fileName = UUID.randomUUID() + "_" + profilePic.getOriginalFilename();
                Path uploadPath = Paths.get("uploads/");
                Files.createDirectories(uploadPath);
                Path filePath = uploadPath.resolve(fileName);
                Files.write(filePath, profilePic.getBytes());

                // Add path saving logic to user entity if needed
                // user.setProfilePicPath(fileName);

            } catch (IOException e) {
                return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Error uploading file.");
            }
        }

        userRepository.save(user);
        return ResponseEntity.ok("Profile updated successfully.");

    }

    @GetMapping("/{email}")
    public ResponseEntity<?> getUserProfile(@PathVariable String email) {
        Optional<User> userOpt = userRepository.findByEmail(email);
        if (userOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("User not found.");
        }

        UserProfile userProfile = userProfileService.getProfileByEmail(email);
        if (userProfile == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("User profile not found.");
        }

        // Optionally combine both into a response
        Map<String, Object> response = new HashMap<>();
        response.put("user", userOpt.get());
        response.put("profile", userProfile);

        return ResponseEntity.ok(response);
    }


    @PostMapping("/update")
    public ResponseEntity<String> updateProfile(@ModelAttribute UserProfile profile) {
        userProfileService.saveOrUpdate(profile);
        return ResponseEntity.ok("Profile updated successfully!");
    }

}
