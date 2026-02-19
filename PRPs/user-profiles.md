# Pages Profils & Badges PRP

## Goal
Créer un espace personnel pour chaque utilisateur permettant d'afficher son identité au sein de la communauté MDS, ses distinctions (badges) et l'ensemble de ses contributions, tout en offrant au propriétaire une vue sur l'impact de ses publications (nombre de vues).

## Why
Le profil renforce le sentiment d'appartenance à la communauté. Les badges valorisent l'engagement (étudiants actifs, intervenants reconnus) et les statistiques de vues permettent aux créateurs de scoops de mesurer leur influence sur le campus.

## What
Une page profil complète comprenant :
- **Identité de l'utilisateur** : Nom, Photo/Avatar, Rôle (Simple/VIP/Admin), Bio courte.
- **Système de Badges** : Affichage d'icônes distinctives (ex: "Pionnier", "VIP", "Modérateur", "Influenceur").
- **Statistiques de Vues** : Compteur visible uniquement par l'auteur du post et les admins sur les publications individuelles.
- **Historique des Scoops** : Flux des publications passées de l'utilisateur.

## Technical Context

### Files to Reference (read-only)
- `ai_docs/database.md` - Schéma des tables `users` et `posts`.
- `PRPs/auth-system.md` - Pour la gestion des rôles et de la session.

### Files to Implement/Modify

#### Backend (Java Spring Boot)
- `com.mds.social.model.Badge` : Entité Badge (nom, icône, description).
- `com.mds.social.model.User` : Ajouter la relation ManyToMany avec `Badge`.
- `com.mds.social.model.Post` : Ajouter le champ `view_count`.
- `com.mds.social.controller.UserController` : Endpoints `/api/users/{id}/profile`.
- `com.mds.social.service.ProfileService` : Logique de récupération et calcul des stats.

#### Frontend (Next.js)
- `src/app/profile/[id]/page.tsx` : Page dynamique du profil.
- `src/components/profile/BadgeList.tsx` : Composant d'affichage des badges stylisés.
- `src/components/profile/ProfileHeader.tsx` : En-tête avec avatar et informations.
- `src/components/profile/ViewCounter.tsx` : Petit indicateur de vues (visible sous condition).

### Existing Patterns to Follow
- **Visibilité Conditionnelle** : N'afficher le `view_count` que si `currentUser.id === profileUser.id` ou `currentUser.role === 'ADMIN'`.
- **Badges UI** : Utiliser des tooltips pour afficher la description du badge au survol.

## Implementation Details

### API Endpoints
- `GET /api/users/{id}/profile` : Retourne `{ user, badges: [], posts: [] }`.
- `POST /api/posts/{id}/view` : Endpoint pour incrémenter le compteur de vues.

### Database Changes
- Table `badges` : `id`, `name`, `icon_url`, `description`.
- Table `user_badges` : `user_id`, `badge_id`.
- Table `posts` : Ajout de `view_count` (BIGINT, par défaut 0).

### Badges de Base (V1)
1. **VIP** : Assigné automatiquement aux utilisateurs ayant le rôle VIP.
2. **Scooper** : Assigné après avoir posté son premier scoop.
3. **MDS Staff** : Réservé aux administrateurs.

## Validation Criteria

### Functional Requirements
- [ ] Le profil est accessible publiquement par son ID.
- [ ] Seul le propriétaire du profil voit le nombre total de vues sur ses posts.
- [ ] Les badges s'affichent correctement selon le rôle ou les succès débloqués.
- [ ] Le compteur de vues augmente de manière cohérente (pas +1 à chaque refresh de la même session).

### Technical Requirements
- [ ] Les vues sont incrémentées de manière asynchrone pour ne pas ralentir le chargement du post.
- [ ] Utilisation de Framer Motion pour les animations d'apparition des badges.

### Testing Steps
1. Se connecter avec le Compte A et poster un scoop.
2. Se connecter avec le Compte B et voir le profil du Compte A -> Le nombre de vues ne doit pas être visible.
3. Revenir sur le Compte A et voir son propre profil -> Le nombre de vues doit être affiché.
4. Vérifier que le badge "VIP" apparaît bien pour un utilisateur ayant ce rôle.
