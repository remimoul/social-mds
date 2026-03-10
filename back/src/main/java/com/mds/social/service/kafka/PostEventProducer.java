package com.mds.social.service.kafka;

import com.mds.social.dto.events.PostCreatedEvent;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;

@Service
public class PostEventProducer {

    private static final Logger logger = LoggerFactory.getLogger(PostEventProducer.class);
    private static final String TOPIC = "posts";

    private final KafkaTemplate<String, PostCreatedEvent> kafkaTemplate;

    public PostEventProducer(KafkaTemplate<String, PostCreatedEvent> kafkaTemplate) {
        this.kafkaTemplate = kafkaTemplate;
    }

    public void publishPostCreated(PostCreatedEvent event) {
        try {
            logger.info("Publishing PostCreatedEvent to Kafka topic '{}' for post ID: {}", TOPIC, event.postId());
            kafkaTemplate.send(TOPIC, event.postId().toString(), event);
        } catch (Exception e) {
            logger.error("Failed to send event to Kafka for post {}: {}. The post will remain in PENDING status.", 
                         event.postId(), e.getMessage());
            // We don't rethrow to avoid rolling back the database transaction
        }
    }
}
