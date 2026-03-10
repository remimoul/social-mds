package com.mds.social.controller;

import com.mds.social.dto.MessageRequestDTO;
import com.mds.social.model.Conversation;
import com.mds.social.model.Message;
import com.mds.social.model.User;
import com.mds.social.repository.UserRepository;
import com.mds.social.service.MessageService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.ArraySchema;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/conversations")
@Tag(name = "Messagerie", description = "Endpoints pour la gestion des conversations et des messages")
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
    @Operation(summary = "Lister les conversations", description = "Retourne toutes les conversations de l'utilisateur connecté.")
    @ApiResponse(responseCode = "200", description = "Liste des conversations récupérée", 
                content = @Content(array = @ArraySchema(schema = @Schema(implementation = Conversation.class))))
    public ResponseEntity<List<Conversation>> getConversations(@AuthenticationPrincipal String email) {
        return userRepository.findByEmail(email)
                .map(user -> ResponseEntity.ok(messageService.getUserConversations(user.getId())))
                .orElse(ResponseEntity.status(HttpStatus.UNAUTHORIZED).build());
    }

    /**
     * Gets message history for a conversation.
     */
    @GetMapping("/{id}/messages")
    @Operation(summary = "Historique des messages", description = "Retourne les messages d'une conversation spécifique.")
    @ApiResponse(responseCode = "200", description = "Messages récupérés",
                content = @Content(array = @ArraySchema(schema = @Schema(implementation = Message.class))))
    public ResponseEntity<List<Message>> getHistory(@PathVariable UUID id) {
        return ResponseEntity.ok(messageService.getHistory(id));
    }

    /**
     * Starts a new direct conversation with another user.
     */
    @PostMapping("/direct/{userId}")
    @Operation(summary = "Démarrer une conversation", description = "Crée ou récupère une conversation directe avec un autre utilisateur.")
    @ApiResponse(responseCode = "200", description = "Conversation prête", content = @Content(schema = @Schema(implementation = Conversation.class)))
    public ResponseEntity<Conversation> startDirectConversation(@PathVariable UUID userId,
                                                              @AuthenticationPrincipal String email) {
        User currentUser = userRepository.findByEmail(email)
                .orElseThrow(() -> new IllegalStateException("Current user not found"));
        
        User targetUser = userRepository.findById(userId)
                .orElseThrow(() -> new IllegalArgumentException("Target user not found"));

        return ResponseEntity.ok(messageService.findOrCreateConversation(currentUser, targetUser));
    }

    /**
     * Sends a new message in a conversation.
     */
    @PostMapping("/{id}/messages")
    @Operation(
        summary = "Envoyer un message", 
        description = "Envoie un message texte dans une conversation existante. Vérifie l'IP pour les étudiants.",
        requestBody = @io.swagger.v3.oas.annotations.parameters.RequestBody(
            description = "Contenu du message",
            required = true,
            content = @Content(schema = @Schema(implementation = MessageRequestDTO.class))
        )
    )
    @ApiResponse(responseCode = "201", description = "Message envoyé avec succès", content = @Content(schema = @Schema(implementation = Message.class)))
    @ApiResponse(responseCode = "403", description = "Accès refusé (hors WiFi école pour les étudiants)")
    public ResponseEntity<Message> sendMessage(@Parameter(description = "Identifiant unique (UUID) de la conversation", example = "550e8400-e29b-41d4-a716-446655440000") @PathVariable UUID id,
                                             @Valid @RequestBody MessageRequestDTO requestDto,
                                             @AuthenticationPrincipal String email,
                                             HttpServletRequest request) {
        
        User sender = userRepository.findByEmail(email)
                .orElseThrow(() -> new IllegalStateException("Current user not found"));

        String ipAddress = request.getRemoteAddr();
        String xForwardedFor = request.getHeader("X-Forwarded-For");
        if (xForwardedFor != null && !xForwardedFor.isEmpty()) {
            ipAddress = xForwardedFor.split(",")[0].trim();
        }

        try {
            Message savedMessage = messageService.saveMessage(sender, id, requestDto.getContent(), ipAddress);
            return ResponseEntity.status(HttpStatus.CREATED).body(savedMessage);
        } catch (SecurityException e) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }
    }
}
