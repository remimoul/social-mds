---
title: "Configuration & Environnement"
date: 2026-03-10
draft: false
weight: 5
---

# Variables d'Environnement - Backend MyDigitalScoop

Ce document liste les variables d'environnement configurées dans le fichier `application.properties` du backend.

## 📋 Table des Matières

- [Database Configuration](#database-configuration)
- [Application & Server](#application--server)
- [Security & Authentication](#security--authentication)
- [Mail Configuration](#mail-configuration)
- [MDS Specific Configuration](#mds-specific-configuration)

---

## Database Configuration

Le backend utilise les propriétés Spring Boot standard pour la connexion PostgreSQL. Ces valeurs peuvent être surchargées par des variables d'environnement.

| Propriété Spring | Variable d'Environnement | Description | Valeur par défaut |
| :--- | :--- | :--- | :--- |
| `spring.datasource.url` | `SPRING_DATASOURCE_URL` | URL JDBC de la base de données | `jdbc:postgresql://localhost:5432/social_db` |
| `spring.datasource.username` | `SPRING_DATASOURCE_USERNAME` | Utilisateur de la base | `social_user` |
| `spring.datasource.password` | `SPRING_DATASOURCE_PASSWORD` | Mot de passe de la base | `social_password` |

---

## Application & Server

| Propriété Spring | Variable d'Environnement | Description | Valeur par défaut |
| :--- | :--- | :--- | :--- |
| `server.port` | - | Port d'écoute du serveur | `8080` |
| `mds.magic-link.base-url` | `BASE_URL` | URL du frontend pour les liens | `http://localhost:3000` |
| `app.security.cors.allowed-origins` | `ALLOWED_ORIGINS` | Liste des URLs autorisées (CORS) | `http://localhost:3000,http://127.0.0.1:3000,http://localhost:8080` |

---

## Security & Authentication

MyDigitalScoop supporte à la fois une validation JWT via un serveur externe et une génération locale.

| Propriété Spring | Variable d'Environnement | Description | Valeur par défaut |
| :--- | :--- | :--- | :--- |
| `app.jwt.secret` | - | Clé secrète pour la signature locale | `votre_secret_tres_long_...` |
| `app.jwt.expiration` | - | Durée de validité du token (ms) | `86400000` (24h) |
| `spring.security.oauth2.resourceserver.jwt.issuer-uri` | - | Émetteur pour validation externe | `https://auth.mydigitalscoop.com` |

---

## Mail Configuration (SMTP)

| Propriété Spring | Variable d'Environnement | Description | Valeur par défaut |
| :--- | :--- | :--- | :--- |
| `spring.mail.username` | `MAIL_USERNAME` | Login du compte SMTP | `your-email@gmail.com` |
| `spring.mail.password` | `MAIL_PASSWORD` | Mot de passe / App Password | `your-app-password` |
| `spring.mail.host` | - | Serveur hôte SMTP | `smtp.gmail.com` |
| `spring.mail.port` | - | Port SMTP | `587` |

---

## MDS Specific Configuration

### Domaines & Réseau

| Propriété Spring | Variable d'Environnement | Description | Valeur par défaut |
| :--- | :--- | :--- | :--- |
| `app.auth.allowed-domains` | `MDS_AUTHORIZED_DOMAINS` | Domaines emails autorisés | `my-digital-school.org,mds.fr` |
| `app.mds.wifi.ips` | `MDS_WIFI_IP_RANGES` | Liste blanche d'IPs (WiFi) | `127.0.0.1, ::1, 192.168.1.1` |
| `mds.wifi.ip.prefix` | - | Préfixe IP pour le réseau école | `10.0.` |

---

## 🔒 Sécurité des données sensibles

⚠️ **Attention** : Les valeurs par défaut présentes dans `application.properties` sont destinées au développement. Pour un déploiement en production, vous **devez** surcharger les variables suivantes via votre environnement :

1. `MAIL_PASSWORD` : Utilisez un token d'application.
2. `SPRING_DATASOURCE_PASSWORD` : Ne jamais laisser le mot de passe en clair dans le repo.
3. `SPRING_DATASOURCE_URL` : URL pointant vers votre instance de production (Neon, etc.).
