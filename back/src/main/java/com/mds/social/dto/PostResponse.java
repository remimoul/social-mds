package com.mds.social.dto;

import com.mds.social.model.Post;
import lombok.Builder;
import lombok.Data;
import java.time.LocalDateTime;
import java.util.UUID;

@Data
@Builder
public class PostResponse {
    private UUID id;
    private String content;
    private Post.PostStatus status;
    private LocalDateTime createdAt;
}
