package com.mds.social.service;

import com.mds.social.dto.TopicStat;
import com.mds.social.model.Post;
import com.mds.social.repository.PostRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class StatsService {
    private final PostRepository postRepository;

    private static final Set<String> STOP_WORDS = new HashSet<>(Arrays.asList(
        "le", "la", "les", "des", "du", "un", "une", "pour", "dans", "avec", 
        "est", "sont", "ecole", "mds", "campus", "mais", "donc", "cette", "votre", "nous"
    ));

    public List<TopicStat> getTrendingTopics() {
        LocalDateTime sevenDaysAgo = LocalDateTime.now().minusDays(7);
        List<Post> recentPosts = postRepository.findAllByStatusAndCreatedAtAfter(Post.PostStatus.VISIBLE, sevenDaysAgo);

        Map<String, Long> wordCounts = recentPosts.stream()
                .map(Post::getContent)
                .flatMap(content -> Arrays.stream(content.toLowerCase().split("\\W+")))
                .filter(word -> word.length() > 3)
                .filter(word -> !STOP_WORDS.contains(word))
                .collect(Collectors.groupingBy(word -> word, Collectors.counting()));

        return wordCounts.entrySet().stream()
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
