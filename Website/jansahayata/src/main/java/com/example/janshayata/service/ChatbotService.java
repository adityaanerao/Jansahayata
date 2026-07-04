package com.example.janshayata.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

@Service
public class ChatbotService {

    @Value("${openai.api.key}")
    private String apiKey;

    public String getChatbotResponse(String query) {
        RestTemplate restTemplate = new RestTemplate();
        String url = "https://api.openai.com/v1/chat/completions";
        // Add headers and request body (simplified example)
        return restTemplate.postForObject(url, query, String.class);
    }
}