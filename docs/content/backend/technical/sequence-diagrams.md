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

## 📝 Publication d'un Scoop (Étudiant)

Ce diagramme montre la vérification stricte de l'adresse IP et le passage en modération.

```mermaid
sequenceDiagram
    autonumber
    actor Student as Étudiant
    participant Frontend
    participant Backend
    participant Mod as Service Modération (IA)
    participant DB as Base de Données

    Student->>Frontend: Rédige un scoop et clique sur "Publier"
    Frontend->>Backend: POST /api/posts (JWT + Payload)
    Backend->>Backend: Extrait l'IP (X-Forwarded-For)
    
    alt IP hors WiFi MDS (10.0.x.x)
        Backend-->>Frontend: 403 Forbidden (Hors Campus)
    else IP WiFi MDS OK
        Backend->>Mod: Scan du contenu (Mots bannis / IA)
        
        alt Contenu suspect
            Mod-->>Backend: Flagged
            Backend->>DB: Sauvegarde (Status: PENDING)
            Backend-->>Frontend: 201 Created (En attente de revue)
        else Contenu sain
            Mod-->>Backend: Clear
            Backend->>DB: Sauvegarde (Status: VISIBLE)
            Backend-->>Frontend: 201 Created (Publié)
        end
    end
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
