---
title: "Exemples de Payloads"
date: 2026-03-10
draft: false
weight: 2
---

## 🔑 Authentification

### Demande de MagicLink
**POST** `/api/auth/magic-link`
```json
{
  "email": "remi.moul@my-digital-school.org"
}
```

### Réponse de Vérification
**GET** `/api/auth/verify?token=XYZ`
```json
{
  "token": "eyJhbGciOiJIUzI1NiJ9...",
  "user": {
    "id": "1a964fa8-2c8e-4983-9b61-88daf5fec68e",
    "email": "remi.moul@my-digital-school.org",
    "displayName": "remi moul",
    "handle": "@rmoul",
    "role": "SIMPLE",
    "campus": "MDS Paris"
  }
}
```

## 📝 Scoops (Posts)

### Création d'un Scoop
**POST** `/api/posts`
```json
{
  "content": "Super conférence sur le Web3 ce matin ! 🚀",
  "imageUrl": "https://images.unsplash.com/photo-123456",
  "channelId": "550e8400-e29b-41d4-a716-446655440000"
}
```

## 💬 Messagerie

### Envoi d'un Message
**POST** `/api/conversations/{id}/messages`
```json
{
  "content": "Salut, tu as pu récupérer les notes du cours ?"
}
```

## 👤 Profil Utilisateur

### Mise à jour du Profil
**PATCH** `/api/users/me`
```json
{
  "displayName": "Rémi M.",
  "bio": "Passionné par le développement Java & React.",
  "handle": "@rmoul_dev",
  "campus": "MDS Paris"
}
```
