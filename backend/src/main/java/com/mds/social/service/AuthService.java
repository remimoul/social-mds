package com.mds.social.service;

import com.mds.social.model.AuthToken;
import com.mds.social.model.Role;
import com.mds.social.model.User;
import com.mds.social.repository.AuthTokenRepository;
import com.mds.social.repository.UserRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.Optional;
import java.util.UUID;

@Service
public class AuthService {

    private final MailingListService mailingListService;
    private final AuthTokenRepository authTokenRepository;
    private final UserRepository userRepository;
    private final JavaMailSender mailSender;

    @Value("${mds.magic-link.base-url:http://localhost:3000}")
    private String baseUrl;

    @Value("${mds.magic-link.sender-email:your-email@gmail.com}")
    private String fromEmail;

    public AuthService(MailingListService mailingListService, 
                       AuthTokenRepository authTokenRepository, 
                       UserRepository userRepository,
                       JavaMailSender mailSender) {
        this.mailingListService = mailingListService;
        this.authTokenRepository = authTokenRepository;
        this.userRepository = userRepository;
        this.mailSender = mailSender;
    }

    /**
     * Sends a MagicLink to the user if authorized.
     */
    @Transactional
    public void sendMagicLink(String email) {
        if (!mailingListService.isAuthorized(email)) {
            throw new IllegalArgumentException("Email non autorisé.");
        }

        // Generate token
        String token = UUID.randomUUID().toString();
        AuthToken authToken = new AuthToken(token, email, LocalDateTime.now().plusMinutes(15));
        authTokenRepository.save(authToken);

        // Send email
        String link = baseUrl + "/auth/callback?token=" + token;
        sendEmail(email, link);
    }

    private void sendEmail(String to, String link) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setFrom(fromEmail);
        message.setTo(to);
        message.setSubject("Lien magique MyDigitalScoop");
        message.setText("Cliquez ici pour vous connecter : " + link);
        
        try {
            mailSender.send(message);
        } catch (Exception e) {
            // Log error but don't fail in development if mail server is not configured
            System.err.println("Failed to send email: " + e.getMessage());
            System.out.println("MAGIC LINK: " + link);
        }
    }

    /**
     * Verifies the token and returns the corresponding user.
     */
    @Transactional
    public Optional<User> verifyToken(String token) {
        Optional<AuthToken> tokenOpt = authTokenRepository.findByToken(token);
        
        if (tokenOpt.isEmpty() || tokenOpt.get().isExpired()) {
            return Optional.empty();
        }

        AuthToken authToken = tokenOpt.get();
        String email = authToken.getEmail();
        
        Optional<User> userOpt = userRepository.findByEmail(email);
        User user;
        
        if (userOpt.isEmpty()) {
            // Create user automatically upon first connection
            String name = email.split("@")[0].replace(".", " ");
            user = User.builder()
                .email(email)
                .displayName(name)
                .role(Role.SIMPLE) // Default student
                .build();
            user = userRepository.save(user);
        } else {
            user = userOpt.get();
        }

        authTokenRepository.delete(authToken);
        return Optional.of(user);
    }
}
