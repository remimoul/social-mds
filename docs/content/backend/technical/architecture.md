---
title: "Architecture Technique"
date: 2026-03-10
draft: false
weight: 1
---

## 🛠️ Stack Technologique Backend

Le backend de **MyDigitalScoop** est conçu pour être performant, sécurisé et modulaire.

| Composant | Technologie |
| :--- | :--- |
| **Framework** | Java Spring Boot 3.4.2 |
| **Langage** | Java 21 (LTS) |
| **Base de données** | PostgreSQL (Hébergée sur Neon AWS) |
| **Authentification** | MagicLink + JWT (JSON Web Token) |
| **Temps Réel** | WebSockets (STOMP + SockJS) |
| **Sécurité** | Spring Security 6.x |
| **API Documentation** | Swagger / OpenAPI 3.0 |

## 📂 Structure du Projet (Packages)

Le code est organisé de manière standard pour assurer une séparation claire des responsabilités :

- **`com.mds.social.model`** : Entités JPA (User, Post, Message, etc.) représentant le schéma de données.
- **`com.mds.social.repository`** : Interfaces Spring Data JPA pour l'accès à la base de données.
- **`com.mds.social.service`** : Logique métier (Vérification IP, Modération IA, AuthService).
- **`com.mds.social.controller`** : Points d'entrée de l'API REST (Auth, Post, Chat, User, Admin).
- **`com.mds.social.dto`** : Objets de transfert de données pour l'entrée/sortie de l'API.
- **`com.mds.social.security`** : Filtres et configuration pour la gestion des tokens JWT.

## ⚙️ Configuration Environnementale

L'application utilise un fichier `application.properties` qui supporte les variables d'environnement pour le déploiement :

- `spring.datasource.url` : Connexion à la base de données Neon.
- `app.jwt.secret` : Clé secrète pour la signature des tokens.
- `app.mds.wifi.ips` : Plages d'IPs autorisées pour la publication (Prefixe par défaut : `10.0.`).
- `spring.mail.host` : Serveur SMTP pour l'envoi des MagicLinks.
