package com.mds.social.controller;

import com.mds.social.dto.PostResponse;
import com.mds.social.model.Post;
import com.mds.social.service.ModerationService;
import com.mds.social.service.PostService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/posts")
@RequiredArgsConstructor
public class PostController {
    private final PostService postService;
    private final ModerationService moderationService;

    @GetMapping("/me")
    public List<PostResponse> getMyPosts(@RequestHeader("X-User-Id") UUID userId) {
        return postService.getMyPosts(userId).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @PostMapping
    public PostResponse createPost(@RequestBody Post post, @RequestHeader("X-User-Id") UUID userId) {
        // Logique de modération automatique avant sauvegarde
        Post.PostStatus status = moderationService.checkContent(post.getContent());
        post.setStatus(status);
        
        return mapToResponse(postService.savePost(post, userId));
    }

    @DeleteMapping("/{postId}")
    public void deletePost(@PathVariable UUID postId) {
        postService.deletePost(postId);
    }

    private PostResponse mapToResponse(Post post) {
        return PostResponse.builder()
                .id(post.getId())
                .content(post.getContent())
                .status(post.getStatus())
                .createdAt(post.getCreatedAt())
                .build();
    }
}
