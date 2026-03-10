---
title: "Gestion des Rôles"
date: 2026-03-10
draft: false
weight: 2
---

## 🎭 Matrice des Permissions

Le backend de **MyDigitalScoop** utilise une gestion fine des droits basée sur trois rôles principaux :

| Action | SIMPLE (Étudiant) | VIP (Intervenant/BDE) | ADMIN (Alain) |
| :--- | :--- | :--- | :--- |
| **Voir le Feed** | ✅ Partout | ✅ Partout | ✅ Partout |
| **Poster un Scoop** | 🏠 WiFi MDS Uniquement | ✅ Partout | ✅ Partout |
| **Envoyer un DM** | 🏠 WiFi MDS Uniquement | ✅ Partout | ✅ Partout |
| **Éditer son Profil** | ✅ Oui | ✅ Oui | ✅ Oui |
| **Modérer les Posts** | ❌ Non | ❌ Non | ✅ Oui |
| **Gérer la Mailing List** | ❌ Non | ❌ Non | ✅ Oui |

## 👤 Détails des Rôles

### SIMPLE (Étudiant)
- C'est le rôle par défaut pour tout nouvel utilisateur autorisé.
- Soumis à la restriction géographique (WiFi de l'école) pour toute action de publication.

### VIP (Intervenant / Gestionnaire BDE)
- Accès privilégié.
- Peut poster et interagir depuis n'importe où (extérieur, domicile, 4G).
- Sert d'animateur principal pour la communauté.

### ADMIN (Modérateur Principal)
- Rôle attribué exclusivement aux modérateurs (comme Alain).
- Accès complet au Dashboard d'administration.
- Peut bypasser les filtres de modération automatique.
