package com.mds.social.service;

import com.mds.social.dto.AdminStatsResponse;
import com.mds.social.repository.PostRepository;
import com.mds.social.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class AdminService {
    private final PostRepository postRepository;
    private final UserRepository userRepository;

    public AdminStatsResponse getStats() {
        // In a real app, these would be real DB counts
        return AdminStatsResponse.builder()
                .totalPosts(postRepository.count())
                .activeUsers(userRepository.count())
                .flaggedRatio(1.5) // Example percentage
                .engagementRate(84.0)
                .activityByCampus(Map.of("Paris", 1200, "Lyon", 850, "Nantes", 600))
                .build();
    }
}
