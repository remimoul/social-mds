# Messagerie PRP

## Goal
Permettre aux membres de MyDigitalScoop (étudiants et intervenants) de communiquer de manière sécurisée et instantanée via une messagerie privée intégrée.

## Why
La communauté MDS a besoin d'un espace pour échanger des informations confidentielles, collaborer sur des projets ou réseauter, tout en restant dans l'écosystème sécurisé et modéré de l'école.

## What
Une interface de messagerie complète comprenant :
- **Sidebar de conversations** : Liste des échanges récents avec aperçu du dernier message.
- **Fenêtre de chat** : Historique des messages avec bulles distinctes (moi/autre).
- **Envoi de messages** : Champ de saisie riche avec support texte et emojis.
- **Statut de lecture** : Indicateur de messages lus/non-lus.
- **Modération IA** : Filtrage automatique des messages inappropriés (même logique que les posts).

### Scope Boundaries
- **Inclus** : Conversations 1-à-1 uniquement pour la V1.
- **Exclu** : Conversations de groupe, appels vidéo/audio, envoi de fichiers lourds (images autorisées si traitées par l'IA).

## Technical Context

### Files to Reference (read-only)
- `ai_docs/database.md` - Pour le schéma des utilisateurs.
- `ai_docs/architecture.md` - Pour les règles de modération IA.
- `back/pom.xml` - Pour les dépendances (nécessite l'ajout de WebSocket).

### Files to Implement/Modify
- `back/src/main/java/com/mds/social/model/Conversation.java` - Entité Conversation.
- `back/src/main/java/com/mds/social/model/Message.java` - Entité Message.
- `back/src/main/java/com/mds/social/controller/MessageController.java` - API REST et endpoints WebSocket.
- `src/app/messages/page.tsx` - Page principale de la messagerie.
- `src/components/messaging/ConversationList.tsx` - Liste latérale.
- `src/components/messaging/ChatWindow.tsx` - Zone de messages.

### Existing Patterns to Follow
- **Thème Dark Glassmorphism** : Utiliser les classes Tailwind `backdrop-blur-md`, `bg-white/5`, `border-white/10`.
- **Animations Framer Motion** : Transitions fluides pour l'entrée des messages.
- **Validation IP** : Les messages ne sont postables que depuis le WiFi MDS (pour les Membres Simples).

## Implementation Details

### API/Endpoints
- `GET /api/conversations` : Liste les conversations de l'utilisateur connecté.
- `GET /api/conversations/{id}/messages` : Récupère l'historique paginé.
- `POST /api/messages/send` : Envoie un nouveau message (déclenche la modération IA).
- `WS /ws-messaging` : Endpoint WebSocket (STOMP) pour le temps réel.

### Database Changes
- Table `conversations` : `id` (UUID), `created_at`, `last_message_at`.
- Table `conversation_participants` : `conversation_id`, `user_id`.
- Table `messages` : `id`, `conversation_id`, `sender_id`, `content`, `is_read`, `created_at`.

### Components
- **MessageBubble** : Bulle stylisée (Blue gradient pour "Me", Zinc pour "Others").
- **UserAvatar** : Avec indicateur de présence (optionnel).

## Validation Criteria

### Functional Requirements
- [ ] Les utilisateurs peuvent démarrer une conversation en cherchant un email MDS.
- [ ] Les messages s'affichent instantanément sans rafraîchir la page (WebSocket).
- [ ] Un message contenant un mot banni est bloqué et notifié à l'expéditeur.
- [ ] Les notifications de nouveaux messages s'affichent même hors de la page messagerie.

### Technical Requirements
- [ ] TypeScript compile sans erreurs sur le front.
- [ ] Les requêtes sont authentifiées via JWT.
- [ ] Le backend rejette les messages si l'IP n'est pas celle de MDS (pour ROLE_SIMPLE).

### Testing Steps
1. Se connecter avec deux comptes différents.
2. Envoyer un message du Compte A vers le Compte B.
3. Vérifier la réception en temps réel sur le Compte B.
4. Tenter d'envoyer un message "toxique" et vérifier le blocage IA.
5. Se déconnecter du WiFi MDS et vérifier que l'envoi est impossible pour un membre simple.
