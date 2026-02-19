package com.mds.social.controller;

import com.mds.social.dto.PostResponse;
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

    @GetMapping("/me")
    public List<PostResponse> getMyPosts(@RequestHeader("X-User-Id") UUID userId) {
        return postService.getMyPosts(userId).stream()
                .map(post -> PostResponse.builder()
                        .id(post.getId())
                        .content(post.getContent())
                        .status(post.getStatus())
                        .createdAt(post.getCreatedAt())
                        .build())
                .collect(Collectors.toList());
    }

    @DeleteMapping("/{postId}")
    public void deletePost(@PathVariable UUID postId) {
        postService.deletePost(postId);
    }
}
