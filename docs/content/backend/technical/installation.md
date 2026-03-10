---
title: "Installation Locale"
date: 2026-03-10
draft: false
weight: 3
---

## 📋 Pré-requis

Avant de commencer, assurez-vous d'avoir installé les outils suivants sur votre machine :

- **Java 21** (LTS)
- **Maven 3.9+** (ou utilisez le wrapper `./mvnw` inclus)
- **PostgreSQL** (optionnel si utilisation de Docker)
- **Docker & Docker Compose** (recommandé pour un lancement rapide)

## 🚀 Lancement Rapide (Docker)

Le moyen le plus simple de lancer tout l'écosystème MyDigitalScoop :

```bash
docker-compose up --build
```

Cela lancera le backend sur `http://localhost:8080` et le frontend sur `http://localhost:3000`.

## 🛠️ Développement (Maven)

Pour travailler spécifiquement sur le backend :

1.  **Naviguer dans le dossier :**
    ```bash
    cd back
    ```

2.  **Configurer les variables d'environnement :**
    Créez un fichier `.env` ou exportez les variables nécessaires (voir `application.properties`).

3.  **Lancer l'application :**
    ```bash
    ./mvnw spring-boot:run
    ```

## 🧪 Tests & Qualité

Pour exécuter la suite de tests automatisés :

```bash
./mvnw test
```

## 📚 Accès Swagger

Une fois l'application lancée, la documentation interactive est disponible à l'adresse :
[http://localhost:8080/swagger-ui/index.html](http://localhost:8080/swagger-ui/index.html)
