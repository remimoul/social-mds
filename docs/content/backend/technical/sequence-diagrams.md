---
title: "Diagrammes de Séquence"
date: 2026-03-10
draft: false
weight: 6
---

Cette section détaille les flux d'exécution pour les fonctionnalités critiques de la plateforme.

## 🔑 Authentification MagicLink

Ce diagramme illustre le processus de connexion sans mot de passe.

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant Frontend
    participant Backend
    participant DB as Base de Données
    participant SMTP as Service Email

    User->>Frontend: Saisit son email MDS
    Frontend->>Backend: POST /api/auth/magic-link
    Backend->>DB: Vérifie si l'email est autorisé
    DB-->>Backend: Email valide (isAuthorized)
    Backend->>Backend: Génère un token unique (UUID)
    Backend->>DB: Enregistre le token (AuthToken)
    Backend->>SMTP: Envoie l'email avec le lien (?token=...)
    Backend-->>Frontend: 200 OK (Email envoyé)
    User->>SMTP: Clique sur le lien magique
    SMTP->>Frontend: Redirection vers /auth/callback?token=...
    Frontend->>Backend: GET /api/auth/verify?token=...
    Backend->>DB: Valide et supprime le token
    Backend->>Backend: Génère un JWT
    Backend-->>Frontend: 200 OK (JWT + User Info)
    Frontend->>User: Connecté au Dashboard
```

---

---
## 📝 Publication d'un Scoop (Asynchrone via Kafka)

Ce diagramme illustre le nouveau flux asynchrone permettant une réponse ultra-rapide au client.

```mermaid
sequenceDiagram
    autonumber
    actor Student as Étudiant
    participant Frontend
    participant Backend
    participant Kafka as Topic 'posts'
    participant Mod as Moderation Consumer
    participant DB as Base de Données

    Student->>Frontend: Rédige un scoop et clique sur "Publier"
    Frontend->>Backend: POST /api/posts
    Backend->>Backend: Vérifie IP WiFi MDS
    Backend->>DB: Sauvegarde Scoop (Status: PENDING)
    Backend->>Kafka: Émet 'PostCreatedEvent'
    Backend-->>Frontend: 201 Created (Réponse immédiate)
    Frontend->>Student: "Votre scoop est en cours de validation"

    Note over Kafka,Mod: Traitement asynchrone (Background)
    
    Kafka->>Mod: Consomme 'PostCreatedEvent'
    Mod->>Mod: Analyse IA / Mots bannis
    Mod->>DB: Met à jour le status (VISIBLE/REJECTED)
    Mod->>Mod: Déclenche notif si nécessaire
```

---

## 💬 Messagerie en Temps Réel (WebSockets)

Flux simplifié de l'envoi d'un message entre deux utilisateurs.

```mermaid
sequenceDiagram
    autonumber
    actor Alice
    participant WS as WebSocket Broker
    participant Backend
    participant DB as Base de Données
    actor Bob

    Alice->>WS: SEND /app/chat/{convId} (Message)
    WS->>Backend: MessageMapping
    Backend->>Backend: Vérifie IP & Rôle
    Backend->>DB: Enregistre le Message
    Backend->>WS: convertAndSend /topic/conversation/{convId}
    WS-->>Bob: Nouveau Message (Push)
    WS-->>Alice: Nouveau Message (Acknowledge)
```

---

## 🛡️ Workflow de Modération (Alain)

Processus de validation humaine d'un contenu signalé.

```mermaid
sequenceDiagram
    autonumber
    actor Alain as Alain (Admin)
    participant Frontend
    participant Backend
    participant DB as Base de Données

    Alain->>Frontend: Accède au Dashboard Modération
    Frontend->>Backend: GET /api/admin/moderation/pending
    Backend->>DB: Liste les posts status='PENDING'
    DB-->>Backend: Liste des scoops
    Backend-->>Frontend: 200 OK
    Alain->>Frontend: Clique sur "Approuver"
    Frontend->>Backend: PATCH /api/admin/moderation/posts/{id} (status=VISIBLE)
    Backend->>DB: Update Post Status
    Backend-->>Frontend: 200 OK (Post mis à jour)
    Frontend->>Alain: Post publié dans le feed global
```
