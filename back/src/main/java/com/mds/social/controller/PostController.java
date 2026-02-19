package com.mds.social.controller;

import com.mds.social.dto.PostRequestDTO;
import com.mds.social.model.Post;
import com.mds.social.model.User;
import com.mds.social.service.PostService;
import com.mds.social.service.UserService;
import com.mds.social.repository.PostRepository;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@RestController
@RequestMapping("/api/posts")
public class PostController {

    private final PostService postService;
    private final UserService userService;
    private final PostRepository postRepository;

    public PostController(PostService postService, UserService userService, PostRepository postRepository) {
        this.postService = postService;
        this.userService = userService;
        this.postRepository = postRepository;
    }

    /**
     * Gets a specific post and increments its view count (Issue #18).
     */
    @GetMapping("/{id}")
    public ResponseEntity<Post> getPost(@PathVariable UUID id) {
        return postRepository.findById(id)
                .map(post -> {
                    post.setViewCount(post.getViewCount() + 1);
                    return ResponseEntity.ok(postRepository.save(post));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    /**
     * Creates a new post for the authenticated user.
     * @param requestDto The post content.
     * @param jwt The JWT token from Better Auth.
     * @param request The HTTP request to get the client's IP.
     * @return The created post.
     */
    @PostMapping
    public ResponseEntity<Post> createPost(@Valid @RequestBody PostRequestDTO requestDto,
                                         @AuthenticationPrincipal Jwt jwt,
                                         HttpServletRequest request) {
        String email = jwt.getClaimAsString("email");
        String name = jwt.getClaimAsString("name");

        Optional<User> user = userService.getOrCreateUser(email, name);
        if (user.isEmpty()) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }

        String ipAddress = request.getRemoteAddr();
        // Handle proxy headers if necessary
        String xForwardedFor = request.getHeader("X-Forwarded-For");
        if (xForwardedFor != null && !xForwardedFor.isEmpty()) {
            ipAddress = xForwardedFor.split(",")[0].trim();
        }

        try {
            Post createdPost = postService.createPost(user.get(), requestDto.getContent(), ipAddress);
            return ResponseEntity.status(HttpStatus.CREATED).body(createdPost);
        } catch (SecurityException e) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body(null);
        }
    }

    /**
     * Gets the global feed of visible posts.
     * @return List of posts.
     */
    @GetMapping("/feed")
    public List<Post> getFeed() {
        return postService.getGlobalFeed();
    }
}
