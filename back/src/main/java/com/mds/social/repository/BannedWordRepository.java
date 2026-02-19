package com.mds.social.repository;

import com.mds.social.model.BannedWord;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface BannedWordRepository extends JpaRepository<BannedWord, UUID> {
    
    @Query("SELECT b.word FROM BannedWord b")
    List<String> findAllWords();
    
    boolean existsByWordIgnoreCase(String word);
}
