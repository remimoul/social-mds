package com.mds.social.repository;

import com.mds.social.model.AuthorizedEmail;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface AuthorizedEmailRepository extends JpaRepository<AuthorizedEmail, UUID> {
    Optional<AuthorizedEmail> findByEmail(String email);
    boolean existsByEmail(String email);
}
