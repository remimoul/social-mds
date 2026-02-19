package com.mds.social.controller;

import com.mds.social.dto.TopicStat;
import com.mds.social.service.StatsService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import java.util.List;

@RestController
@RequestMapping("/api/stats")
public class StatsController {
    private final StatsService statsService;

    public StatsController(StatsService statsService) {
        this.statsService = statsService;
    }

    @GetMapping("/trending")
    public List<TopicStat> getTrendingTopics() {
        return statsService.getTrendingTopics();
    }
}
