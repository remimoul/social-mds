package com.mds.social.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class PostRequestDTO {
    @NotBlank(message = "Content cannot be empty")
    @Size(max = 1000, message = "Post content is too long (max 1000 characters)")
    private String content;

    public PostRequestDTO() {}

    public PostRequestDTO(String content) {
        this.content = content;
    }

    public String getContent() { return content; }
    public void setContent(String content) { this.content = content; }
}
