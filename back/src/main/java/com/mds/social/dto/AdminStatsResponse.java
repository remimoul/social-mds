package com.mds.social.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import java.util.Map;

@Schema(description = "Réponse contenant les statistiques globales de la plateforme pour les administrateurs")
public class AdminStatsResponse {
    @Schema(description = "Nombre total de scoops publiés", example = "1250")
    private long totalPosts;
    
    @Schema(description = "Nombre d'utilisateurs actifs", example = "450")
    private long activeUsers;
    
    @Schema(description = "Ratio de contenu signalé (0.0 à 1.0)", example = "0.05")
    private double flaggedRatio;
    
    @Schema(description = "Taux d'engagement moyen", example = "0.12")
    private double engagementRate;
    
    @Schema(description = "Répartition de l'activité par campus")
    private Map<String, Integer> activityByCampus;

    public AdminStatsResponse() {}

    public AdminStatsResponse(long totalPosts, long activeUsers, double flaggedRatio, double engagementRate, Map<String, Integer> activityByCampus) {
        this.totalPosts = totalPosts;
        this.activeUsers = activeUsers;
        this.flaggedRatio = flaggedRatio;
        this.engagementRate = engagementRate;
        this.activityByCampus = activityByCampus;
    }

    public long getTotalPosts() { return totalPosts; }
    public void setTotalPosts(long totalPosts) { this.totalPosts = totalPosts; }
    public long getActiveUsers() { return activeUsers; }
    public void setActiveUsers(long activeUsers) { this.activeUsers = activeUsers; }
    public double getFlaggedRatio() { return flaggedRatio; }
    public void setFlaggedRatio(double flaggedRatio) { this.flaggedRatio = flaggedRatio; }
    public double getEngagementRate() { return engagementRate; }
    public void setEngagementRate(double engagementRate) { this.engagementRate = engagementRate; }
    public Map<String, Integer> getActivityByCampus() { return activityByCampus; }
    public void setActivityByCampus(Map<String, Integer> activityByCampus) { this.activityByCampus = activityByCampus; }

    public static AdminStatsResponseBuilder builder() {
        return new AdminStatsResponseBuilder();
    }

    public static class AdminStatsResponseBuilder {
        private long totalPosts;
        private long activeUsers;
        private double flaggedRatio;
        private double engagementRate;
        private Map<String, Integer> activityByCampus;

        public AdminStatsResponseBuilder totalPosts(long totalPosts) { this.totalPosts = totalPosts; return this; }
        public AdminStatsResponseBuilder activeUsers(long activeUsers) { this.activeUsers = activeUsers; return this; }
        public AdminStatsResponseBuilder flaggedRatio(double flaggedRatio) { this.flaggedRatio = flaggedRatio; return this; }
        public AdminStatsResponseBuilder engagementRate(double engagementRate) { this.engagementRate = engagementRate; return this; }
        public AdminStatsResponseBuilder activityByCampus(Map<String, Integer> activityByCampus) { this.activityByCampus = activityByCampus; return this; }

        public AdminStatsResponse build() {
            return new AdminStatsResponse(totalPosts, activeUsers, flaggedRatio, engagementRate, activityByCampus);
        }
    }
}
