package com.mds.social.repository;

import com.mds.social.model.Post;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

public interface PostRepository extends JpaRepository<Post, UUID> {
    List<Post> findAllByAuthorIdOrderByCreatedAtDesc(UUID authorId);
    List<Post> findAllByStatusAndCreatedAtAfter(Post.PostStatus status, LocalDateTime date);
}
