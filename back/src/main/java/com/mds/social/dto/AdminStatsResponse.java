package com.mds.social.dto;

import lombok.Builder;
import lombok.Data;
import java.util.Map;

@Data
@Builder
public class AdminStatsResponse {
    private long totalPosts;
    private long activeUsers;
    private double flaggedRatio;
    private double engagementRate;
    private Map<String, Integer> activityByCampus;
}
