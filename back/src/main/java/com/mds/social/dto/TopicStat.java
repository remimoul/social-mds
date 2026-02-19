package com.mds.social.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class TopicStat {
    private String topic;
    private long count;
    private Trend trend;

    public enum Trend {
        UP, DOWN, STABLE
    }
}
