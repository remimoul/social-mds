---
title: "Endpoints API"
date: 2026-03-10
draft: false
weight: 1
---

## 🚀 Documentation Interactive (Swagger)

Pour tester l'API en temps réel et consulter les schémas de données détaillés, accédez à l'interface Swagger UI (lorsque le backend est lancé) :

👉 **[http://localhost:8080/swagger-ui/index.html](http://localhost:8080/swagger-ui/index.html)**

---

## 🔑 Authentification (`/api/auth`)

| Méthode | Route | Description | Auth |
| :--- | :--- | :--- | :--- |
| `POST` | `/magic-link` | Demande un lien magique (corps: `email`) | Non |
| `GET` | `/verify` | Valide le token MagicLink et retourne le JWT | Non |

## 📝 Posts & Scoops (`/api/posts`)

| Méthode | Route | Description | Auth |
| :--- | :--- | :--- | :--- |
| `GET` | `/feed` | Récupère le flux global de scoops visibles | Oui |
| `POST` | `/` | Publie un scoop (corps: `content`, `imageUrl`, `channelId`) | Oui (WiFi MDS) |
| `GET` | `/{id}` | Détails d'un scoop + incrément de vue | Oui |

## 💬 Messagerie (`/api/conversations`)

| Méthode | Route | Description | Auth |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | Liste les conversations de l'utilisateur | Oui |
| `POST` | `/direct/{userId}` | Démarre une conversation avec un autre utilisateur | Oui |
| `GET` | `/{id}/messages` | Historique des messages d'une conversation | Oui |
| `POST` | `/{id}/messages` | Envoie un message dans une conversation | Oui (WiFi MDS) |

## 👤 Utilisateurs & Profils (`/api/users` & `/api/profiles`)

| Méthode | Route | Description | Auth |
| :--- | :--- | :--- | :--- |
| `GET` | `/users/me` | Récupère mes informations de profil | Oui |
| `PATCH` | `/users/me` | Met à jour mes informations (bio, avatar, handle) | Oui |
| `GET` | `/profiles/{id}` | Voir le profil public d'un autre utilisateur | Oui |

## 👨‍💼 Administration (`/api/admin`) - Rôle ADMIN requis

| Méthode | Route | Description |
| :--- | :--- | :--- |
| `POST` | `/mailing-list` | Autoriser un nouvel email |
| `POST` | `/banned-words` | Ajouter un mot à la liste noire |
| `GET` | `/moderation/pending` | Liste des contenus en attente de modération |
| `PATCH` | `/moderation/posts/{id}` | Valider ou Supprimer un scoop |
| `GET` | `/stats` | Statistiques globales de la plateforme |
