package com.mds.social.controller;

import com.mds.social.model.User;
import com.mds.social.repository.UserRepository;
import com.mds.social.service.ProfileService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/users")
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
                request.getAvatarUrl()
        );

        return ResponseEntity.ok(updatedUser);
    }

    public static class UpdateUserRequest {
        private String displayName;
        private String bio;
        private String avatarUrl;

        public UpdateUserRequest() {}

        public String getDisplayName() { return displayName; }
        public void setDisplayName(String displayName) { this.displayName = displayName; }
        public String getBio() { return bio; }
        public void setBio(String bio) { this.bio = bio; }
        public String getAvatarUrl() { return avatarUrl; }
        public void setAvatarUrl(String avatarUrl) { this.avatarUrl = avatarUrl; }
    }
}
