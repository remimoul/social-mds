package com.mds.social.model;

import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "posts")
public class Post {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne(optional = false)
    @JoinColumn(name = "user_id", nullable = false)
    private User author;

    @Column(columnDefinition = "TEXT", nullable = false)
    private String content;

    @Column(name = "ip_address")
    private String ipAddress;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private PostStatus status = PostStatus.VISIBLE;

    private Long viewCount = 0L;

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    public Post() {}

    public Post(UUID id, User author, String content, String ipAddress, PostStatus status, Long viewCount) {
        this.id = id;
        this.author = author;
        this.content = content;
        this.ipAddress = ipAddress;
        this.status = status != null ? status : PostStatus.VISIBLE;
        this.viewCount = viewCount != null ? viewCount : 0L;
    }

    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }
    public User getAuthor() { return author; }
    public void setAuthor(User author) { this.author = author; }
    public String getContent() { return content; }
    public void setContent(String content) { this.content = content; }
    public String getIpAddress() { return ipAddress; }
    public void setIpAddress(String ipAddress) { this.ipAddress = ipAddress; }
    public PostStatus getStatus() { return status; }
    public void setStatus(PostStatus status) { this.status = status; }
    public Long getViewCount() { return viewCount; }
    public void setViewCount(Long viewCount) { this.viewCount = viewCount; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }

    public static PostBuilder builder() {
        return new PostBuilder();
    }

    public static class PostBuilder {
        private UUID id;
        private User author;
        private String content;
        private String ipAddress;
        private PostStatus status = PostStatus.VISIBLE;
        private Long viewCount = 0L;

        public PostBuilder id(UUID id) { this.id = id; return this; }
        public PostBuilder author(User author) { this.author = author; return this; }
        public PostBuilder content(String content) { this.content = content; return this; }
        public PostBuilder ipAddress(String ipAddress) { this.ipAddress = ipAddress; return this; }
        public PostBuilder status(PostStatus status) { this.status = status; return this; }
        public PostBuilder viewCount(Long viewCount) { this.viewCount = viewCount; return this; }

        public Post build() {
            return new Post(id, author, content, ipAddress, status, viewCount);
        }
    }
}
