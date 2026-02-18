# MyDigitalScoop - Définition des Services

Description des services backend (Spring Boot) et de leurs responsabilités.

## 🔑 AuthService
Gère l'accès exclusif via MagicLink.
- `sendMagicLink(email)`: Vérifie si l'email est dans `authorized_emails`. Génère un token unique, l'envoie par mail.
- `verifyToken(token)`: Valide le MagicLink et retourne un JWT.
- `getCurrentUser()`: Extrait l'utilisateur du contexte de sécurité.

## 📝 PostService
Gère la création et la lecture des scoops.
- `createPost(content, ipAddress)`:
    - Récupère le rôle de l'auteur.
    - **Si SIMPLE :** Vérifie que `ipAddress` appartient au réseau MDS. Sinon, rejette l'action.
    - Appelle `ModerationService` avant de sauvegarder.
- `getPublicFeed()`: Retourne uniquement les posts avec `status = 'VISIBLE'`.

## 🤖 ModerationService (IA)
Service de filtrage automatique.
- `scanContent(text)`:
    - Filtre contre `banned_words`.
    - Analyse de sentiment/toxicité via API externe (ex: Perspective API ou modèle local).
    - Si score > seuil : Passe le post en `status = 'PENDING'` et crée un `moderation_flag`.

## 🛡️ AdminService (Espace Alain)
Outils pour la modération humaine.
- `getFlaggedPosts()`: Liste les posts en attente de revue.
- `resolveFlag(postId, action)`: Action peut être `APPROVE` (visible) ou `REJECT` (supprimé).
- `banUser(userId)`: Désactive l'accès d'un étudiant problématique.
