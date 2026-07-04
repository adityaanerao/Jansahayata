

// UserNotFoundException.java
package com.example.janshayata.exception;

public class UserNotFoundException extends RuntimeException {
    public UserNotFoundException(String message) {
        super(message);
    }
}