package com.mds.social.repository;

import com.mds.social.model.Message;
import com.mds.social.model.PostStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface MessageRepository extends JpaRepository<Message, UUID> {
    List<Message> findByConversationIdOrderByCreatedAtAsc(UUID conversationId);
    List<Message> findByConversationIdAndStatusOrderByCreatedAtAsc(UUID conversationId, PostStatus status);
}
