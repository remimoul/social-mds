# MyDigitalScoop - Architecture du Système

Bienvenue dans la documentation d'architecture de **MyDigitalScoop**, le réseau social interne exclusif de MyDigitalSchool.

## 🏗️ Vue d'Ensemble

L'application repose sur une architecture découplée :

- **Frontend :** Next.js 16 (App Router) hébergé sur Vercel.
- **Backend :** API Java Spring Boot hébergée séparément.
- **Base de Données :** PostgreSQL pour le stockage persistant.

## 🔐 Authentification & Accès

### Accès Restreint

L'accès est strictement limité aux personnes figurant sur la **mailing list officielle de MDS**.

### Méthode MagicLink

- Pas de mot de passe traditionnel.
- L'utilisateur saisit son email MDS.
- Le backend vérifie la présence dans la mailing list et envoie un **MagicLink** (token unique par mail).
- La session est validée via un JWT (JSON Web Token).

## 👥 Rôles & Permissions

Le système distingue deux types de membres avec des règles de postage spécifiques basées sur la géolocalisation réseau :

| Rôle              | Description                      | Permission de Poster                      |
| ----------------- | -------------------------------- | ----------------------------------------- |
| **Membre Simple** | Étudiants de l'école.            | **Uniquement via le WiFi de MDS.**        |
| **VIP**           | Intervenants, Gestionnaires BDE. | **Partout** (WiFi école + extérieur).     |
| **Admin (Alain)** | Modérateur humain principal.     | Partout + Accès aux outils de modération. |

### Vérification du WiFi

Le backend valide l'adresse IP publique de la requête lors de la publication d'un contenu pour les membres simples. Si l'IP ne correspond pas aux plages IP connues de l'école, le post est refusé.

## 🤖 Système de Modération

### Modération par IA (Premier Filtre)

Chaque contenu posté passe par un service de modération IA :

- **Bannissement de mots-clés :** Liste noire de termes interdits.
- **Flagging automatique :** Détection automatique de contenus inappropriés (haineux, toxiques).
- **Statut :** Les contenus douteux sont mis "En attente" pour revue humaine.

### Modération Humaine (Alain)

Un accès spécial "Back-office Modérateur" est prévu pour **Alain** :

- Vue consolidée des contenus "flaggés" par l'IA.
- Pouvoir de valider, supprimer un post ou bannir temporairement un utilisateur.

## 🛠️ Stack Technique & Flux

1. **Frontend (Next.js)** -> Requête POST avec coordonnées/IP.
2. **Backend (Spring Boot)** -> Vérification Rôle/WiFi.
3. **Service IA** -> Analyse du texte/image (Flagging).
4. **PostgreSQL** -> Persistance du post avec statut `VISIBLE` ou `PENDING_MODERATION`.
