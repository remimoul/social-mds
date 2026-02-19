package com.mds.social.controller;

import com.mds.social.dto.AdminStatsResponse;
import com.mds.social.model.AuthorizedEmail;
import com.mds.social.model.BannedWord;
import com.mds.social.repository.AuthorizedEmailRepository;
import com.mds.social.repository.BannedWordRepository;
import com.mds.social.service.AdminService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
public class AdminController {
    private final AdminService adminService;
    private final AuthorizedEmailRepository authorizedEmailRepository;
    private final BannedWordRepository bannedWordRepository;

    @GetMapping("/stats")
    public AdminStatsResponse getStats() {
        return adminService.getStats();
    }

    // --- Access Control (Mailing List) ---
    @GetMapping("/mailing-list")
    public List<AuthorizedEmail> getMailingList() {
        return authorizedEmailRepository.findAll();
    }

    @PostMapping("/mailing-list")
    public AuthorizedEmail addToMailingList(@RequestBody AuthorizedEmail email) {
        return authorizedEmailRepository.save(email);
    }

    @DeleteMapping("/mailing-list/{email}")
    public void removeFromMailingList(@PathVariable String email) {
        authorizedEmailRepository.deleteById(email);
    }

    // --- Safety Filters (Banned Words) ---
    @GetMapping("/banned-words")
    public List<BannedWord> getBannedWords() {
        return bannedWordRepository.findAll();
    }

    @PostMapping("/banned-words")
    public BannedWord addBannedWord(@RequestBody BannedWord word) {
        return bannedWordRepository.save(word);
    }
}
