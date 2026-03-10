package com.mds.social.dto;

import io.swagger.v3.oas.annotations.media.Schema;

@Schema(description = "Statistiques sur une thématique (hashtag ou mot-clé) tendance")
public class TopicStat {
    @Schema(description = "Nom du sujet ou mot-clé", example = "#BDE")
    private String topic;
    
    @Schema(description = "Nombre d'occurrences ou de mentions", example = "42")
    private long count;
    
    @Schema(description = "Tendance actuelle (en hausse, en baisse, stable)", example = "UP")
    private Trend trend;

    public enum Trend {
        UP, DOWN, STABLE
    }

    public TopicStat() {}

    public TopicStat(String topic, long count, Trend trend) {
        this.topic = topic;
        this.count = count;
        this.trend = trend;
    }

    public String getTopic() { return topic; }
    public void setTopic(String topic) { this.topic = topic; }
    public long getCount() { return count; }
    public void setCount(long count) { this.count = count; }
    public Trend getTrend() { return trend; }
    public void setTrend(Trend trend) { this.trend = trend; }

    public static TopicStatBuilder builder() {
        return new TopicStatBuilder();
    }

    public static class TopicStatBuilder {
        private String topic;
        private long count;
        private Trend trend;

        public TopicStatBuilder topic(String topic) { this.topic = topic; return this; }
        public TopicStatBuilder count(long count) { this.count = count; return this; }
        public TopicStatBuilder trend(Trend trend) { this.trend = trend; return this; }

        public TopicStat build() {
            return new TopicStat(topic, count, trend);
        }
    }
}
