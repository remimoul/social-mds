package com.mds.social.controller;

import com.mds.social.dto.AdminStatsResponse;
import com.mds.social.model.AuthorizedEmail;
import com.mds.social.model.BannedWord;
import com.mds.social.model.Post;
import com.mds.social.model.PostStatus;
import com.mds.social.repository.BannedWordRepository;
import com.mds.social.repository.PostRepository;
import com.mds.social.service.MailingListService;
import com.mds.social.service.StatsService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.ArraySchema;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
@Tag(name = "Administration & Modération", description = "Endpoints réservés à Alain et aux gestionnaires (requiert le rôle ADMIN)")
public class AdminController {

    private final MailingListService mailingListService;
    private final BannedWordRepository bannedWordRepository;
    private final PostRepository postRepository;
    private final StatsService statsService;

    public AdminController(MailingListService mailingListService, 
                           BannedWordRepository bannedWordRepository, 
                           PostRepository postRepository, 
                           StatsService statsService) {
        this.mailingListService = mailingListService;
        this.bannedWordRepository = bannedWordRepository;
        this.postRepository = postRepository;
        this.statsService = statsService;
    }

    // --- Mailing List Management ---
    @PostMapping("/mailing-list")
    @Operation(summary = "Autoriser un email", description = "Ajoute une adresse email à la liste blanche MDS.")
    @ApiResponse(responseCode = "200", description = "Email autorisé avec succès")
    public AuthorizedEmail addAuthorizedEmail(@Parameter(description = "Email à autoriser", example = "nouvel.etudiant@my-digital-school.org") @RequestParam String email, 
                                            @Parameter(description = "Donner le statut VIP (intervenant/gestionnaire)") @RequestParam(defaultValue = "false") boolean isVip,
                                            @Parameter(description = "Donner les droits d'administration") @RequestParam(defaultValue = "false") boolean isAdmin) {
        return mailingListService.authorizeEmail(email, isVip, isAdmin);
    }

    // --- Banned Words Management ---
    @PostMapping("/banned-words")
    @Operation(summary = "Bannir un mot", description = "Ajoute un mot à la liste noire pour la modération automatique.")
    public BannedWord addBannedWord(@Parameter(description = "Mot ou expression à bannir") @RequestParam String word) {
        return bannedWordRepository.save(BannedWord.builder().word(word.toLowerCase()).build());
    }

    @GetMapping("/banned-words")
    @Operation(summary = "Liste des mots bannis", description = "Retourne tous les mots actuellement filtrés par l'IA.")
    public List<BannedWord> getBannedWords() {
        return bannedWordRepository.findAll();
    }

    // --- Moderation Hub ---
    @GetMapping("/moderation/pending")
    @Operation(summary = "Scoops en attente", description = "Liste tous les scoops signalés par l'IA en attente de validation humaine.")
    @ApiResponse(responseCode = "200", description = "Liste récupérée", content = @Content(array = @ArraySchema(schema = @Schema(implementation = Post.class))))
    public List<Post> getPendingPosts() {
        return postRepository.findAllByStatusOrderByCreatedAtDesc(PostStatus.PENDING_MODERATION);
    }

    @PatchMapping("/moderation/posts/{id}")
    @Operation(summary = "Modérer un scoop", description = "Change le statut d'un scoop (APPROVE, REJECT, etc.).")
    public ResponseEntity<Post> updatePostStatus(@PathVariable UUID id, @Parameter(description = "Nouveau statut à appliquer") @RequestParam PostStatus status) {
        return postRepository.findById(id)
                .map(post -> {
                    post.setStatus(status);
                    return ResponseEntity.ok(postRepository.save(post));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    // --- Analytics ---
    @GetMapping("/stats")
    @Operation(summary = "Statistiques plateforme", description = "Retourne les indicateurs de performance et d'engagement de MyDigitalScoop.")
    @ApiResponse(responseCode = "200", description = "Statistiques récupérées", content = @Content(schema = @Schema(implementation = AdminStatsResponse.class)))
    public ResponseEntity<AdminStatsResponse> getPlatformStats() {
        // En conditions réelles, on utiliserait le service de stats pour construire ce DTO complet.
        // Ici on simplifie pour correspondre à l'implémentation actuelle.
        AdminStatsResponse response = AdminStatsResponse.builder()
                .totalPosts(postRepository.count())
                .flaggedRatio(postRepository.count() > 0 ? (double) postRepository.findAllByStatusOrderByCreatedAtDesc(PostStatus.PENDING_MODERATION).size() / postRepository.count() : 0)
                .build();
        return ResponseEntity.ok(response);
    }
}
