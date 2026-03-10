package com.mds.social.service;

import com.mds.social.dto.PostRequestDTO;
import com.mds.social.model.Post;
import com.mds.social.model.PostStatus;
import com.mds.social.model.Role;
import com.mds.social.model.User;
import com.mds.social.repository.PostRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
public class PostService {

    private final PostRepository postRepository;
    private final ModerationService moderationService;

    @Value("${mds.wifi.ip.prefix:10.0.}")
    private String mdsWifiIpPrefix;

    public PostService(PostRepository postRepository, ModerationService moderationService) {
        this.postRepository = postRepository;
        this.moderationService = moderationService;
    }

    /**
     * Creates a new post with role-based and location-based restrictions.
     * @param user The user creating the post.
     * @param requestDto The post data (content, image, channel).
     * @param ipAddress The source IP address.
     * @return The created post or exception if unauthorized.
     */
    @Transactional
    public Post createPost(User user, PostRequestDTO requestDto, String ipAddress) {
        // Issue #4: Students (SIMPLE) can only post from school WiFi
        if (user.getRole() == Role.SIMPLE) {
            if (ipAddress == null || !ipAddress.startsWith(mdsWifiIpPrefix)) {
                throw new SecurityException("Students can only post from MyDigitalSchool WiFi.");
            }
        }

        // Issue #5: Modération IA (Content filtering)
        PostStatus status = PostStatus.VISIBLE;
        if (!moderationService.isSafeContent(requestDto.getContent())) {
            status = PostStatus.PENDING_MODERATION;
        }

        Post post = Post.builder()
                .author(user)
                .content(requestDto.getContent())
                .imageUrl(requestDto.getImageUrl())
                .channelId(requestDto.getChannelId())
                .ipAddress(ipAddress)
                .status(status)
                .build();

        return postRepository.save(post);
    }

    /**
     * Gets all visible posts for the global feed.
     * @return List of posts.
     */
    public List<Post> getGlobalFeed() {
        return postRepository.findAllByStatusOrderByCreatedAtDesc(PostStatus.VISIBLE);
    }

    /**
     * Gets all posts by a specific user (Issue #17).
     * @param userId The user's ID.
     * @return List of posts.
     */
    public List<Post> getUserPosts(UUID userId) {
        return postRepository.findByAuthorIdOrderByCreatedAtDesc(userId);
    }
}
