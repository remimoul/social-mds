---
title: "Modération IA & Humaine"
date: 2026-03-10
draft: false
weight: 1
---

## 🤖 Modération Automatisée

Chaque scoop ou message envoyé sur la plateforme passe par un filtre intelligent :

### 1. Liste Noire de Mots-Clés
- Les mots stockés dans la table `banned_words` (gérée par l'administrateur) sont automatiquement bloqués.
- Si un mot banni est détecté, le contenu est immédiatement mis en quarantaine (`status = PENDING_MODERATION`).

### 2. Analyse de Toxicité
- Le `ModerationService` peut être configuré pour appeler une API d'analyse de sentiment.
- Un score de toxicité trop élevé déclenche également un signalement (Flag).

## 👨‍💼 Modération Humaine (Dashboard Alain)

Les contenus signalés n'apparaissent pas dans le flux public. Alain peut effectuer les actions suivantes :

- **APPROVE :** Le scoop devient `VISIBLE` et apparaît instantanément dans le feed de tous les utilisateurs.
- **REJECT :** Le scoop est marqué comme rejeté et n'apparaîtra jamais.
- **BAN USER :** (En option) Désactiver temporairement ou définitivement l'accès d'un utilisateur récalcitrant.

## ⚙️ Workflow de Publication
1. Utilisateur -> `POST /api/posts`
2. Backend -> `ModerationService.scan()`
3. Si OK -> `VISIBLE` (Apparaît dans le feed)
4. Si Pas OK -> `PENDING` (Apparaît dans `/admin/moderation/pending`)
