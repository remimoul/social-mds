# Gemini Project Context

## 🎯 Objectif du Projet

Ce projet est une application web de gestion de stock développée en **Next.js 16** avec **Tailwind CSS**. L'objectif est d'aider les petits commerçants à suivre leurs ventes en temps réel.

## 🛠️ Stack Technique

- **Frontend :** React, Next.js (App Router), TypeScript.
- **Backend :** JavaSpringBoot avec avec une base de données PostgreSQL.
- **Style :** Tailwind CSS + Radix UI.

## 📜 Règles de Code

- Utilise toujours des **Composants Fonctionnels** (Arrow Functions).
- Favorise la clarté sur la concision : nomme les variables de façon explicite.
- Toutes les réponses concernant le code doivent être en **français**, mais les commentaires dans le code doivent être en **anglais**.
- Priorise l'accessibilité (ARIA labels).

## 📂 Structure du Dossier

- `/src/components` : Composants réutilisables.
- `/src/app` : Routes et pages (App Router).
- `/src/hooks` : Logique personnalisée React.

## 🧪 Tests

- Nous utilisons **Jest** et **React Testing Library**.
- Chaque nouveau composant doit avoir un fichier de test `.test.tsx` associé.

## 🔌 Intégrations MCP

- Utilise le serveur `filesystem` pour lire les logs dans `/logs`.
- Utilise le serveur `github` pour vérifier l'état des Pull Requests avant de proposer une modification.
- Utilise le serveur `Context7` pour obtenir la documentation à jour des bibliothèques et frameworks utilisés.
- Utilise le serveur `neon` pour gérer les bases de données PostgreSQL serverless.
