package com.mds.social.repository;

import com.mds.social.model.Post;
import com.mds.social.model.PostStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface PostRepository extends JpaRepository<Post, UUID> {
    List<Post> findByAuthorIdOrderByCreatedAtDesc(UUID authorId);
    List<Post> findByAuthorIdAndStatusOrderByCreatedAtDesc(UUID authorId, PostStatus status);
    List<Post> findAllByStatusOrderByCreatedAtDesc(PostStatus status);
}
