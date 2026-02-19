package com.mds.social.repository;

import com.mds.social.model.BannedWord;
import org.springframework.data.jpa.repository.JpaRepository;

public interface BannedWordRepository extends JpaRepository<BannedWord, String> {
}
