package com.mds.social.model;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.Set;
import java.util.UUID;

@Entity
@Table(name = "conversations")
@Schema(description = "Représente une discussion entre plusieurs utilisateurs")
public class Conversation {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @Schema(description = "ID unique de la conversation")
    private UUID id;

    @ManyToMany
    @JoinTable(
        name = "conversation_participants",
        joinColumns = @JoinColumn(name = "conversation_id"),
        inverseJoinColumns = @JoinColumn(name = "user_id")
    )
    @Schema(description = "Liste des participants à la discussion")
    private Set<User> participants = new HashSet<>();

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    @Schema(description = "Date de début de la conversation")
    private LocalDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at")
    @Schema(description = "Date du dernier message envoyé")
    private LocalDateTime updatedAt;

    public Conversation() {}

    public Conversation(UUID id, Set<User> participants) {
        this.id = id;
        this.participants = participants != null ? participants : new HashSet<>();
    }

    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }
    public Set<User> getParticipants() { return participants; }
    public void setParticipants(Set<User> participants) { this.participants = participants; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }

    public void addParticipant(User user) {
        if (this.participants == null) this.participants = new HashSet<>();
        this.participants.add(user);
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        Conversation that = (Conversation) o;
        return id != null && id.equals(that.id);
    }

    @Override
    public int hashCode() {
        return getClass().hashCode();
    }

    public static ConversationBuilder builder() {
        return new ConversationBuilder();
    }

    public static class ConversationBuilder {
        private UUID id;
        private Set<User> participants = new HashSet<>();

        public ConversationBuilder id(UUID id) { this.id = id; return this; }
        public ConversationBuilder participants(Set<User> participants) { this.participants = participants; return this; }

        public Conversation build() {
            return new Conversation(id, participants);
        }
    }
}
