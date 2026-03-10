---
title: "Monitoring & Tests Kafka"
date: 2026-03-10
draft: false
weight: 8
---

Cette page explique comment vérifier le bon fonctionnement du flux asynchrone et comment monitorer les échanges Kafka.

## 📊 Flux de Monitoring (Diagramme de Séquence)

Ce diagramme met en évidence les points d'observation (🔍) pour le débogage.

```mermaid
sequenceDiagram
    autonumber
    actor Dev as Développeur
    participant API as PostController
    participant Kafka as Broker Kafka
    participant Cons as ModerationConsumer
    participant DB as PostgreSQL

    Dev->>API: POST /api/posts (Content)
    API->>DB: INSERT post (status='PENDING')
    API->>Kafka: SEND PostCreatedEvent
    API-->>Dev: 🔍 HTTP 201 (Réponse Immédiate)

    Note over Kafka,Cons: Traitement asynchrone
    
    Kafka->>Cons: 🔍 Log: "Received post event..."
    Cons->>Cons: Modération IA / Mots bannis
    
    alt Contenu Valide
        Cons->>DB: UPDATE status='VISIBLE'
        Cons->>Cons: 🔍 Log: "Post is SAFE..."
    else Contenu Invalide
        Cons->>DB: UPDATE status='PENDING'
        Cons->>Cons: 🔍 Log: "Post is UNSAFE..."
    end

    Dev->>DB: 🔍 SELECT status FROM posts WHERE id=...
```

## 🛠️ Comment Tester le Flux

### 1. Créer un Scoop via l'API
Utilisez `curl` ou Swagger pour envoyer un nouveau post :
```bash
curl -X POST http://localhost:8080/api/posts \
     -H "Authorization: Bearer <votre_token>" \
     -H "Content-Type: application/json" \
     -d '{"content": "Ceci est un test Kafka ! 🚀"}'
```

### 2. Vérifier les Logs du Backend
Observez les logs en temps réel pour voir le passage de l'événement :
```bash
docker logs -f social-mds-backend
```
**Logs attendus :**
- `Publishing PostCreatedEvent to Kafka topic 'posts' ...`
- `ModerationConsumer: Received post created event ...`
- `ModerationConsumer: Post [ID] is SAFE. Setting status to VISIBLE.`

### 3. Vérifier l'état en Base de Données
Si vous utilisez Docker, connectez-vous à la DB :
```bash
docker exec -it social-mds-db psql -U social_user -d social_mds -c "SELECT id, content, status FROM posts ORDER BY created_at DESC LIMIT 1;"
```

## 🔍 Outils de Monitoring Kafka

### Voir les messages circuler (Docker)
Pour voir les messages bruts (JSON) passer dans le topic `posts` :
```bash
docker exec -it social-mds-kafka /opt/bitnami/kafka/bin/kafka-console-consumer.sh \
    --bootstrap-server localhost:9092 \
    --topic posts \
    --from-beginning
```

### Vérifier l'état du Cluster KRaft
```bash
docker exec -it social-mds-kafka /opt/bitnami/kafka/bin/kafka-metadata-shell.sh \
    --snapshot /bitnami/kafka/data/__cluster_metadata-0/00000000000000000000.index
```
