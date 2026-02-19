package com.mds.social.repository;

import com.mds.social.model.Conversation;
import com.mds.social.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface ConversationRepository extends JpaRepository<Conversation, UUID> {
    
    @Query("SELECT c FROM Conversation c JOIN c.participants p WHERE p.id = :userId")
    List<Conversation> findAllByUserId(@Param("userId") UUID userId);

    @Query("SELECT c FROM Conversation c " +
           "WHERE SIZE(c.participants) = 2 " +
           "AND :u1 MEMBER OF c.participants " +
           "AND :u2 MEMBER OF c.participants")
    Optional<Conversation> findDirectConversationBetween(@Param("u1") User u1, @Param("u2") User u2);
}
