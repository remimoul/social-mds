package com.mds.social.model;

import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "messages")
public class Message {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne(optional = false)
    @JoinColumn(name = "conversation_id", nullable = false)
    private Conversation conversation;

    @ManyToOne(optional = false)
    @JoinColumn(name = "sender_id", nullable = false)
    private User sender;

    @Column(columnDefinition = "TEXT", nullable = false)
    private String content;

    @Column(name = "ip_address")
    private String ipAddress;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private PostStatus status = PostStatus.VISIBLE;

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    public Message() {}

    public Message(UUID id, Conversation conversation, User sender, String content, String ipAddress, PostStatus status) {
        this.id = id;
        this.conversation = conversation;
        this.sender = sender;
        this.content = content;
        this.ipAddress = ipAddress;
        this.status = status != null ? status : PostStatus.VISIBLE;
    }

    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }
    public Conversation getConversation() { return conversation; }
    public void setConversation(Conversation conversation) { this.conversation = conversation; }
    public User getSender() { return sender; }
    public void setSender(User sender) { this.sender = sender; }
    public String getContent() { return content; }
    public void setContent(String content) { this.content = content; }
    public String getIpAddress() { return ipAddress; }
    public void setIpAddress(String ipAddress) { this.ipAddress = ipAddress; }
    public PostStatus getStatus() { return status; }
    public void setStatus(PostStatus status) { this.status = status; }
    public LocalDateTime getCreatedAt() { return createdAt; }

    public static MessageBuilder builder() {
        return new MessageBuilder();
    }

    public static class MessageBuilder {
        private UUID id;
        private Conversation conversation;
        private User sender;
        private String content;
        private String ipAddress;
        private PostStatus status = PostStatus.VISIBLE;

        public MessageBuilder id(UUID id) { this.id = id; return this; }
        public MessageBuilder conversation(Conversation conversation) { this.conversation = conversation; return this; }
        public MessageBuilder sender(User sender) { this.sender = sender; return this; }
        public MessageBuilder content(String content) { this.content = content; return this; }
        public MessageBuilder ipAddress(String ipAddress) { this.ipAddress = ipAddress; return this; }
        public MessageBuilder status(PostStatus status) { this.status = status; return this; }

        public Message build() {
            return new Message(id, conversation, sender, content, ipAddress, status);
        }
    }
}
