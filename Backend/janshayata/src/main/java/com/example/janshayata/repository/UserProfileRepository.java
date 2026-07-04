package com.example.janshayata.repository;

import com.example.janshayata.model.User;
import com.example.janshayata.model.UserProfile;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserProfileRepository extends JpaRepository<UserProfile, Long> {
    Optional<UserProfile> findByEmailIgnoreCase(String email);
    UserProfile findByEmail(String email);

}
