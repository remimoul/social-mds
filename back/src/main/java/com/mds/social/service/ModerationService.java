package com.mds.social.service;

import com.mds.social.model.BannedWord;
import com.mds.social.model.Post;
import com.mds.social.repository.BannedWordRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ModerationService {
    private final BannedWordRepository bannedWordRepository;

    public Post.PostStatus checkContent(String content) {
        List<BannedWord> bannedWords = bannedWordRepository.findAll();
        
        for (BannedWord bw : bannedWords) {
            if (content.toLowerCase().contains(bw.getWord().toLowerCase())) {
                if (bw.getSeverity() >= 3) return Post.PostStatus.REJECTED;
                if (bw.getSeverity() >= 2) return Post.PostStatus.PENDING;
            }
        }
        
        return Post.PostStatus.VISIBLE;
    }
}
