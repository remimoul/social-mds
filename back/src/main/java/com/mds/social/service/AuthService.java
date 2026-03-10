package com.mds.social.service;

import com.mds.social.model.AuthToken;
import com.mds.social.model.Role;
import com.mds.social.model.User;
import com.mds.social.repository.AuthTokenRepository;
import com.mds.social.repository.AuthorizedEmailRepository;
import com.mds.social.repository.UserRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.Arrays;
import java.util.Optional;
import java.util.UUID;

@Service
public class AuthService {

    private final AuthTokenRepository authTokenRepository;
    private final AuthorizedEmailRepository authorizedEmailRepository;
    private final UserRepository userRepository;
    private final JavaMailSender mailSender;

    @Value("${app.frontend.url:http://localhost:3000}")
    private String frontendUrl;

    @Value("${app.auth.allowed-domains:mydigitalschool.com,mds.fr}")
    private String allowedDomains;

    public AuthService(AuthTokenRepository authTokenRepository, 
                       AuthorizedEmailRepository authorizedEmailRepository,
                       UserRepository userRepository,
                       JavaMailSender mailSender) {
        this.authTokenRepository = authTokenRepository;
        this.authorizedEmailRepository = authorizedEmailRepository;
        this.userRepository = userRepository;
        this.mailSender = mailSender;
    }

    public void sendMagicLink(String email) {
        String token = createAndSaveToken(email);
        String magicLink = frontendUrl + "/auth/callback?token=" + token;
        
        // Envoi de l'email (hors transaction pour éviter rollback)
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setTo(email);
            message.setSubject("Ton MagicLink MyDigitalScoop");
            message.setText("Clique ici pour te connecter : " + magicLink);
            mailSender.send(message);
        } catch (Exception e) {
            System.err.println("ERREUR CRITIQUE ENVOI MAIL : " + e.getMessage());
            e.printStackTrace();
        }
    }

    @Transactional
    public String createAndSaveToken(String email) {
        boolean isAllowedDomain = Arrays.stream(allowedDomains.split(","))
                .anyMatch(domain -> email.endsWith("@" + domain.trim()));

        if (!isAllowedDomain) {
            throw new IllegalArgumentException("Email académique requis (domaines autorisés : " + allowedDomains + ")");
        }

        if (!authorizedEmailRepository.existsByEmail(email)) {
            throw new IllegalArgumentException("Email non autorisé dans la mailing list.");
        }

        // Nettoyer les anciens tokens pour cet email
        authTokenRepository.deleteByEmail(email);

        String token = UUID.randomUUID().toString();
        AuthToken authToken = new AuthToken(token, email, LocalDateTime.now().plusMinutes(15));
        authTokenRepository.save(authToken);
        
        return token;
    }

    @Transactional
    public Optional<User> verifyToken(String token) {
        Optional<AuthToken> authTokenOpt = authTokenRepository.findByToken(token);
        
        if (authTokenOpt.isEmpty() || authTokenOpt.get().isExpired()) {
            return Optional.empty();
        }

        AuthToken authToken = authTokenOpt.get();
        String email = authToken.getEmail();

        Optional<User> userOpt = userRepository.findByEmail(email);
        User user;
        if (userOpt.isEmpty()) {
            // Créer l'utilisateur s'il n'existe pas
            String displayName = email.split("@")[0].replace(".", " ");
            user = User.builder()
                .email(email)
                .displayName(displayName)
                .role(Role.SIMPLE) // Par défaut étudiant
                .build();
            user = userRepository.save(user);
        } else {
            user = userOpt.get();
        }

        authTokenRepository.delete(authToken);
        return Optional.of(user);
    }
}
