---
title: "Cas d'Utilisation"
date: 2026-03-10
draft: false
weight: 3
---

Cette section détaille les parcours utilisateurs types et les règles métier appliquées à chaque étape.

## 1. Connexion via MagicLink

**Acteur :** Étudiant ou Intervenant (MDS)

| Étape | Action | Système |
| :--- | :--- | :--- |
| 1 | L'utilisateur saisit son email MDS sur la page de login. | Vérifie la présence de l'email dans la `mailing_list`. |
| 2 | L'email est validé par le système. | Génère un token unique et envoie un email via SMTP. |
| 3 | L'utilisateur clique sur le lien reçu dans sa boîte mail. | Valide le token (expire après 15 min). |
| 4 | Le token est valide. | Connecte l'utilisateur et renvoie un JWT. |

---

## 2. Publication d'un Scoop (Étudiant)

**Acteur :** Membre (Rôle SIMPLE)

**Contexte :** L'utilisateur veut partager une actualité sur le campus.

- **Scénario A : Sur le WiFi de l'école (IP 10.0.x.x)**
    - L'utilisateur clique sur "Publier".
    - Le backend détecte l'IP autorisée.
    - Le post est scanné par l'IA (Modération).
    - **Résultat :** Le scoop est publié et apparaît dans le feed.

- **Scénario B : Depuis l'extérieur (4G ou Domicile)**
    - L'utilisateur clique sur "Publier".
    - Le backend détecte une IP non-MDS.
    - **Résultat :** Publication refusée (Erreur 403) avec un message "Action autorisée uniquement depuis le campus".

---

## 3. Modération d'un contenu inapproprié

**Acteurs :** Étudiant (Auteur), IA (Filtre), Alain (Admin)

1. **Publication :** Un étudiant publie un scoop contenant un mot présent dans la `banned_words`.
2. **Détection :** Le `ModerationService` intercepte le mot et change le statut du post en `PENDING_MODERATION`.
3. **Quarantaine :** Le post est masqué pour tous les utilisateurs. Il apparaît uniquement dans le dashboard d'Alain.
4. **Décision :**
    - **Alain valide :** Le post repasse en `VISIBLE`.
    - **Alain rejette :** Le post est définitivement supprimé.

---

## 4. Démarrer une Conversation Privée

**Acteur :** Utilisateur VIP ou SIMPLE

1. **Recherche :** Un utilisateur consulte le profil d'un camarade.
2. **Action :** Clique sur le bouton "Message".
3. **Vérification :** Le système vérifie si une conversation existe déjà entre ces deux IDs.
    - Si non : Crée une nouvelle `Conversation` avec les 2 participants.
    - Si oui : Récupère la conversation existante.
4. **Échange :** Les messages sont envoyés en temps réel via WebSocket ou via l'API REST.

---

## 5. Gestion de la Mailing List

**Acteur :** Alain (Admin)

1. Alain reçoit une liste de nouveaux intervenants externes.
2. Il utilise l'endpoint `/api/admin/mailing-list` pour ajouter leurs emails.
3. Il coche l'option `isVip = true` pour ces adresses.
4. **Résultat :** Ces intervenants pourront désormais se connecter via MagicLink et poster des scoops depuis chez eux (sans restriction IP).
