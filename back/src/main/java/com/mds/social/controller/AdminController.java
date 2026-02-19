package com.mds.social.controller;

import com.mds.social.model.AuthorizedEmail;
import com.mds.social.model.BannedWord;
import com.mds.social.model.Post;
import com.mds.social.model.PostStatus;
import com.mds.social.repository.BannedWordRepository;
import com.mds.social.repository.PostRepository;
import com.mds.social.service.MailingListService;
import com.mds.social.service.StatsService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    private final MailingListService mailingListService;
    private final BannedWordRepository bannedWordRepository;
    private final PostRepository postRepository;
    private final StatsService statsService;

    public AdminController(MailingListService mailingListService, 
                           BannedWordRepository bannedWordRepository, 
                           PostRepository postRepository, 
                           StatsService statsService) {
        this.mailingListService = mailingListService;
        this.bannedWordRepository = bannedWordRepository;
        this.postRepository = postRepository;
        this.statsService = statsService;
    }

    // --- Mailing List Management ---
    @PostMapping("/mailing-list")
    public AuthorizedEmail addAuthorizedEmail(@RequestParam String email, 
                                            @RequestParam(defaultValue = "false") boolean isVip,
                                            @RequestParam(defaultValue = "false") boolean isAdmin) {
        return mailingListService.authorizeEmail(email, isVip, isAdmin);
    }

    // --- Banned Words Management ---
    @PostMapping("/banned-words")
    public BannedWord addBannedWord(@RequestParam String word) {
        return bannedWordRepository.save(BannedWord.builder().word(word.toLowerCase()).build());
    }

    @GetMapping("/banned-words")
    public List<BannedWord> getBannedWords() {
        return bannedWordRepository.findAll();
    }

    // --- Moderation Hub ---
    @GetMapping("/moderation/pending")
    public List<Post> getPendingPosts() {
        return postRepository.findAllByStatusOrderByCreatedAtDesc(PostStatus.PENDING_MODERATION);
    }

    @PatchMapping("/moderation/posts/{id}")
    public ResponseEntity<Post> updatePostStatus(@PathVariable UUID id, @RequestParam PostStatus status) {
        return postRepository.findById(id)
                .map(post -> {
                    post.setStatus(status);
                    return ResponseEntity.ok(postRepository.save(post));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    // --- Analytics ---
    @GetMapping("/stats")
    public Map<String, Object> getPlatformStats() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalPosts", postRepository.count());
        stats.put("flaggedContentRatio", postRepository.count() > 0 ? (double) postRepository.findAllByStatusOrderByCreatedAtDesc(PostStatus.PENDING_MODERATION).size() / postRepository.count() : 0);
        stats.put("trendingTopics", statsService.getTrendingTopics());
        return stats;
    }
}
