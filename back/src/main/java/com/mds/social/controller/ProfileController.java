package com.mds.social.controller;

import com.mds.social.model.Post;
import com.mds.social.model.User;
import com.mds.social.repository.UserRepository;
import com.mds.social.service.ProfileService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.ArraySchema;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/profiles")
@Tag(name = "Profils", description = "Endpoints pour la consultation des profils utilisateurs")
public class ProfileController {

    private final ProfileService profileService;
    private final UserRepository userRepository;

    public ProfileController(ProfileService profileService, UserRepository userRepository) {
        this.profileService = profileService;
        this.userRepository = userRepository;
    }

    @GetMapping("/{id}")
    @Operation(summary = "Obtenir un profil", description = "Retourne les informations publiques d'un utilisateur.")
    @ApiResponse(responseCode = "200", description = "Profil trouvé", content = @Content(schema = @Schema(implementation = User.class)))
    @ApiResponse(responseCode = "404", description = "Utilisateur non trouvé")
    public ResponseEntity<User> getProfile(@PathVariable UUID id,
                                         @AuthenticationPrincipal String email) {
        UUID viewerId = null;
        if (email != null) {
            viewerId = userRepository.findByEmail(email).map(User::getId).orElse(null);
        }

        try {
            User profile = profileService.getPublicProfile(id, viewerId);
            return ResponseEntity.ok(profile);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @GetMapping("/{id}/posts")
    @Operation(summary = "Scoops d'un utilisateur", description = "Retourne la liste des scoops publiés par un utilisateur spécifique.")
    @ApiResponse(responseCode = "200", description = "Liste des scoops récupérée",
                content = @Content(array = @ArraySchema(schema = @Schema(implementation = Post.class))))
    public ResponseEntity<List<Post>> getProfilePosts(@PathVariable UUID id) {
        return ResponseEntity.ok(profileService.getUserPosts(id));
    }
}
