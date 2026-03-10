package com.mds.social.service.kafka;

import com.mds.social.dto.events.PostCreatedEvent;
import com.mds.social.model.Post;
import com.mds.social.model.PostStatus;
import com.mds.social.repository.PostRepository;
import com.mds.social.service.ModerationService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ModerationConsumer {

    private static final Logger logger = LoggerFactory.getLogger(ModerationConsumer.class);

    private final PostRepository postRepository;
    private final ModerationService moderationService;

    public ModerationConsumer(PostRepository postRepository, ModerationService moderationService) {
        this.postRepository = postRepository;
        this.moderationService = moderationService;
    }

    @KafkaListener(topics = "posts", groupId = "social-mds-moderation")
    @Transactional
    public void consumePostCreated(PostCreatedEvent event) {
        logger.info("ModerationConsumer: Received post created event for ID: {}", event.postId());

        postRepository.findById(event.postId()).ifPresentOrElse(post -> {
            boolean isSafe = moderationService.isSafeContent(post.getContent());
            
            if (isSafe) {
                logger.info("ModerationConsumer: Post {} is SAFE. Setting status to VISIBLE.", post.getId());
                post.setStatus(PostStatus.VISIBLE);
            } else {
                logger.warn("ModerationConsumer: Post {} is UNSAFE. Content was flagged.", post.getId());
                // Status remains PENDING_MODERATION or could be changed to REJECTED if automatic
                post.setStatus(PostStatus.PENDING_MODERATION);
            }
            
            postRepository.save(post);
        }, () -> {
            logger.error("ModerationConsumer: Post with ID {} not found in database.", event.postId());
        });
    }
}
