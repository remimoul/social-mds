# Feed Global PRP

## Goal
Fournir aux utilisateurs un flux centralisé, chronologique et filtré affichant tous les scoops validés de la communauté MyDigitalSchool.

## Why
Le feed est le point de rencontre principal de la plateforme. Il permet de s'informer sur la vie du campus, de découvrir les partages des autres membres et de favoriser l'interaction sociale au sein de l'école.

## What
Un flux dynamique comprenant :
- **Liste chronologique** : Les posts les plus récents en premier.
- **Filtrage de modération** : Affichage exclusif des posts avec le statut `VISIBLE`.
- **Infinite Scroll** : Chargement automatique de la suite des posts lors du défilement.
- **Interaction (V1)** : Affichage du contenu textuel, de l'auteur et de la date.
- **Pull-to-refresh** : Possibilité de recharger manuellement le flux.

## Technical Context

### Files to Reference (read-only)
- `ai_docs/architecture.md` - Règles de visibilité et modération.
- `ai_docs/database.md` - Schéma de la table `posts`.
- `PRPs/auth-system.md` - Pour l'affichage conditionnel (VIP/Simple).

### Files to Implement/Modify

#### Backend (Java Spring Boot)
- `com.mds.social.controller.PostController` : Endpoint `GET /api/posts` avec support de la pagination (`Pageable`).
- `com.mds.social.service.PostService` : Logique de récupération des posts `VISIBLE`.
- `com.mds.social.dto.PostResponse` : DTO pour envoyer uniquement les informations nécessaires au front (exclure l'IP de l'auteur).

#### Frontend (Next.js)
- `src/app/feed/page.tsx` : Page principale du flux.
- `src/components/feed/FeedList.tsx` : Conteneur gérant le chargement des données.
- `src/components/feed/PostItem.tsx` : Affichage d'un scoop individuel (Avatar, Nom, Temps écoulé, Contenu).
- `src/hooks/useFeed.ts` : Hook SWR ou TanStack Query pour la gestion du cache et de l'infinite scroll.

### Existing Patterns to Follow
- **SWR / React Query** : Utiliser pour le "Stale-While-Revalidate" afin que le feed soit instantané au retour sur la page.
- **Date-fns** : Utiliser `formatDistanceToNow` pour afficher les dates de manière relative (ex: "Il y a 2 min").

## Implementation Details

### API Endpoints
- `GET /api/posts?page=0&size=20` : Retourne une page de posts validés.
- `GET /api/posts/latest` : Retourne les 5 derniers posts pour une vue "Quick Preview" sur la home.

### Database Changes
- Index composite sur `(status, created_at)` pour des performances optimales lors de la récupération du feed public.

### UI Components
- **FeedSkeleton** : État de chargement avec des barres grises animées.
- **EndOffeedMessage** : Message amical ("Tu as rattrapé tout le monde !") quand il n'y a plus de posts.

## Validation Criteria

### Functional Requirements
- [ ] Les posts `PENDING` ou `REJECTED` n'apparaissent jamais dans le feed global.
- [ ] Le défilement infini fonctionne sans saccades.
- [ ] Cliquer sur le nom d'un auteur redirige vers son profil (si implémenté).
- [ ] Les posts s'affichent correctement sur mobile et desktop.

### Technical Requirements
- [ ] Pagination côté backend pour éviter de charger des milliers de lignes.
- [ ] Pas de "Layout Shift" lors du chargement des nouveaux posts.

### Testing Steps
1. Poster un message avec le Compte A.
2. Vérifier qu'il n'apparaît pas immédiatement s'il contient des mots suspects (Statut `PENDING`).
3. Valider le post via le Dashboard Admin (Alain).
4. Actualiser le feed du Compte B et vérifier l'apparition du post.
5. Faire défiler jusqu'en bas pour tester le chargement de la page suivante.
