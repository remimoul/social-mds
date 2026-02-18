# MyDigitalScoop - Schéma de Base de Données

Modèle de données relationnel pour la gestion des accès, du contenu et de la modération.

## 📊 Tables Principales

### 1. `users`
Stockage des membres de la communauté.
- `id`: UUID (PK)
- `email`: VARCHAR(255) (Unique, Indexé) - Email MDS uniquement.
- `role`: ENUM('SIMPLE', 'VIP', 'ADMIN') - 'ADMIN' réservé à Alain.
- `created_at`: TIMESTAMP
- `last_login`: TIMESTAMP

### 2. `authorized_emails` (Mailing List)
Liste blanche des adresses email autorisées à se connecter.
- `email`: VARCHAR(255) (PK)
- `added_at`: TIMESTAMP

### 3. `posts`
Contenu partagé sur le réseau social.
- `id`: UUID (PK)
- `author_id`: UUID (FK -> users.id)
- `content`: TEXT
- `ip_address`: VARCHAR(45) - IP lors du postage (pour vérification WiFi).
- `status`: ENUM('VISIBLE', 'PENDING', 'REJECTED') - Par défaut 'VISIBLE' si aucun flag IA.
- `created_at`: TIMESTAMP

### 4. `moderation_flags`
Alertes générées par l'IA sur les posts.
- `id`: UUID (PK)
- `post_id`: UUID (FK -> posts.id)
- `reason`: VARCHAR(255) - Ex: "Keyword Match", "Toxic Content".
- `confidence`: FLOAT - Score de confiance de l'IA (0.0 à 1.0).
- `flagged_at`: TIMESTAMP

### 5. `banned_words`
Dictionnaire des mots interdits géré par les Admins.
- `word`: VARCHAR(100) (PK)
- `severity`: INT

## 🔒 Sécurité & Intégrité
- **Indexation :** Index sur `posts.status` pour optimiser l'affichage du flux public.
- **Contraintes :** Suppression en cascade des `moderation_flags` si un post est supprimé par Alain.
