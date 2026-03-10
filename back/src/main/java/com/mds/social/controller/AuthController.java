package com.mds.social.controller;

import com.mds.social.dto.AuthResponse;
import com.mds.social.dto.MagicLinkRequest;
import com.mds.social.model.User;
import com.mds.social.security.JwtService;
import com.mds.social.service.AuthService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@Tag(name = "Authentification", description = "Endpoints pour le système MagicLink")
public class AuthController {

    private final AuthService authService;
    private final JwtService jwtService;

    public AuthController(AuthService authService, JwtService jwtService) {
        this.authService = authService;
        this.jwtService = jwtService;
    }

    @PostMapping("/magic-link")
    @Operation(
        summary = "Demander un MagicLink", 
        description = "Envoie un email contenant un lien de connexion unique si l'email est autorisé.",
        requestBody = @io.swagger.v3.oas.annotations.parameters.RequestBody(
            description = "Email de l'utilisateur",
            required = true,
            content = @Content(schema = @Schema(implementation = MagicLinkRequest.class))
        )
    )
    @ApiResponse(responseCode = "200", description = "Email envoyé avec succès")
    @ApiResponse(responseCode = "400", description = "Email invalide ou non autorisé")
    public ResponseEntity<?> requestMagicLink(@Valid @RequestBody MagicLinkRequest request) {
        try {
            authService.sendMagicLink(request.getEmail());
            return ResponseEntity.ok().body(Map.of("message", "MagicLink envoyé !"));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/verify")
    @Operation(summary = "Vérifier un MagicLink", description = "Valide le token du MagicLink et retourne un JWT si valide.")
    @ApiResponse(responseCode = "200", description = "Authentification réussie", content = @Content(schema = @Schema(implementation = AuthResponse.class)))
    @ApiResponse(responseCode = "401", description = "Token invalide ou expiré")
    public ResponseEntity<?> verifyToken(@RequestParam String token) {
        Optional<User> userOpt = authService.verifyToken(token);
        
        if (userOpt.isPresent()) {
            User user = userOpt.get();
            String jwt = jwtService.generateToken(user);
            return ResponseEntity.ok(new AuthResponse(jwt, user));
        } else {
            return ResponseEntity.status(401).body(Map.of("error", "Lien invalide ou expiré."));
        }
    }
}
