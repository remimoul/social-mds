# Kafka Infrastructure & Asynchronous Events Integration PRP

## Goal
Transformer le processus actuel de création de post (synchrone) en une architecture asynchrone professionnelle, découplée et évolutive en utilisant Apache Kafka en mode KRaft.

## Why
1.  **Performance :** Réponse à l'utilisateur en quelques millisecondes en déléguant les tâches lourdes (modération IA, notifications, calculs de stats).
2.  **Résilience :** Découplage des services pour qu'une panne d'un module (ex: modération) ne bloque pas l'application principale.
3.  **Évolutivité :** Gestion des pics de trafic en mettant les événements en file d'attente (buffering).

## What
-   **Infrastructure :** Ajout d'un conteneur Kafka (mode KRaft) dans `docker-compose.yml`.
-   **Intégration Backend :** Ajout des dépendances Spring Kafka et configuration de la connexion.
-   **Flux orienté événements :**
    -   Lorsqu'un "Scoop" (Post) est créé, envoi d'un `PostCreatedEvent` dans un topic `posts`.
    -   Implémentation d'un `ModerationConsumer` pour traiter la modération de manière asynchrone.
    -   Implémentation d'un `StatsConsumer` pour mettre à jour les statistiques en temps réel.
    -   Mise en place d'un `NotificationConsumer` (simulation par logs) pour les futures notifications push.

## Technical Context

### Files to Reference (read-only)
-   `back/src/main/java/com/mds/social/service/PostService.java` - Logique de création actuelle.
-   `back/src/main/java/com/mds/social/service/ModerationService.java` - Logique de modération existante.
-   `back/src/main/java/com/mds/social/service/StatsService.java` - Calcul actuel des tendances.
-   `docker-compose.yml` - Configuration de l'infrastructure.
-   `back/pom.xml` - Gestion des dépendances.

### Files to Implement/Modify
-   `docker-compose.yml` - Ajouter le service `kafka` (image `confluentinc/cp-kafka:7.4.0` ou similaire compatible KRaft).
-   `back/pom.xml` - Ajouter la dépendance `spring-kafka`.
-   `back/src/main/resources/application.properties` - Configurer `bootstrap-servers` et les serializers JSON.
-   `back/src/main/java/com/mds/social/dto/events/PostCreatedEvent.java` - Nouveau DTO pour les événements.
-   `back/src/main/java/com/mds/social/service/PostService.java` - Modifier pour utiliser `KafkaTemplate`.
-   `back/src/main/java/com/mds/social/service/kafka/PostEventProducer.java` - Service dédié à la production d'événements.
-   `back/src/main/java/com/mds/social/service/kafka/ModerationConsumer.java` - Consumer pour la modération asynchrone.
-   `back/src/main/java/com/mds/social/service/kafka/StatsConsumer.java` - Consumer pour la mise à jour des tendances.

### Existing Patterns to Follow
-   Utilisation du pattern **Builder** (via `@Builder` ou implémentation manuelle) pour les modèles et DTOs.
-   Injection de dépendances par constructeur.
-   Logging via SLF4J/Logback.

## Implementation Details

### API/Endpoints
Aucun nouvel endpoint n'est requis. L'endpoint `POST /api/posts` existant verra simplement sa logique interne changer (devient non-bloquant).

### Infrastructure Details (Kafka KRaft)
Le service Kafka dans Docker doit être configuré avec les variables d'environnement suivantes pour KRaft :
-   `KAFKA_NODE_ID: 1`
-   `KAFKA_PROCESS_ROLES: 'broker,controller'`
-   `KAFKA_CONTROLLER_QUORUM_VOTERS: '1@localhost:9093'`
-   `KAFKA_LISTENERS: 'PLAINTEXT://0.0.0.0:9092,CONTROLLER://0.0.0.0:9093'`
-   `KAFKA_INTER_BROKER_LISTENER_NAME: 'PLAINTEXT'`
-   `KAFKA_CONTROLLER_LISTENER_NAMES: 'CONTROLLER'`

## Validation Criteria

### Functional Requirements
-   [ ] Un "Scoop" est sauvegardé immédiatement en DB avec le statut `PENDING_MODERATION`.
-   [ ] Le backend logue "Sending event to Kafka: ..." juste après la sauvegarde.
-   [ ] Le `ModerationConsumer` logue "Processing post: [ID]" peu après.
-   [ ] Le statut du post passe à `VISIBLE` (si sûr) en DB via le consumer.

### Technical Requirements
-   [ ] `docker-compose up` lance Kafka sans erreur.
-   [ ] Le backend se connecte à Kafka au démarrage.
-   [ ] Les messages Kafka sont sérialisés en JSON.
-   [ ] **Aucun** service `Zookeeper` dans le `docker-compose.yml` (Mode KRaft obligatoire).

### Testing Steps
1. Démarrer l'infrastructure : `docker-compose up -d`.
2. Créer un nouveau post via le frontend ou Postman.
3. Vérifier les logs du backend pour voir l'émission et la réception de l'événement.
4. Vérifier en base de données que le `status` du post est passé de `PENDING_MODERATION` à `VISIBLE` sans intervention manuelle.
