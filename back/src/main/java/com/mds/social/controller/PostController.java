package com.mds.social.controller;

import com.mds.social.dto.PostRequestDTO;
import com.mds.social.model.Post;
import com.mds.social.model.User;
import com.mds.social.service.PostService;
import com.mds.social.service.UserService;
import com.mds.social.repository.PostRepository;
import com.mds.social.repository.UserRepository;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.ArraySchema;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@RestController
@RequestMapping("/api/posts")
@Tag(name = "Posts (Scoops)", description = "Gestion de la création et de la lecture des scoops")
public class PostController {

    private final PostService postService;
    private final UserService userService;
    private final PostRepository postRepository;
    private final UserRepository userRepository;

    public PostController(PostService postService, UserService userService, PostRepository postRepository, UserRepository userRepository) {
        this.postService = postService;
        this.userService = userService;
        this.postRepository = postRepository;
        this.userRepository = userRepository;
    }

    /**
     * Gets a specific post and increments its view count (Issue #18).
     */
    @GetMapping("/{id}")
    @Operation(summary = "Obtenir un scoop par son ID", description = "Retourne les détails d'un scoop et incrémente son compteur de vues.")
    @ApiResponse(responseCode = "200", description = "Scoop trouvé", content = @Content(schema = @Schema(implementation = Post.class)))
    @ApiResponse(responseCode = "404", description = "Scoop non trouvé")
    public ResponseEntity<Post> getPost(@PathVariable UUID id) {
        return postRepository.findById(id)
                .map(post -> {
                    post.setViewCount(post.getViewCount() + 1);
                    return ResponseEntity.ok(postRepository.save(post));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    /**
     * Creates a new post for the authenticated user.
     */
    @PostMapping
    @Operation(
        summary = "Créer un nouveau scoop", 
        description = "Crée un scoop pour l'utilisateur connecté. Les étudiants doivent être sur le WiFi de MDS.",
        requestBody = @io.swagger.v3.oas.annotations.parameters.RequestBody(
            description = "Contenu du scoop et métadonnées",
            required = true,
            content = @Content(schema = @Schema(implementation = PostRequestDTO.class))
        )
    )
    @ApiResponse(responseCode = "201", description = "Scoop créé avec succès", content = @Content(schema = @Schema(implementation = Post.class)))
    @ApiResponse(responseCode = "403", description = "Accès refusé (non authentifié ou hors WiFi école)")
    public ResponseEntity<Post> createPost(@Valid @RequestBody PostRequestDTO requestDto,
                                         @AuthenticationPrincipal String email,
                                         HttpServletRequest request) {

        Optional<User> user = userRepository.findByEmail(email);
        if (user.isEmpty()) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }

        String ipAddress = request.getRemoteAddr();
        // Handle proxy headers if necessary
        String xForwardedFor = request.getHeader("X-Forwarded-For");
        if (xForwardedFor != null && !xForwardedFor.isEmpty()) {
            ipAddress = xForwardedFor.split(",")[0].trim();
        }

        try {
            Post createdPost = postService.createPost(user.get(), requestDto, ipAddress);
            return ResponseEntity.status(HttpStatus.CREATED).body(createdPost);
        } catch (SecurityException e) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body(null);
        }
    }

    /**
     * Gets the global feed of visible posts.
     */
    @GetMapping("/feed")
    @Operation(summary = "Obtenir le flux global", description = "Retourne la liste des scoops visibles, triés par date de création décroissante.")
    @ApiResponse(responseCode = "200", description = "Flux récupéré avec succès", content = @Content(array = @ArraySchema(schema = @Schema(implementation = Post.class))))
    public List<Post> getFeed() {
        return postService.getGlobalFeed();
    }
}
