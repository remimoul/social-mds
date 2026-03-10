package com.mds.social.service;

import com.mds.social.dto.TopicStat;
import com.mds.social.model.PostStatus;
import com.mds.social.repository.PostRepository;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;

@Service
public class StatsService {

    private final PostRepository postRepository;

    public StatsService(PostRepository postRepository) {
        this.postRepository = postRepository;
    }

    // List of common French stop words to exclude from analysis
    private static final Set<String> STOP_WORDS = new HashSet<>(Arrays.asList(
        "le", "la", "les", "un", "une", "des", "ce", "cette", "ces", "mon", "ton", "son",
        "je", "tu", "il", "elle", "nous", "vous", "ils", "elles", "me", "te", "se",
        "de", "du", "des", "en", "au", "aux", "par", "pour", "dans", "avec", "sans",
        "est", "sont", "était", "étaient", "être", "avoir", "fait", "faire", "plus", "moins",
        "très", "bien", "trop", "aussi", "donc", "alors", "car", "que", "qui", "quoi",
        "donc", "mais", "où", "est-ce", "quand", "comment", "pourquoi"
    ));

    /**
     * Extracts trending topics from all visible posts.
     * Results are cached for 1 hour (@Cacheable).
     * @return List of top 10 keywords and their frequencies.
     */
    @Cacheable("trendingTopics")
    public List<TopicStat> getTrendingTopics() {
        return postRepository.findAllByStatusOrderByCreatedAtDesc(PostStatus.VISIBLE)
                .stream()
                .map(post -> post.getContent().toLowerCase())
                .flatMap(content -> Arrays.stream(content.split("[\\s\\p{Punct}]+")))
                .filter(word -> word.length() > 3 && !STOP_WORDS.contains(word))
                .collect(Collectors.groupingBy(word -> word, Collectors.counting()))
                .entrySet()
                .stream()
                .sorted(Map.Entry.<String, Long>comparingByValue().reversed())
                .limit(10)
                .map(entry -> TopicStat.builder()
                        .topic(entry.getKey())
                        .count(entry.getValue())
                        .trend(TopicStat.Trend.STABLE)
                        .build())
                .collect(Collectors.toList());
    }
}
