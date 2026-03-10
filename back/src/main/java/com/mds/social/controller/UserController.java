package com.mds.social.controller;

import com.mds.social.dto.UpdateUserRequest;
import com.mds.social.model.User;
import com.mds.social.repository.UserRepository;
import com.mds.social.service.ProfileService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/users")
@Tag(name = "Utilisateurs", description = "Gestion du profil de l'utilisateur connecté")
public class UserController {

    private final UserRepository userRepository;
    private final ProfileService profileService;

    public UserController(UserRepository userRepository, ProfileService profileService) {
        this.userRepository = userRepository;
        this.profileService = profileService;
    }

    /**
     * Gets the current authenticated user's details.
     */
    @GetMapping("/me")
    @Operation(summary = "Mon profil", description = "Retourne les informations complètes de l'utilisateur actuellement connecté.")
    @ApiResponse(responseCode = "200", description = "Utilisateur récupéré", content = @Content(schema = @Schema(implementation = User.class)))
    @ApiResponse(responseCode = "401", description = "Non authentifié")
    public ResponseEntity<User> getMe(@AuthenticationPrincipal Jwt jwt) {
        String email = jwt.getClaimAsString("email");
        return userRepository.findByEmail(email)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.status(HttpStatus.UNAUTHORIZED).build());
    }

    /**
     * Updates the current authenticated user's profile (Issue #19).
     */
    @PatchMapping("/me")
    @Operation(
        summary = "Mettre à jour mon profil", 
        description = "Modifie les informations de l'utilisateur connecté.",
        requestBody = @io.swagger.v3.oas.annotations.parameters.RequestBody(
            description = "Nouvelles données du profil",
            required = true,
            content = @Content(schema = @Schema(implementation = UpdateUserRequest.class))
        )
    )
    @ApiResponse(responseCode = "200", description = "Profil mis à jour", content = @Content(schema = @Schema(implementation = User.class)))
    @ApiResponse(responseCode = "401", description = "Non authentifié")
    public ResponseEntity<User> updateMe(@AuthenticationPrincipal Jwt jwt,
                                       @RequestBody UpdateUserRequest request) {
        String email = jwt.getClaimAsString("email");
        Optional<User> userOptional = userRepository.findByEmail(email);

        if (userOptional.isEmpty()) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        User updatedUser = profileService.updateProfile(
                userOptional.get(),
                request.getDisplayName(),
                request.getBio(),
                request.getAvatarUrl(),
                request.getHandle(),
                request.getCampus(),
                null // roleDisplay is usually managed by admin or inferred
        );

        return ResponseEntity.ok(updatedUser);
    }
}
