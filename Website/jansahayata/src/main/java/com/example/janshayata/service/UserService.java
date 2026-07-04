package com.example.janshayata.service;

import com.example.janshayata.dto.UserRegistrationDto;
import com.example.janshayata.model.User;
import com.example.janshayata.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserService(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public User registerUser(UserRegistrationDto registrationDto) {
        User user = new User();
        user.setEmail(registrationDto.getEmail());
        user.setPassword(passwordEncoder.encode(registrationDto.getPassword()));
        user.setUsername(registrationDto.getFullName());
        user.setPhoneNumber(registrationDto.getPhoneNumber());
        return userRepository.save(user);
    }

    public User authenticate(String email, String password) {
        return null;
    }
}