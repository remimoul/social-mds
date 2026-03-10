package com.mds.social.service.kafka;

import com.mds.social.dto.events.PostCreatedEvent;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Service;

@Service
public class StatsConsumer {

    private static final Logger logger = LoggerFactory.getLogger(StatsConsumer.class);

    @KafkaListener(topics = "posts", groupId = "social-mds-stats")
    public void consumePostCreated(PostCreatedEvent event) {
        logger.info("StatsConsumer: Received event for post {}. Incrementing analytics counters...", event.postId());
        
        // Logic to update real-time trending topics or user engagement metrics
        // For now, we just simulate the analytical processing
        analyzeKeywords(event.content());
    }

    private void analyzeKeywords(String content) {
        // Simulation of real-time keyword extraction and frequency update
        logger.debug("StatsConsumer: Analyzing content for trends: {}", content);
    }
}
