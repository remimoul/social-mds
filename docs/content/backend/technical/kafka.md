---
title: "Infrastructure Kafka"
date: 2026-03-10
draft: false
weight: 7
---

## 🚀 Architecture Orientée Événements (EDA)

MyDigitalScoop utilise **Apache Kafka** pour transformer des processus synchrones lourds en flux asynchrones fluides et évolutifs.

### Pourquoi Kafka ?
- **Performance :** L'utilisateur reçoit une réponse immédiate après la création d'un scoop.
- **Découplage :** Le service de post ne dépend plus directement du service de modération ou de statistiques.
- **Résilience :** Si le service de modération est temporairement indisponible, les messages attendent dans Kafka sans perte de données.

## 🛠️ Configuration KRaft (No Zookeeper)

Nous utilisons Kafka en mode **KRaft**, une architecture moderne qui élimine le besoin de Zookeeper.

### Service Docker Compose
```yaml
kafka:
  image: bitnami/kafka:3.4.0
  environment:
    - KAFKA_CFG_PROCESS_ROLES=controller,broker
    - KAFKA_CFG_LISTENERS=PLAINTEXT://:9092,CONTROLLER://:9093
    - KAFKA_CFG_ADVERTISED_LISTENERS=PLAINTEXT://kafka:9092
```

## 📂 Topics & Événements

| Topic | Événement | Producteur | Consommateurs |
| :--- | :--- | :--- | :--- |
| `posts` | `PostCreatedEvent` | `PostService` | `ModerationConsumer`, `StatsConsumer` |
| `notifications` | `NotifyUserEvent` | `ModerationConsumer` | `NotificationService` |

## ⚙️ Paramètres Spring Boot

Les événements sont sérialisés en **JSON** pour une interopérabilité maximale.

```properties
spring.kafka.producer.value-serializer=org.springframework.kafka.support.serializer.JsonSerializer
spring.kafka.consumer.value-deserializer=org.springframework.kafka.support.serializer.JsonDeserializer
```
