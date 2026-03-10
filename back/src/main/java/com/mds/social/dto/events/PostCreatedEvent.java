package com.mds.social.dto.events;

import java.util.UUID;

/**
 * Event published when a new post is created but not yet moderated.
 */
public record PostCreatedEvent(
    UUID postId,
    UUID authorId,
    String content,
    String imageUrl,
    String channelId
) {}
