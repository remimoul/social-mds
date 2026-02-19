package com.mds.social.service;

import com.mds.social.repository.BannedWordRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.regex.Pattern;

@Service
public class ModerationService {

    private static final Logger log = LoggerFactory.getLogger(ModerationService.class);
    private final BannedWordRepository bannedWordRepository;

    public ModerationService(BannedWordRepository bannedWordRepository) {
        this.bannedWordRepository = bannedWordRepository;
    }

    /**
     * Checks if content contains banned words or is toxic.
     * @param content The post content to analyze.
     * @return True if the content is safe, false if it should be flagged.
     */
    public boolean isSafeContent(String content) {
        if (content == null || content.isBlank()) {
            return true;
        }

        // Check for banned words
        List<String> bannedWords = bannedWordRepository.findAllWords();
        for (String word : bannedWords) {
            Pattern pattern = Pattern.compile("\\b" + Pattern.quote(word) + "\\b", Pattern.CASE_INSENSITIVE);
            if (pattern.matcher(content).find()) {
                log.info("Content flagged for banned word: {}", word);
                return false;
            }
        }

        // Placeholder for AI Sentiment/Toxicity Analysis
        // Example: Integrate with HuggingFace, OpenAI, or a local ML model
        return analyzeSentiment(content);
    }

    /**
     * Placeholder for AI Sentiment Analysis (Issue #5).
     * @param content The content to analyze.
     * @return True if sentiment is positive or neutral, false if highly toxic.
     */
    private boolean analyzeSentiment(String content) {
        // Mocking AI behavior for now.
        // In production: return aiClient.isToxic(content);
        return true;
    }
}
