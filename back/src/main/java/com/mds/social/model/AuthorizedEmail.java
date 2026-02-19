package com.mds.social.model;

import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "authorized_emails")
public class AuthorizedEmail {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(unique = true, nullable = false)
    private String email;

    @Column(nullable = false)
    private boolean isVip = false;

    @Column(nullable = false)
    private boolean isAdmin = false;

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    public AuthorizedEmail() {}

    public AuthorizedEmail(UUID id, String email, boolean isVip, boolean isAdmin) {
        this.id = id;
        this.email = email;
        this.isVip = isVip;
        this.isAdmin = isAdmin;
    }

    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public boolean isVip() { return isVip; }
    public void setVip(boolean isVip) { this.isVip = isVip; }
    public boolean isAdmin() { return isAdmin; }
    public void setAdmin(boolean isAdmin) { this.isAdmin = isAdmin; }
    public LocalDateTime getCreatedAt() { return createdAt; }

    public static AuthorizedEmailBuilder builder() {
        return new AuthorizedEmailBuilder();
    }

    public static class AuthorizedEmailBuilder {
        private UUID id;
        private String email;
        private boolean isVip = false;
        private boolean isAdmin = false;

        public AuthorizedEmailBuilder id(UUID id) { this.id = id; return this; }
        public AuthorizedEmailBuilder email(String email) { this.email = email; return this; }
        public AuthorizedEmailBuilder isVip(boolean isVip) { this.isVip = isVip; return this; }
        public AuthorizedEmailBuilder isAdmin(boolean isAdmin) { this.isAdmin = isAdmin; return this; }

        public AuthorizedEmail build() {
            return new AuthorizedEmail(id, email, isVip, isAdmin);
        }
    }
}
