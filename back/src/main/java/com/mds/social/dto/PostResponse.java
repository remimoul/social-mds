package com.mds.social.dto;

import com.mds.social.model.PostStatus;
import java.time.LocalDateTime;
import java.util.UUID;

public class PostResponse {
    private UUID id;
    private String content;
    private PostStatus status;
    private LocalDateTime createdAt;

    public PostResponse() {}

    public PostResponse(UUID id, String content, PostStatus status, LocalDateTime createdAt) {
        this.id = id;
        this.content = content;
        this.status = status;
        this.createdAt = createdAt;
    }

    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }
    public String getContent() { return content; }
    public void setContent(String content) { this.content = content; }
    public PostStatus getStatus() { return status; }
    public void setStatus(PostStatus status) { this.status = status; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public static PostResponseBuilder builder() {
        return new PostResponseBuilder();
    }

    public static class PostResponseBuilder {
        private UUID id;
        private String content;
        private PostStatus status;
        private LocalDateTime createdAt;

        public PostResponseBuilder id(UUID id) { this.id = id; return this; }
        public PostResponseBuilder content(String content) { this.content = content; return this; }
        public PostResponseBuilder status(PostStatus status) { this.status = status; return this; }
        public PostResponseBuilder createdAt(LocalDateTime createdAt) { this.createdAt = createdAt; return this; }

        public PostResponse build() {
            return new PostResponse(id, content, status, createdAt);
        }
    }
}
