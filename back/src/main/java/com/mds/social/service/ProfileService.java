package com.mds.social.service;

import com.mds.social.model.Badge;
import com.mds.social.model.Post;
import com.mds.social.model.PostStatus;
import com.mds.social.model.User;
import com.mds.social.repository.BadgeRepository;
import com.mds.social.repository.PostRepository;
import com.mds.social.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
public class ProfileService {

    private final UserRepository userRepository;
    private final BadgeRepository badgeRepository;
    private final PostRepository postRepository;

    public ProfileService(UserRepository userRepository, BadgeRepository badgeRepository, PostRepository postRepository) {
        this.userRepository = userRepository;
        this.badgeRepository = badgeRepository;
        this.postRepository = postRepository;
    }

    /**
     * Gets a user's public profile and increments view count.
     * @param userId The ID of the user whose profile is being viewed.
     * @param viewerId The ID of the user viewing the profile (to avoid self-view increment).
     * @return The user object.
     */
    @Transactional
    public User getPublicProfile(UUID userId, UUID viewerId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));

        if (viewerId == null || !userId.equals(viewerId)) {
            user.setViewCount(user.getViewCount() + 1);
            userRepository.save(user);
        }

        return user;
    }

    /**
     * Gets all visible posts from a user.
     */
    public List<Post> getUserPosts(UUID userId) {
        return postRepository.findByAuthorIdAndStatusOrderByCreatedAtDesc(userId, PostStatus.VISIBLE);
    }

    /**
     * Awards a badge to a user.
     * @param userId User to award.
     * @param badgeName Badge to award.
     */
    @Transactional
    public void awardBadge(UUID userId, String badgeName) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));
        
        Badge badge = badgeRepository.findByName(badgeName)
                .orElseThrow(() -> new IllegalArgumentException("Badge not found"));

        user.addBadge(badge);
        userRepository.save(user);
    }

    /**
     * Updates user details (Issue #19).
     * @param user The user to update.
     * @param displayName New display name.
     * @param bio New bio.
     * @param avatarUrl New avatar URL.
     * @param handle New handle.
     * @param campus New campus.
     * @param roleDisplay New display role.
     * @return Updated user.
     */
    @Transactional
    public User updateProfile(User user, String displayName, String bio, String avatarUrl, String handle, String campus, String roleDisplay) {
        if (displayName != null && !displayName.isBlank()) {
            user.setDisplayName(displayName);
        }
        if (bio != null) {
            user.setBio(bio);
        }
        if (avatarUrl != null) {
            user.setAvatarUrl(avatarUrl);
        }
        if (handle != null && !handle.isBlank()) {
            user.setHandle(handle.startsWith("@") ? handle : "@" + handle);
        }
        if (campus != null) {
            user.setCampus(campus);
        }
        if (roleDisplay != null) {
            user.setRoleDisplay(roleDisplay);
        }
        return userRepository.save(user);
    }
}
