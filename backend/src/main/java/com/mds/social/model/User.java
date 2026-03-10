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
@Table(name = "users")
@Schema(description = "Représente un utilisateur du réseau MyDigitalScoop")
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @Schema(description = "Identifiant unique (UUID)", example = "550e8400-e29b-41d4-a716-446655440000")
    private UUID id;

    @Column(unique = true, nullable = false)
    @Schema(description = "Email académique de l'utilisateur", example = "etudiant@my-digital-school.org")
    private String email;

    @Column(nullable = false)
    @Schema(description = "Nom d'affichage complet", example = "John Doe")
    private String displayName;

    @Column(unique = true)
    @Schema(description = "Nom d'utilisateur unique précédé d'un @", example = "@jdoe")
    private String handle;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    @Schema(description = "Rôle technique pour les permissions", example = "SIMPLE")
    private Role role;

    @Schema(description = "Intitulé du rôle affiché (ex: B3 Digital, Intervenant)", example = "B3 Digital")
    private String roleDisplay;

    @Schema(description = "Campus d'appartenance", example = "MDS Paris")
    private String campus;

    @Column(columnDefinition = "TEXT")
    @Schema(description = "Bio ou description du profil")
    private String bio;

    @Schema(description = "URL de l'image de profil", example = "https://ui-avatars.com/api/?name=John+Doe")
    private String avatarUrl;

    @Schema(description = "Compteur de vues du profil")
    private Long viewCount = 0L;

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    @Schema(description = "Date de création du compte")
    private LocalDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at")
    @Schema(description = "Date de dernière mise à jour du compte")
    private LocalDateTime updatedAt;

    @ManyToMany(fetch = FetchType.LAZY)
    @JoinTable(
        name = "user_badges",
        joinColumns = @JoinColumn(name = "user_id"),
        inverseJoinColumns = @JoinColumn(name = "badge_id")
    )
    @Schema(description = "Liste des badges obtenus")
    private Set<Badge> badges = new HashSet<>();

    public User() {}

    public User(UUID id, String email, String displayName, String handle, Role role, String roleDisplay, String campus, String bio, String avatarUrl, Long viewCount) {
        this.id = id;
        this.email = email;
        this.displayName = displayName;
        this.handle = handle;
        this.role = role;
        this.roleDisplay = roleDisplay;
        this.campus = campus;
        this.bio = bio;
        this.avatarUrl = avatarUrl;
        this.viewCount = viewCount != null ? viewCount : 0L;
    }

    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getDisplayName() { return displayName; }
    public void setDisplayName(String displayName) { this.displayName = displayName; }
    public String getHandle() { return handle; }
    public void setHandle(String handle) { this.handle = handle; }
    public Role getRole() { return role; }
    public void setRole(Role role) { this.role = role; }
    public String getRoleDisplay() { return roleDisplay; }
    public void setRoleDisplay(String roleDisplay) { this.roleDisplay = roleDisplay; }
    public String getCampus() { return campus; }
    public void setCampus(String campus) { this.campus = campus; }
    public String getBio() { return bio; }
    public void setBio(String bio) { this.bio = bio; }
    public String getAvatarUrl() { return avatarUrl; }
    public void setAvatarUrl(String avatarUrl) { this.avatarUrl = avatarUrl; }
    public Long getViewCount() { return viewCount; }
    public void setViewCount(Long viewCount) { this.viewCount = viewCount; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public Set<Badge> getBadges() { return badges; }
    public void setBadges(Set<Badge> badges) { this.badges = badges; }

    public void addBadge(Badge badge) {
        if (this.badges == null) this.badges = new HashSet<>();
        this.badges.add(badge);
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        User user = (User) o;
        return id != null && id.equals(user.id);
    }

    @Override
    public int hashCode() {
        return getClass().hashCode();
    }

    public static UserBuilder builder() {
        return new UserBuilder();
    }

    public static class UserBuilder {
        private UUID id;
        private String email;
        private String displayName;
        private String handle;
        private Role role;
        private String roleDisplay;
        private String campus;
        private String bio;
        private String avatarUrl;
        private Long viewCount = 0L;

        public UserBuilder id(UUID id) { this.id = id; return this; }
        public UserBuilder email(String email) { this.email = email; return this; }
        public UserBuilder displayName(String displayName) { this.displayName = displayName; return this; }
        public UserBuilder handle(String handle) { this.handle = handle; return this; }
        public UserBuilder role(Role role) { this.role = role; return this; }
        public UserBuilder roleDisplay(String roleDisplay) { this.roleDisplay = roleDisplay; return this; }
        public UserBuilder campus(String campus) { this.campus = campus; return this; }
        public UserBuilder bio(String bio) { this.bio = bio; return this; }
        public UserBuilder avatarUrl(String avatarUrl) { this.avatarUrl = avatarUrl; return this; }
        public UserBuilder viewCount(Long viewCount) { this.viewCount = viewCount; return this; }

        public User build() {
            return new User(id, email, displayName, handle, role, roleDisplay, campus, bio, avatarUrl, viewCount);
        }
    }
}
