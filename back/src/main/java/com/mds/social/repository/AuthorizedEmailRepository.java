package com.mds.social.repository;

import com.mds.social.model.AuthorizedEmail;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AuthorizedEmailRepository extends JpaRepository<AuthorizedEmail, String> {
}
