package com.mds.social.service;

import com.mds.social.model.Post;
import com.mds.social.model.User;
import com.mds.social.repository.PostRepository;
import com.mds.social.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class PostService {
    private final PostRepository postRepository;
    private final UserRepository userRepository;

    public List<Post> getMyPosts(UUID userId) {
        return postRepository.findAllByAuthorIdOrderByCreatedAtDesc(userId);
    }

    public Post savePost(Post post, UUID userId) {
        User author = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        post.setAuthor(author);
        return postRepository.save(post);
    }

    public void deletePost(UUID postId) {
        postRepository.deleteById(postId);
    }
}
