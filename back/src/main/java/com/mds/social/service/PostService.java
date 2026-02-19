package com.mds.social.service;

import com.mds.social.model.Post;
import com.mds.social.repository.PostRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class PostService {
    private final PostRepository postRepository;

    public List<Post> getMyPosts(UUID userId) {
        return postRepository.findAllByAuthorIdOrderByCreatedAtDesc(userId);
    }

    public void deletePost(UUID postId) {
        postRepository.deleteById(postId);
    }
}
