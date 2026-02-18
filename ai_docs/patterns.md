# MyDigitalScoop - Design Patterns & Conventions

Patterns architecturaux utilisés pour garantir la robustesse de MyDigitalScoop.

## 🏗️ Backend (Spring Boot)

### 1. Strategy Pattern (Posting Rights)
Utilisé pour déterminer si un utilisateur a le droit de poster en fonction de son rôle et de son IP.
- `MdsNetworkStrategy`: Vérifie l'IP WiFi.
- `GlobalAccessStrategy`: Utilisé pour les VIP.

### 2. Observer Pattern (Moderation)
Lorsqu'un post est créé, plusieurs observateurs peuvent être notifiés :
- `KeywordFilterObserver`: Analyse les mots interdits.
- `AISentimentObserver`: Analyse la toxicité.

### 3. Security (MagicLink)
- Utilisation de tokens à usage unique (TTL court : 15 min).
- Stockage sécurisé des secrets JWT.

## 🎨 Frontend (Next.js)

### 1. Server Components vs Client Components
- **Server Components** par défaut pour le rendu des posts (SEO et performance).
- **Client Components** pour l'interactivité (Formulaire de post, Dashboards).

### 2. Composition Pattern
Utilisation de slots pour les Layouts complexes (Admin vs User).

## 💬 Conventions de Code
- **Langue :** Commentaires en **Anglais**, documentation et messages utilisateurs en **Français**.
- **Naming :** CamelCase pour JS/Java, Snake_case pour PostgreSQL.
