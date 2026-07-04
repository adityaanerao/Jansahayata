package com.example.janshayata.repository;

import com.example.janshayata.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
     Optional<User> findByEmail(String email);

    static User findByUser(User user) {
        return user;
    }

    boolean existsByEmail(String email);

}
