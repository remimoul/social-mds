package com.mds.social.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

@Schema(description = "Requête pour l'envoi d'un message dans une conversation")
public class MessageRequestDTO {

    @NotBlank(message = "Le contenu du message ne peut pas être vide")
    @Size(max = 2000, message = "Le message est trop long (max 2000 caractères)")
    @Schema(description = "Contenu textuel du message", example = "Salut, tu as fini le TP de Spring Boot ?")
    private String content;

    public MessageRequestDTO() {}

    public MessageRequestDTO(String content) {
        this.content = content;
    }

    public String getContent() { return content; }
    public void setContent(String content) { this.content = content; }
}
