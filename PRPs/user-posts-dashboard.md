# Dashboard "Mes Scoops" PRP

## Goal
Permettre aux utilisateurs (étudiants et VIP) de visualiser, gérer et suivre le statut de modération de l'ensemble des publications (scoops) qu'ils ont postées sur la plateforme.

## Why
Les utilisateurs ont besoin de savoir si leurs posts ont été validés par l'IA ou Alain, de revoir leurs anciennes publications et d'avoir la possibilité de supprimer du contenu qu'ils ne souhaitent plus partager.

## What
Une interface personnelle listant les posts de l'utilisateur avec :
- **Grille de publications** : Affichage chronologique des scoops.
- **Statuts de modération** : Badges visuels (Visible, En attente, Rejeté).
- **Raisons du flag** : Si un post est rejeté ou en attente, afficher discrètement la raison (ex: "Mot-clé banni").
- **Actions de gestion** : Bouton de suppression et lien vers le post public.
- **Statistiques rapides** : Nombre total de posts, nombre de vues (si implémenté).

## Technical Context

### Files to Reference (read-only)
- `ai_docs/database.md` - Schéma de la table `posts`.
- `PRPs/auth-system.md` - Pour la gestion de l'utilisateur connecté (JWT).

### Files to Implement/Modify

#### Backend (Java Spring Boot)
- `com.mds.social.model.Post` : Entité Post avec `author_id`, `content`, `status`, `created_at`.
- `com.mds.social.repository.PostRepository` : Méthode `findByAuthorIdOrderByCreatedAtDesc`.
- `com.mds.social.controller.PostController` : Endpoint `GET /api/posts/me`.

#### Frontend (Next.js)
- `src/app/dashboard/page.tsx` : Page principale du dashboard utilisateur.
- `src/components/dashboard/PostCard.tsx` : Composant de carte pour l'affichage d'un scoop individuel avec ses actions.
- `src/components/dashboard/StatusBadge.tsx` : Composant réutilisable pour les statuts (Visible/Pending/Rejected).

### Existing Patterns to Follow
- **Glassmorphism** : Utiliser les fonds `bg-white/5` et bordures `border-white/10`.
- **Framer Motion** : Animation de type "Stagger" pour l'apparition de la liste des posts.

## Implementation Details

### API Endpoints
- `GET /api/posts/me` : Retourne la liste des posts de l'utilisateur identifié par le JWT.
- `DELETE /api/posts/{id}` : Permet à l'utilisateur de supprimer son propre post.

### Database Changes
- Assurer que la table `posts` a bien un index sur `author_id` pour optimiser la récupération.

### UI Components
- **EmptyState** : Un design élégant (ex: avec un icône `Send` barré) si l'utilisateur n'a encore rien posté.
- **DeleteConfirmation** : Modal de confirmation avant suppression.

## Validation Criteria

### Functional Requirements
- [ ] L'utilisateur ne voit que ses propres posts sur cette page.
- [ ] Le statut "En attente" est clairement différencié des posts visibles par tous.
- [ ] La suppression d'un post le retire immédiatement de la base de données et du flux public.
- [ ] La page est protégée par authentification (redirection vers login si non connecté).

### Technical Requirements
- [ ] Le backend vérifie que l'utilisateur qui tente de supprimer le post est bien son auteur.
- [ ] Chargement optimisé avec `Suspense` et `Skeleton screens`.

### Testing Steps
1. Se connecter avec un compte utilisateur.
2. Poster un scoop "normal" et vérifier son apparition dans le dashboard avec le statut "Visible".
3. Poster un scoop contenant un mot banni et vérifier le statut "En attente" ou "Rejeté" dans le dashboard.
4. Supprimer un post et vérifier qu'il disparaît du dashboard et de la page d'accueil.
