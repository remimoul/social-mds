---
title: "Schéma de Base de Données"
date: 2026-03-10
draft: false
weight: 4
---

## 📊 Diagramme Entité-Relation (ERD)

Le schéma suivant représente l'organisation des données de MyDigitalScoop.

```mermaid
erDiagram
    USER ||--o{ POST : "publie"
    USER ||--o{ MESSAGE : "envoie"
    USER }|--o{ CONVERSATION : "participe"
    USER }|--o{ BADGE : "possède"
    CONVERSATION ||--o{ MESSAGE : "contient"
    
    USER {
        uuid id PK
        string email
        string display_name
        string handle
        string role
        string role_display
        string campus
        text bio
        string avatar_url
        long view_count
        datetime created_at
    }

    POST {
        uuid id PK
        uuid user_id FK
        text content
        string image_url
        string channel_id
        string ip_address
        string status
        long view_count
        datetime created_at
    }

    MESSAGE {
        uuid id PK
        uuid conversation_id FK
        uuid sender_id FK
        text content
        string ip_address
        string status
        datetime created_at
    }

    CONVERSATION {
        uuid id PK
        datetime created_at
        datetime updated_at
    }

    BADGE {
        uuid id PK
        string name
        string description
        string icon_url
    }

    AUTHORIZED_EMAIL {
        uuid id PK
        string email
        boolean is_vip
        boolean is_admin
    }

    AUTH_TOKEN {
        uuid id PK
        string token
        string email
        datetime expiry_date
    }

    BANNED_WORD {
        uuid id PK
        string word
    }
```

## 🗄️ Description des Tables

### `users`
Stocke les informations de profil et les préférences des membres de la communauté.
- **`handle`** : Identifiant unique commençant par `@` (ex: @jdoe).
- **`role`** : Rôle technique (`SIMPLE`, `VIP`, `ADMIN`).
- **`role_display`** : Libellé affiché sur le profil (ex: "B3 Digital").

### `posts`
Contient tous les scoops publiés sur la plateforme.
- **`status`** : Gère la visibilité (`VISIBLE`, `PENDING_MODERATION`, `REJECTED`).
- **`channel_id`** : Identifiant optionnel pour regrouper les posts par thématique.

### `conversations` & `messages`
Gère la messagerie privée.
- Les conversations sont multidirectionnelles (via une table de jointure `conversation_participants`).
- Chaque message est rattaché à une conversation et à un expéditeur.

### `authorized_emails`
La "Mailing List" MDS. C'est ici que sont définis les accès autorisés avant même la création d'un compte.

### `auth_tokens`
Stocke les jetons temporaires générés pour le système MagicLink (validité de 15 minutes).

### `badges`
Table de référence pour les distinctions attribuées aux utilisateurs (via table de jointure `user_badges`).

### `banned_words`
Liste des termes interdits utilisée par le service de modération automatique.
