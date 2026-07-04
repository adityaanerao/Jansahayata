package com.example.janshayata.service;

import com.example.janshayata.model.User;
import com.example.janshayata.model.UserProfile;
import com.example.janshayata.repository.UserRepository;
import com.example.janshayata.repository.UserProfileRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class UserProfileService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private UserProfileRepository userProfileRepository;

    public UserProfile getProfileByEmail(String email) {
        UserProfile userProfile = userProfileRepository.findByEmail(email);
        if(userProfile == null){
            new RuntimeException("User not found with email: " + email);
        }
        return userProfile;
    }

    public void saveOrUpdate(UserProfile profile) {
        save(profile);
    }

    public void save(UserProfile profile) {
        UserProfile existingProfile = userProfileRepository.findByEmail(profile.getEmail());

        if (existingProfile != null) {
            // Update existing profile fields
            existingProfile.setFullName(profile.getFullName());
            existingProfile.setMobile(profile.getMobile());
            existingProfile.setAddress(profile.getAddress());
//            existingProfile.setCity(profile.getCity());
//            existingProfile.setState(profile.getState());
//            existingProfile.setPincode(profile.getPincode());
            existingProfile.setDob(profile.getDob());
            existingProfile.setGender(profile.getGender());
//            existingProfile.setCategory(profile.getCategory());
//            existingProfile.setMaritalStatus(profile.getMaritalStatus());
//            existingProfile.setDisabilityStatus(profile.getDisabilityStatus());
//            existingProfile.setReligion(profile.getReligion());
            existingProfile.setAadhaar(profile.getAadhaar());
//            existingProfile.setPanNumber(profile.getPanNumber());

            userProfileRepository.save(existingProfile);
        } else {
            userProfileRepository.save(profile);
        }
    }
}
