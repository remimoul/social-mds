# Variables d'Environnement - Backend MyDigitalScoop

Ce document décrit toutes les variables d'environnement utilisées par le backend Spring Boot de MyDigitalScoop.

## 📋 Table des Matières

- [Database Configuration](#database-configuration)
- [Application Configuration](#application-configuration)
- [Security & Authentication](#security--authentication)
- [Mail Configuration](#mail-configuration)
- [MDS Specific Configuration](#mds-specific-configuration)
- [Frontend Integration](#frontend-integration)
- [Exemples de Configuration](#exemples-de-configuration)

---

## Database Configuration

### Variables Requises

| Variable            | Description                  | Valeur par défaut                                                                    | Exemple                                       |
| ------------------- | ---------------------------- | ------------------------------------------------------------------------------------ | --------------------------------------------- |
| `DATABASE_URL`      | URL de connexion PostgreSQL  | `jdbc:postgresql://ep-odd-wildflower-ab98e9zm-pooler.eu-west-2.aws.neon.tech/neondb` | `jdbc:postgresql://localhost:5432/social_mds` |
| `DATABASE_USER`     | Nom d'utilisateur de la base | `neondb_owner`                                                                       | `social_user`                                 |
| `DATABASE_PASSWORD` | Mot de passe de la base      | `npg_4jwzASKreIx8`                                                                   | `mon_mot_de_passe_securise`                   |

### Variables Docker Compose

| Variable            | Description                        | Valeur par défaut | Exemple       |
| ------------------- | ---------------------------------- | ----------------- | ------------- |
| `POSTGRES_USER`     | Utilisateur PostgreSQL (Docker)    | `social_user`     | `admin`       |
| `POSTGRES_PASSWORD` | Mot de passe PostgreSQL (Docker)   | `social_password` | `password123` |
| `POSTGRES_DB`       | Nom de la base PostgreSQL (Docker) | `social_mds`      | `mydatabase`  |

---

## Application Configuration

### Server

| Variable      | Description                 | Valeur par défaut | Exemple |
| ------------- | --------------------------- | ----------------- | ------- |
| `SERVER_PORT` | Port du serveur Spring Boot | `8080`            | `9090`  |

### JPA/Hibernate

Les configurations suivantes sont fixes mais peuvent être surchargées :

```properties
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.PostgreSQLDialect
```

---

## Security & Authentication

### OAuth2 & JWT

| Variable          | Description                           | Valeur par défaut                                       | Exemple                                             |
| ----------------- | ------------------------------------- | ------------------------------------------------------- | --------------------------------------------------- |
| `JWT_ISSUER`      | URL de l'émetteur JWT                 | `https://auth.mydigitalscoop.com`                       | `https://mon-auth-server.com`                       |
| `JWT_JWK_SET_URI` | URL du JWK Set pour la validation JWT | `https://auth.mydigitalscoop.com/.well-known/jwks.json` | `https://mon-auth-server.com/.well-known/jwks.json` |

---

## Mail Configuration

### Configuration SMTP

| Variable        | Description                     | Valeur par défaut      | Exemple                      |
| --------------- | ------------------------------- | ---------------------- | ---------------------------- |
| `MAIL_HOST`     | Serveur SMTP                    | `smtp.gmail.com`       | `smtp.outlook.com`           |
| `MAIL_PORT`     | Port SMTP                       | `587`                  | `465`                        |
| `MAIL_USERNAME` | Nom d'utilisateur email         | `your-email@gmail.com` | `noreply@mydigitalscoop.com` |
| `MAIL_PASSWORD` | Mot de passe email/app password | `your-app-password`    | `mon_app_password_gmail`     |

### Configuration MagicLink

Les paramètres suivants sont fixes :

```properties
mds.magic-link.expiration-minutes=15
mds.magic-link.sender-name=MyDigitalScoop
mds.magic-link.sender-email=${MAIL_USERNAME}
mds.magic-link.base-url=${FRONTEND_URL}
```

---

## MDS Specific Configuration

### Autorisation & WiFi

| Variable                 | Description                              | Valeur par défaut                       | Exemple                          |
| ------------------------ | ---------------------------------------- | --------------------------------------- | -------------------------------- |
| `MDS_AUTHORIZED_DOMAINS` | Domaines autorisés (séparés par virgule) | `my-digital-school.org,mds.fr`          | `mon-ecole.org,autre-domaine.fr` |
| `MDS_WIFI_IP_RANGES`     | Plages IP WiFi autorisées                | `127.0.0.1,0:0:0:0:0:0:0:1,192.168.1.1` | `192.168.1.0/24,10.0.0.0/8`      |
| `MDS_WIFI_IP_PREFIX`     | Préfixe IP WiFi MDS                      | `10.0.`                                 | `192.168.`                       |

---

## Frontend Integration

| Variable       | Description                           | Valeur par défaut       | Exemple                      |
| -------------- | ------------------------------------- | ----------------------- | ---------------------------- |
| `FRONTEND_URL` | URL du frontend pour les redirections | `http://localhost:3000` | `https://mydigitalscoop.com` |

---

## Exemples de Configuration

### 🛠️ Développement Local

```bash
# .env.local
DATABASE_URL=jdbc:postgresql://localhost:5432/social_mds_dev
DATABASE_USER=dev_user
DATABASE_PASSWORD=dev_password
FRONTEND_URL=http://localhost:3000
MAIL_HOST=smtp.gmail.com
MAIL_USERNAME=dev@mydigitalscoop.com
MAIL_PASSWORD=votre_app_password_gmail
JWT_ISSUER=https://auth-dev.mydigitalscoop.com
MDS_AUTHORIZED_DOMAINS=my-digital-school.org,mds.fr,localhost
```

### 🚀 Production

```bash
# .env.production
DATABASE_URL=jdbc:postgresql://prod-db-server:5432/social_mds_prod
DATABASE_USER=prod_user
DATABASE_PASSWORD=mot_de_passe_très_sécurisé
FRONTEND_URL=https://mydigitalscoop.com
MAIL_HOST=smtp.sendgrid.net
MAIL_USERNAME=apikey
MAIL_PASSWORD=SG.votre_api_key_sendgrid
JWT_ISSUER=https://auth.mydigitalscoop.com
MDS_AUTHORIZED_DOMAINS=my-digital-school.org,mds.fr
MDS_WIFI_IP_RANGES=10.0.0.0/8,192.168.1.0/24
```

### 🐳 Docker Compose

```bash
# .env (pour docker-compose)
DOCKERHUB_USERNAME=votre_username
POSTGRES_USER=social_user
POSTGRES_PASSWORD=secure_password_123
POSTGRES_DB=social_mds
FRONTEND_URL=http://localhost:3000
JAVA_BACK_API_URL=http://localhost:8080
MAIL_USERNAME=noreply@mydigitalscoop.com
MAIL_PASSWORD=votre_app_password
JWT_ISSUER=https://auth.mydigitalscoop.com
MDS_AUTHORIZED_DOMAINS=my-digital-school.org,mds.fr
```

---

## 🔒 Sécurité

### Variables Sensibles

⚠️ **Attention** : Les variables suivantes contiennent des informations sensibles et ne doivent **JAMAIS** être committées dans le code source :

- `DATABASE_PASSWORD`
- `POSTGRES_PASSWORD`
- `MAIL_PASSWORD`
- `JWT_*` (si utilisant des secrets)

### Bonnes Pratiques

1. **Utilisez des gestionnaires de secrets** en production (AWS Secrets Manager, Azure Key Vault, etc.)
2. **Chiffrez les variables sensibles** dans vos pipelines CI/CD
3. **Utilisez des files .env locaux** pour le développement (ajoutés au .gitignore)
4. **Rotez régulièrement** les mots de passe et tokens d'accès
5. **Utilisez des App Passwords** pour Gmail au lieu de votre mot de passe principal

---

## 📝 Notes

- Toutes les variables avec des valeurs par défaut peuvent être omises si les valeurs conviennent
- Le format `${VARIABLE_NAME:default_value}` permet de définir une valeur par défaut
- Pour Docker Compose, créez un fichier `.env` à la racine du projet
- Les variables d'environnement surchargent toujours les valeurs du fichier `application.properties`
