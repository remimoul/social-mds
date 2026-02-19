package com.mds.social.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "banned_words")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class BannedWord {
    @Id
    private String word;

    private int severity; // 1: Warning, 2: Auto-Pending, 3: Auto-Reject
}
