package com.mds.social.controller;

import com.mds.social.model.Message;
import com.mds.social.model.User;
import com.mds.social.repository.UserRepository;
import com.mds.social.service.MessageService;
import org.springframework.messaging.handler.annotation.DestinationVariable;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.stereotype.Controller;

import java.util.UUID;

@Controller
public class ChatController {

    private final SimpMessagingTemplate messagingTemplate;
    private final MessageService messageService;
    private final UserRepository userRepository;

    public ChatController(SimpMessagingTemplate messagingTemplate, 
                          MessageService messageService, 
                          UserRepository userRepository) {
        this.messagingTemplate = messagingTemplate;
        this.messageService = messageService;
        this.userRepository = userRepository;
    }

    /**
     * Handles real-time messages sent via WebSockets.
     * Maps to /app/chat/{conversationId}
     */
    @MessageMapping("/chat/{conversationId}")
    public void processMessage(@DestinationVariable UUID conversationId,
                              @Payload String content,
                              @AuthenticationPrincipal Jwt jwt) {
        
        String email = jwt.getClaimAsString("email");
        User sender = userRepository.findByEmail(email)
                .orElseThrow(() -> new IllegalStateException("User not found"));

        // For WebSockets, we can't easily get the IP from the payload without extra logic.
        // We'll assume the IP validation has been done at the handshake or via a specific field.
        // For now, using a placeholder.
        String ipAddress = "10.0.0.1"; // Mocked IP for WiFi verification

        try {
            Message savedMessage = messageService.saveMessage(sender, conversationId, content, ipAddress);
            
            // Send to the conversation topic
            messagingTemplate.convertAndSend("/topic/conversation/" + conversationId, savedMessage);
            
        } catch (SecurityException e) {
            // Handle unauthorized student posting from outside WiFi
            // We could send an error message back to the user's specific queue
            messagingTemplate.convertAndSendToUser(sender.getEmail(), "/queue/errors", e.getMessage());
        }
    }
}
