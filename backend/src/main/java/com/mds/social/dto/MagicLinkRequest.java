package com.mds.social.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

@Schema(description = "Requête pour demander un lien magique de connexion")
public class MagicLinkRequest {

    @NotBlank(message = "L'email est obligatoire")
    @Email(message = "L'email doit être valide")
    @Schema(description = "Email de l'utilisateur (doit appartenir aux domaines autorisés MDS)", example = "etudiant@my-digital-school.org")
    private String email;

    public MagicLinkRequest() {}

    public MagicLinkRequest(String email) {
        this.email = email;
    }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
}
