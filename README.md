# 🎓 MyDigitalScoop

**MyDigitalScoop** est le réseau social interne exclusif de **MyDigitalSchool**, conçu pour être "AI-native" avec une intégration profonde du **Model Context Protocol (MCP)**. Cette plateforme permet aux étudiants, intervenants et gestionnaires de partager et interagir dans un environnement sécurisé et modéré.

## ✨ Fonctionnalités Clés

- **🔐 Accès Restreint :** Authentification par MagicLink limitée à la mailing list officielle MDS
- **👥 Système de Rôles :** Membres Simples (WiFi école), VIP (partout), Admin (modération)
- **🤖 Modération Hybride :** IA automatisée + modération humaine (Alain)
- **📍 Contraintes Géographiques :** Vérification IP pour les restrictions de publication
- **🚀 Performance :** Interface rapide et responsive avec React 19 et Next.js 16
- **🔌 MCP Native :** Intégration native du Model Context Protocol pour l'extensibilité IA

## 🛠️ Stack Technique

### Frontend

- **Framework :** [Next.js 16](https://nextjs.org/) (App Router)
- **Langage :** [TypeScript](https://www.typescriptlang.org/)
- **UI :** [React 19](https://reactjs.org/)
- **Styling :** [Tailwind CSS 4](https://tailwindcss.com/) + [Framer Motion](https://www.framer.com/motion/)
- **Icônes :** [Lucide React](https://lucide.dev/)
- **Tooling :** [Biome](https://biomejs.dev/) (Linter & Formatter)

### Backend

- **Framework :** Java Spring Boot
- **Base de Données :** PostgreSQL
- **Authentification :** MagicLink + JWT

### Infrastructure & IA

- **AI Protocol :** [Model Context Protocol (MCP) SDK](https://modelcontextprotocol.io/)
- **Package Manager :** [pnpm](https://pnpm.io/)

## 🔐 Sécurité & Modération

### Accès Contrôlé

- **Mailing List :** Seules les adresses autorisées peuvent accéder à la plateforme
- **MagicLink :** Authentification sans mot de passe par token unique email
- **Rôles Différenciés :**
  - 🏫 **Membres Simples** : Publication WiFi MDS uniquement
  - ⭐ **VIP** : Publication partout (intervenants/BDE)
  - 👨‍💼 **Admin** : Accès modération + gestion complète

### Modération Intelligente

- **IA Automatisée :** Détection contenu inapproprié + bannissement mots-clés
- **Review Humaine :** Dashboard Alain pour validation/suppression
- **Flags Dynamiques :** Signalement automatique pour modération

## 🔌 Intégrations MCP

MyDigitalScoop agit comme **MCP Host** et se connecte à plusieurs serveurs :

- **`filesystem`** : Lecture des logs système
- **`github`** : Vérification PR avant modifications
- **`Context7`** : Documentation libraries/frameworks à jour
- **`neon`** : Gestion PostgreSQL serverless

### API Endpoints MCP

- `GET /api/mcp/tools` : Liste outils disponibles serveurs connectés
- `POST /api/mcp/execute` : Exécution outil spécifique

## 🚀 Démarrage Rapide

### Pré-requis

- [Node.js](https://nodejs.org/) (v20+)
- [pnpm](https://pnpm.io/) (v10+)
- [Java JDK](https://openjdk.org/) (v17+)
- [PostgreSQL](https://postgresql.org/) (v15+)

### Installation

```bash
# Frontend - Installer les dépendances
pnpm install

# Backend - Démarrer Spring Boot (dans un autre terminal)
cd back
mvn spring-boot:run

# Frontend - Serveur de développement
pnpm dev
```

Ouvrir [http://localhost:3000](http://localhost:3000) pour voir l'application.

## 📁 Structure du Projet

```
├── src/                    # Frontend Next.js
│   ├── app/               # App Router (pages & API)
│   ├── components/        # Composants réutilisables
│   └── hooks/            # Logique React personnalisée
├── back/                  # Backend Java Spring Boot
│   └── src/main/java/    # Code source Java
├── ai_docs/              # Documentation architecture
├── PRPs/                 # Product Requirements & Personas
├── concept_library/      # Bibliothèque concepts/templates
└── public/              # Assets statiques
```

## 🧪 Tests & Qualité

- **Tests :** Jest + React Testing Library
- **Linting :** Biome (performance + cohérence)
- **Types :** TypeScript strict mode
- **Accessibilité :** ARIA labels + standards WCAG

## 📋 Conventions de Développement

- **Composants :** Arrow Functions uniquement
- **Nommage :** Variables explicites (clarté > concision)
- **Langues :** Réponses FR, commentaires code EN
- **Styles :** `clsx` + `tailwind-merge` pour logique conditionnelle

## 📜 Licence

Privé. Tous droits réservés - MyDigitalSchool.
