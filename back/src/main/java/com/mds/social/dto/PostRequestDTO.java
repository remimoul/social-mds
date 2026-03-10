package com.mds.social.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

@Schema(description = "Données pour la création d'un nouveau scoop")
public class PostRequestDTO {

    @NotBlank(message = "Content cannot be empty")
    @Size(max = 1000, message = "Post content is too long (max 1000 characters)")
    @Schema(description = "Contenu textuel du scoop", example = "C'est la rentrée à MDS ! 🚀")
    private String content;

    @Schema(description = "URL optionnelle d'une image associée au scoop", example = "https://picsum.photos/800/600")
    private String imageUrl;

    @Schema(description = "ID optionnel du salon (channel) dans lequel publier", example = "550e8400-e29b-41d4-a716-446655440000")
    private String channelId;

    public PostRequestDTO() {}

    public PostRequestDTO(String content) {
        this.content = content;
    }

    public String getContent() { return content; }
    public void setContent(String content) { this.content = content; }
    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }
    public String getChannelId() { return channelId; }
    public void setChannelId(String channelId) { this.channelId = channelId; }
}
