package com.mds.social.service;

import com.mds.social.model.AuthorizedEmail;
import com.mds.social.repository.AuthorizedEmailRepository;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class MailingListService {

    private final AuthorizedEmailRepository authorizedEmailRepository;

    public MailingListService(AuthorizedEmailRepository authorizedEmailRepository) {
        this.authorizedEmailRepository = authorizedEmailRepository;
    }

    /**
     * Checks if an email is in the authorized mailing list.
     * @param email The email to check.
     * @return Optional containing the AuthorizedEmail if found, empty otherwise.
     */
    public Optional<AuthorizedEmail> getAuthorizedEmail(String email) {
        return authorizedEmailRepository.findByEmail(email.toLowerCase());
    }

    /**
     * Checks if an email is authorized to access the platform.
     * @param email The email to check.
     * @return True if authorized, false otherwise.
     */
    public boolean isAuthorized(String email) {
        return authorizedEmailRepository.existsByEmail(email.toLowerCase());
    }

    /**
     * Adds an email to the authorized mailing list.
     * @param email The email to add.
     * @param isVip Whether the user is a VIP (Intervener/BDE).
     * @param isAdmin Whether the user is an Admin (Alain).
     * @return The created AuthorizedEmail.
     */
    public AuthorizedEmail authorizeEmail(String email, boolean isVip, boolean isAdmin) {
        AuthorizedEmail authorizedEmail = AuthorizedEmail.builder()
                .email(email.toLowerCase())
                .isVip(isVip)
                .isAdmin(isAdmin)
                .build();
        return authorizedEmailRepository.save(authorizedEmail);
    }
}
