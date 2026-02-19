package com.mds.social.controller;

import com.mds.social.model.User;
import com.mds.social.repository.UserRepository;
import com.mds.social.service.ProfileService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/profiles")
public class ProfileController {

    private final ProfileService profileService;
    private final UserRepository userRepository;

    public ProfileController(ProfileService profileService, UserRepository userRepository) {
        this.profileService = profileService;
        this.userRepository = userRepository;
    }

    /**
     * Gets a user's public profile (Issue #18).
     * @param id The ID of the user.
     * @param jwt The authenticated user (viewer).
     * @return Public user profile.
     */
    @GetMapping("/{id}")
    public ResponseEntity<User> getProfile(@PathVariable UUID id,
                                         @AuthenticationPrincipal Jwt jwt) {
        UUID viewerId = null;
        if (jwt != null) {
            String email = jwt.getClaimAsString("email");
            viewerId = userRepository.findByEmail(email).map(User::getId).orElse(null);
        }

        try {
            User profile = profileService.getPublicProfile(id, viewerId);
            return ResponseEntity.ok(profile);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.notFound().build();
        }
    }
}
