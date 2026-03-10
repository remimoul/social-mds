package com.mds.social.controller;

import com.mds.social.model.Conversation;
import com.mds.social.model.Message;
import com.mds.social.model.User;
import com.mds.social.repository.UserRepository;
import com.mds.social.service.MessageService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.ArraySchema;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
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
                                                              @AuthenticationPrincipal Jwt jwt) {
        String email = jwt.getClaimAsString("email");
        User currentUser = userRepository.findByEmail(email)
                .orElseThrow(() -> new IllegalStateException("Current user not found"));
        
        User targetUser = userRepository.findById(userId)
                .orElseThrow(() -> new IllegalArgumentException("Target user not found"));

        return ResponseEntity.ok(messageService.findOrCreateConversation(currentUser, targetUser));
    }
}
