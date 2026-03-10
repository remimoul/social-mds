package com.mds.social.dto;

import com.mds.social.model.User;
import io.swagger.v3.oas.annotations.media.Schema;

@Schema(description = "Réponse après vérification du MagicLink")
public class AuthResponse {

    @Schema(description = "Jeton JWT à utiliser pour les requêtes authentifiées", example = "eyJhbGciOiJIUzI1NiJ9...")
    private String token;

    @Schema(description = "Informations sur l'utilisateur connecté")
    private User user;

    public AuthResponse() {}

    public AuthResponse(String token, User user) {
        this.token = token;
        this.user = user;
    }

    public String getToken() { return token; }
    public void setToken(String token) { this.token = token; }
    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }
}
