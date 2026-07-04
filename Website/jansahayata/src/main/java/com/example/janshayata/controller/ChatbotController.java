package com.example.janshayata.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.janshayata.service.ChatbotService;

@RestController
@RequestMapping("/api")
public class ChatbotController {

    @Autowired
    private ChatbotService chatbotService;
    
    @PostMapping("/chat")
    public ChatResponse handleChat(@RequestBody ChatRequest request) {
        String reply = new String();
        return new ChatResponse(reply);
    }
    
    // Inner classes for request/response
    static class ChatRequest {
        private String message;
        
        public String getMessage() {
            return message;
        }
        
        public void setMessage(String message) {
            this.message = message;
        }
    }
    
    static class ChatResponse {
        private String reply;
        
        public ChatResponse(String reply) {
            this.reply = reply;
        }
        
        public String getReply() {
            return reply;
        }
        
        public void setReply(String reply) {
            this.reply = reply;
        }
    }
}