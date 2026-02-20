package com.mds.social.controller;

import com.mds.social.model.User;
import com.mds.social.security.JwtService;
import com.mds.social.service.AuthService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;
    private final JwtService jwtService;

    public AuthController(AuthService authService, JwtService jwtService) {
        this.authService = authService;
        this.jwtService = jwtService;
    }

    @PostMapping("/magic-link")
    public ResponseEntity<?> requestMagicLink(@RequestBody Map<String, String> request) {
        String email = request.get("email");
        try {
            authService.sendMagicLink(email);
            return ResponseEntity.ok().body(Map.of("message", "MagicLink envoyé !"));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/verify")
    public ResponseEntity<?> verifyToken(@RequestParam String token) {
        Optional<User> userOpt = authService.verifyToken(token);
        
        if (userOpt.isPresent()) {
            User user = userOpt.get();
            String jwt = jwtService.generateToken(user);
            
            Map<String, Object> response = new HashMap<>();
            response.put("token", jwt);
            response.put("user", user);
            
            return ResponseEntity.ok(response);
        } else {
            return ResponseEntity.status(401).body(Map.of("error", "Lien invalide ou expiré."));
        }
    }
}
