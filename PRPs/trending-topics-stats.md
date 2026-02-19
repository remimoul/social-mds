# Classement des Sujets (Stats) PRP

## Goal
Fournir une vue analytique en temps réel des sujets les plus discutés sur la plateforme afin de mettre en avant les tendances et les préoccupations de la communauté MDS.

## Why
Permettre aux étudiants et à l'administration de comprendre en un coup d'œil ce qui fait réagir le campus, favoriser les discussions sur les thèmes populaires et offrir une dimension ludique/statistique au réseau social.

## What
Un système d'analyse et d'affichage des statistiques comprenant :
- **Extraction de mots-clés** : Analyse automatique des posts validés pour identifier les termes récurrents.
- **Classement des Tendances** : Un top 10 des sujets les plus mentionnés sur une période donnée (ex: les 7 derniers jours).
- **Sidebar "Tendances du Campus"** : Widget sur le feed principal affichant le classement.
- **Page Stats détaillée** : Visualisation plus complète avec évolution temporelle (optionnel V2).

## Technical Context

### Files to Reference (read-only)
- `ai_docs/database.md` - Schéma de la table `posts`.
- `ai_docs/services.md` - `PostService` pour l'accès aux données.

### Files to Implement/Modify

#### Backend (Java Spring Boot)
- `com.mds.social.service.StatsService` : Logique d'extraction des termes, filtrage des "mots vides" (stop words) et comptage.
- `com.mds.social.controller.StatsController` : Endpoint `GET /api/stats/trending`.
- `com.mds.social.dto.TopicStat` : DTO contenant le terme et son nombre d'occurrences.

#### Frontend (Next.js)
- `src/components/stats/TrendingSidebar.tsx` : Widget affichant le Top 10 des sujets sur le côté du feed.
- `src/app/stats/page.tsx` : Page dédiée aux statistiques globales (optionnel).
- `src/hooks/useTrendingTopics.ts` : Hook pour récupérer les données de tendances.

### Existing Patterns to Follow
- **Analyse de texte** : Utiliser une approche simple par "tokenization" et filtrage de liste blanche/noire de mots.
- **Cache** : Les statistiques étant coûteuses à calculer, utiliser `@Cacheable` côté Spring Boot avec une expiration (ex: toutes les 10 minutes).

## Implementation Details

### API Endpoints
- `GET /api/stats/trending` : Retourne un tableau d'objets `{ topic: string, count: number, trend: 'up' | 'down' | 'stable' }`.

### Logic Description
1. Récupérer les `posts` créés durant les 7 derniers jours avec le statut `VISIBLE`.
2. Découper le texte en mots, supprimer la ponctuation.
3. Filtrer les mots de moins de 3 lettres et les mots courants (le, la, école, MDS, etc.).
4. Compter les occurrences et trier par ordre décroissant.

### UI Components
- **TrendingItem** : Une ligne avec le sujet, le nombre de scoops associés et un indicateur visuel de popularité.

## Validation Criteria

### Functional Requirements
- [ ] Le classement se met à jour automatiquement (avec délai de cache).
- [ ] Les mots bannis par la modération ne doivent jamais apparaître dans les statistiques.
- [ ] Cliquer sur un sujet dans le classement filtre le feed pour n'afficher que les posts traitant de ce sujet (recherche par mot-clé).

### Technical Requirements
- [ ] L'extraction de texte n'impacte pas les performances du flux principal de posts.
- [ ] Les "Stop Words" français sont correctement gérés.

### Testing Steps
1. Poster plusieurs messages contenant le mot "Partiels".
2. Attendre l'expiration du cache ou forcer une mise à jour.
3. Vérifier que "Partiels" remonte dans le Top 10 des tendances.
4. Cliquer sur "Partiels" et vérifier que le feed affiche les posts correspondants.
