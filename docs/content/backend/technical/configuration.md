---
title: "Configuration & Environnement"
date: 2026-03-10
draft: false
weight: 5
---

Ce document liste les variables d'environnement configurées dans le fichier `application.properties` du backend.

## 📋 Table des Matières

- [Database Configuration](#database-configuration)
- [Application & Server](#application--server)
- [Security & Authentication](#security--authentication)
- [Mail Configuration](#mail-configuration)
- [MDS Specific Configuration](#mds-specific-configuration)

---

## Database Configuration

Le backend utilise les propriétés Spring Boot standard pour la connexion PostgreSQL.

| Variable (Env) | Propriété Spring             | Description                    | Valeur par défaut                       |
| :------------- | :--------------------------- | :----------------------------- | :-------------------------------------- |
| -              | `spring.datasource.url`      | URL JDBC de la base de données | `jdbc:postgresql://...neon.tech/neondb` |
| -              | `spring.datasource.username` | Utilisateur de la base         | `neondb_owner`                          |
| -              | `spring.datasource.password` | Mot de passe de la base        | `npg_4jwz...`                           |

---

## Application & Server

| Variable (Env) | Propriété Spring          | Description                    | Valeur par défaut       |
| :------------- | :------------------------ | :----------------------------- | :---------------------- |
| -              | `server.port`             | Port d'écoute du serveur       | `8080`                  |
| `BASE_URL`     | `mds.magic-link.base-url` | URL du frontend pour les liens | `http://localhost:3000` |

---

## Security & Authentication

MyDigitalScoop supporte à la fois une validation JWT via un serveur externe et une génération locale.

| Variable (Env) | Propriété Spring                                       | Description                          | Valeur par défaut                 |
| :------------- | :----------------------------------------------------- | :----------------------------------- | :-------------------------------- |
| -              | `app.jwt.secret`                                       | Clé secrète pour la signature locale | `votre_secret_tres_long_...`      |
| -              | `app.jwt.expiration`                                   | Durée de validité du token (ms)      | `86400000` (24h)                  |
| -              | `spring.security.oauth2.resourceserver.jwt.issuer-uri` | Émetteur pour validation externe     | `https://auth.mydigitalscoop.com` |

---

## Mail Configuration (SMTP)

| Variable (Env)  | Propriété Spring       | Description                 | Valeur par défaut      |
| :-------------- | :--------------------- | :-------------------------- | :--------------------- |
| `MAIL_USERNAME` | `spring.mail.username` | Login du compte SMTP        | `your-email@gmail.com` |
| `MAIL_PASSWORD` | `spring.mail.password` | Mot de passe / App Password | `your-app-password`    |
| -               | `spring.mail.host`     | Serveur hôte SMTP           | `smtp.gmail.com`       |
| -               | `spring.mail.port`     | Port SMTP                   | `587`                  |

---

## MDS Specific Configuration

### Domaines & Réseau

| Variable (Env)           | Propriété Spring           | Description                     | Valeur par défaut              |
| :----------------------- | :------------------------- | :------------------------------ | :----------------------------- |
| `MDS_AUTHORIZED_DOMAINS` | `app.auth.allowed-domains` | Domaines emails autorisés       | `my-digital-school.org,mds.fr` |
| `MDS_WIFI_IP_RANGES`     | `app.mds.wifi.ips`         | Liste blanche d'IPs (WiFi)      | `127.0.0.1, ::1, 192.168.1.1`  |
| -                        | `mds.wifi.ip.prefix`       | Préfixe IP pour le réseau école | `10.0.`                        |

---

## 🔒 Sécurité des données sensibles

⚠️ **Attention** : Les valeurs par défaut présentes dans `application.properties` sont destinées au développement. Pour un déploiement en production, vous **devez** surcharger les variables suivantes via votre environnement :

1. `MAIL_PASSWORD` : Utilisez un token d'application.
2. `app.jwt.secret` : Utilisez une chaîne aléatoire complexe.
3. `spring.datasource.password` : Ne jamais laisser le mot de passe Neon en clair dans le repo.
