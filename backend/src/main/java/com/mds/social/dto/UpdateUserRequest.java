package com.mds.social.dto;

import io.swagger.v3.oas.annotations.media.Schema;

@Schema(description = "Données pour la mise à jour du profil utilisateur")
public class UpdateUserRequest {
    
    @Schema(description = "Nouveau nom d'affichage", example = "John Doe")
    private String displayName;
    
    @Schema(description = "Nouvelle biographie ou description")
    private String bio;
    
    @Schema(description = "Nouvelle URL de l'image de profil", example = "https://ui-avatars.com/api/?name=John+Doe")
    private String avatarUrl;

    @Schema(description = "Nom d'utilisateur unique", example = "@jdoe")
    private String handle;

    @Schema(description = "Campus d'appartenance", example = "MDS Paris")
    private String campus;

    public UpdateUserRequest() {}

    public String getDisplayName() { return displayName; }
    public void setDisplayName(String displayName) { this.displayName = displayName; }
    public String getBio() { return bio; }
    public void setBio(String bio) { this.bio = bio; }
    public String getAvatarUrl() { return avatarUrl; }
    public void setAvatarUrl(String avatarUrl) { this.avatarUrl = avatarUrl; }
    public String getHandle() { return handle; }
    public void setHandle(String handle) { this.handle = handle; }
    public String getCampus() { return campus; }
    public void setCampus(String campus) { this.campus = campus; }
}
