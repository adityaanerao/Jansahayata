package com.example.janshayata.controller;

import com.example.janshayata.dto.AuthResponse;
import com.example.janshayata.dto.LoginRequest;
import com.example.janshayata.dto.UserRegistrationDto;
import com.example.janshayata.exception.EmailAlreadyExistsException;
import com.example.janshayata.exception.InvalidCredentialsException;
import com.example.janshayata.exception.UserNotFoundException;
import com.example.janshayata.model.User;
import com.example.janshayata.model.UserProfile;
import com.example.janshayata.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5500")
public class UserController {

    private final UserService userService;

    @Autowired
    public UserController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping("/users/register") // Different path
    public ResponseEntity<?> registerUser(@RequestBody UserRegistrationDto registrationDto) {
        try {
            // Convert DTO to User entity
            User user = new User();
            user.setEmail(registrationDto.getEmail());
            user.setPassword(registrationDto.getPassword());
            user.setFullName(registrationDto.getFullName());
            user.setPhoneNumber(registrationDto.getPhoneNumber());

            // Register user
            User registeredUser = userService.registerUser(user);

            // Generate token (if using JWT)
            // String token = jwtTokenUtil.generateToken(registeredUser.getEmail());

            return ResponseEntity.ok(new AuthResponse(/*token*/ null, "Registration successful"));
        } catch (EmailAlreadyExistsException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body("Registration failed: " + e.getMessage());
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> authenticateUser(@RequestBody LoginRequest loginRequest) {
        try {
            User user = userService.authenticate(loginRequest.getEmail(), loginRequest.getPassword());

            // Generate token (if using JWT)
            // String token = jwtTokenUtil.generateToken(user.getEmail());

            return ResponseEntity.ok(new AuthResponse(/*token*/ null, "Login successful"));
        } catch (UserNotFoundException | InvalidCredentialsException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body("Login failed: " + e.getMessage());
        }
    }

    @GetMapping("/profile/{email}")
    public ResponseEntity<?> getUserProfile(@PathVariable String email) {
        try {
            UserProfile profile = userService.getProfileByEmail(email);
            return ResponseEntity.ok(profile);
        } catch (UserNotFoundException e) {
            return ResponseEntity.notFound().build();
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body("Error fetching profile: " + e.getMessage());
        }
    }
}