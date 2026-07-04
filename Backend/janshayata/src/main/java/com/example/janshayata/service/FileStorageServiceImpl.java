package com.example.janshayata.service;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import com.example.janshayata.service.FileStorageService;


import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.UUID;

@Service
public class FileStorageServiceImpl implements FileStorageService {

    @Override
    public String saveFile(MultipartFile file) {
        try {
            // Create upload directory if it doesn't exist
            // you can change this to any absolute path or create config for it
            String uploadDir = "uploads/";
            Files.createDirectories(Paths.get(uploadDir));

            // Generate unique filename
            String filename = UUID.randomUUID() + "_" + file.getOriginalFilename();
            String filePath = uploadDir + filename;

            // Save file to disk
            file.transferTo(new File(filePath));

            return filePath;
        } catch (IOException e) {
            throw new RuntimeException("Failed to store file: " + e.getMessage());
        }
    }
}
