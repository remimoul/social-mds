---
title: "Sécurité & Accès"
date: 2026-03-10
draft: false
weight: 2
---

## 🔐 Système MagicLink (Passwordless)

MyDigitalScoop n'utilise pas de mots de passe traditionnels. L'accès est restreint à la liste blanche des emails officiels MyDigitalSchool.

1.  **Demande :** L'utilisateur saisit son email (@my-digital-school.org).
2.  **Vérification :** Le `AuthService` vérifie si l'email est dans `authorized_emails`.
3.  **Envoi :** Un token unique (valide 15 min) est envoyé par email via un lien magique.
4.  **Connexion :** En cliquant, le backend valide le token et génère un **JWT** pour la session.

## 📡 Filtrage Géographique (WiFi MDS)

Une règle de sécurité stricte est appliquée pour protéger l'image de l'école :

- **Membres SIMPLE (Étudiants) :** Peuvent consulter le feed partout, mais ne peuvent **publier (Scoops/Messages)** que s'ils sont connectés au réseau WiFi de l'école.
- **Membres VIP & ADMIN :** Ont une liberté totale de publication (WiFi ou Extérieur).

La détection s'appuie sur l'adresse IP source (Header `X-Forwarded-For` ou `RemoteAddr`).

## 🛡️ Modération Hybride

1.  **Automatique (IA) :** Chaque contenu est scanné par le `ModerationService`. S'il contient des mots bannis ou un score de toxicité élevé, son statut passe de `VISIBLE` à `PENDING_MODERATION`.
2.  **Humaine (Alain) :** Les administrateurs disposent d'un dashboard pour valider (`APPROVE`) ou supprimer (`REJECT`) les posts mis en quarantaine.
