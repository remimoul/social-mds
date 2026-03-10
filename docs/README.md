# 📚 Documentation Inter-Meg Platform

Documentation officielle de la plateforme Inter-Meg basée sur **Hugo** et le thème **Relearn v8**.

## 🚀 Démarrage rapide

### Prérequis

- Docker et Docker Compose

### Lancement local (Serveur de développement)

```bash
cd docs
./manage-docs.sh dev
```

La documentation sera disponible avec rechargement automatique à : `http://localhost:1313`

### Commandes utiles

- `./manage-docs.sh init` : Initialise le thème Relearn.
- `./manage-docs.sh build` : Compile les fichiers statiques (production).
- `./manage-docs.sh clean` : Nettoie les caches et les fichiers générés.

## 📂 Structure du contenu

```
docs/
├── hugo.toml                # Configuration principale (TOML)
├── manage-docs.sh           # Script de gestion (Dev/Build/Clean)
├── Dockerfile               # Build Multi-stage (Hugo + Nginx)
├── docker-compose.yml       # Orchestration Docker (Image: hugomods/hugo)
├── content/                 # Contenu structuré
│   ├── _index.md           # Page d'accueil (Mode Chapter)
│   ├── 01-demarrage-rapide/ # Installation et prérequis
│   ├── 02-documentation-fonctionnelle/ # Guides Admin et Rapports
│   ├── 03-documentation-technique/    # Architecture, DB, Flux, PDF
│   └── 04-faq/              # Questions fréquentes
├── static/                  # Fichiers statiques (images, logo)
└── themes/                  # Thèmes Hugo
    └── hugo-theme-relearn/  # Thème Relearn v8+
```

## ✏️ Édition et Syntaxe

### Ajouter une page

1. Créez un dossier ou un fichier `.md` dans `docs/content/`.
2. Chaque dossier **doit** contenir un fichier `_index.md`.
3. Ajoutez le frontmatter YAML en haut du fichier :

```yaml
---
title: 'Titre de ma page'
weight: 10
---
```

### Fonctionnalités Spéciales (Relearn)

#### Notices (Info, Tip, Warning)
```markdown
{{% notice tip %}}
Ceci est un conseil utile !
{{% /notice %}}
```

#### Diagrammes de Séquence (Mermaid)
Les diagrammes sont rendus automatiquement :
```markdown
`​``mermaid
sequenceDiagram
    Alice->>Bob: Bonjour !
`​``
```

#### Tableaux de bord
Utilisez `chapter: true` dans le frontmatter pour les pages de garde de section.

## 🎨 Personnalisation

### Thèmes (Variantes)
La configuration supporte le mode clair, sombre et automatique via `hugo.toml` :
```toml
[[params.themeVariant]]
  identifier = "auto"
  auto = [ "relearn-light", "relearn-dark" ]
```

### Logo
Le logo est situé dans `docs/static/images/logo.png` et configuré via `params.logo`.

---

**Dernière mise à jour**: 23 février 2026  
**Stack**: Hugo v0.143.0 Extended | Relearn Theme v8.x | Docker  
**Status**: ✅ Opérationnel et stylisé
