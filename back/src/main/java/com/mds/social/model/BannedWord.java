package com.mds.social.model;

import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "banned_words")
public class BannedWord {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(unique = true, nullable = false)
    private String word;

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    public BannedWord() {}

    public BannedWord(UUID id, String word) {
        this.id = id;
        this.word = word;
    }

    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }
    public String getWord() { return word; }
    public void setWord(String word) { this.word = word; }
    public LocalDateTime getCreatedAt() { return createdAt; }

    public static BannedWordBuilder builder() {
        return new BannedWordBuilder();
    }

    public static class BannedWordBuilder {
        private UUID id;
        private String word;

        public BannedWordBuilder id(UUID id) { this.id = id; return this; }
        public BannedWordBuilder word(String word) { this.word = word; return this; }

        public BannedWord build() {
            return new BannedWord(id, word);
        }
    }
}
