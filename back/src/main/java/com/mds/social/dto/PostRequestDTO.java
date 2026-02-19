package com.mds.social.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class PostRequestDTO {
    @NotBlank(message = "Content cannot be empty")
    @Size(max = 1000, message = "Post content is too long (max 1000 characters)")
    private String content;
}
