package com.mds.social.controller;

import com.mds.social.model.Conversation;
import com.mds.social.model.Message;
import com.mds.social.model.User;
import com.mds.social.repository.UserRepository;
import com.mds.social.service.MessageService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/conversations")
public class ChatRestController {

    private final MessageService messageService;
    private final UserRepository userRepository;

    public ChatRestController(MessageService messageService, UserRepository userRepository) {
        this.messageService = messageService;
        this.userRepository = userRepository;
    }

    /**
     * Gets all conversations for the authenticated user.
     */
    @GetMapping
    public ResponseEntity<List<Conversation>> getConversations(@AuthenticationPrincipal Jwt jwt) {
        String email = jwt.getClaimAsString("email");
        return userRepository.findByEmail(email)
                .map(user -> ResponseEntity.ok(messageService.getUserConversations(user.getId())))
                .orElse(ResponseEntity.status(HttpStatus.UNAUTHORIZED).build());
    }

    /**
     * Gets message history for a conversation.
     */
    @GetMapping("/{id}/messages")
    public ResponseEntity<List<Message>> getHistory(@PathVariable UUID id) {
        return ResponseEntity.ok(messageService.getHistory(id));
    }

    /**
     * Starts a new direct conversation with another user.
     */
    @PostMapping("/direct/{userId}")
    public ResponseEntity<Conversation> startDirectConversation(@PathVariable UUID userId,
                                                              @AuthenticationPrincipal Jwt jwt) {
        String email = jwt.getClaimAsString("email");
        User currentUser = userRepository.findByEmail(email)
                .orElseThrow(() -> new IllegalStateException("Current user not found"));
        
        User targetUser = userRepository.findById(userId)
                .orElseThrow(() -> new IllegalArgumentException("Target user not found"));

        return ResponseEntity.ok(messageService.findOrCreateConversation(currentUser, targetUser));
    }
}
