package com.mds.social.service;

import com.mds.social.model.AuthorizedEmail;
import com.mds.social.model.Role;
import com.mds.social.model.User;
import com.mds.social.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final MailingListService mailingListService;

    public UserService(UserRepository userRepository, MailingListService mailingListService) {
        this.userRepository = userRepository;
        this.mailingListService = mailingListService;
    }

    /**
     * Finds or creates a user based on their email and mailing list authorization.
     * @param email The email from the JWT (Better Auth).
     * @param displayName The name of the user from the JWT.
     * @return The User object if authorized, empty otherwise.
     */
    @Transactional
    public Optional<User> getOrCreateUser(String email, String displayName) {
        Optional<User> existingUser = userRepository.findByEmail(email.toLowerCase());
        if (existingUser.isPresent()) {
            return existingUser;
        }

        // Check if the email is in the authorized mailing list
        Optional<AuthorizedEmail> authorizedEmail = mailingListService.getAuthorizedEmail(email);
        if (authorizedEmail.isEmpty()) {
            return Optional.empty();
        }

        // Determine the role based on authorization
        Role role = Role.SIMPLE;
        if (authorizedEmail.get().isAdmin()) {
            role = Role.ADMIN;
        } else if (authorizedEmail.get().isVip()) {
            role = Role.VIP;
        }

        // Create the user
        User newUser = User.builder()
                .email(email.toLowerCase())
                .displayName(displayName != null ? displayName : email.split("@")[0])
                .role(role)
                .build();

        return Optional.of(userRepository.save(newUser));
    }
}
