package com.mds.social.model;

import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "badges")
public class Badge {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(unique = true, nullable = false)
    private String name;

    @Column(nullable = false)
    private String description;

    private String iconUrl;

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    public Badge() {}

    public Badge(UUID id, String name, String description, String iconUrl) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.iconUrl = iconUrl;
    }

    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public String getIconUrl() { return iconUrl; }
    public void setIconUrl(String iconUrl) { this.iconUrl = iconUrl; }
    public LocalDateTime getCreatedAt() { return createdAt; }

    public static BadgeBuilder builder() {
        return new BadgeBuilder();
    }

    public static class BadgeBuilder {
        private UUID id;
        private String name;
        private String description;
        private String iconUrl;

        public BadgeBuilder id(UUID id) { this.id = id; return this; }
        public BadgeBuilder name(String name) { this.name = name; return this; }
        public BadgeBuilder description(String description) { this.description = description; return this; }
        public BadgeBuilder iconUrl(String iconUrl) { this.iconUrl = iconUrl; return this; }

        public Badge build() {
            return new Badge(id, name, description, iconUrl);
        }
    }
}
