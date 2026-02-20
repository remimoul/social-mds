package com.mds.social.controller;

import com.mds.social.model.Post;
import com.mds.social.model.User;
import com.mds.social.repository.UserRepository;
import com.mds.social.service.ProfileService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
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

    @GetMapping("/{id}")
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
    public ResponseEntity<List<Post>> getProfilePosts(@PathVariable UUID id) {
        return ResponseEntity.ok(profileService.getUserPosts(id));
    }
}
