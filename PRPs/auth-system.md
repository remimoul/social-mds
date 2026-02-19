# Authentification & Système de Rôles PRP

## Goal
Mettre en place un système d'accès sécurisé sans mot de passe (Magic Link) réservé aux membres de la mailing list officielle, avec une gestion différenciée des permissions de postage basée sur la localisation réseau (WiFi MDS).

## Why
Garantir que seuls les membres de la communauté MyDigitalSchool accèdent au réseau social et maintenir l'intégrité des publications "campus" en limitant les posts des étudiants à leur présence physique sur site.

## What
- **Landing Page de Connexion** : Saisie de l'email MDS uniquement.
- **Service de Magic Link** : Génération et envoi de liens de connexion uniques.
- **Gestion des Rôles** :
    - **Simple Member** (Étudiant) : Publication autorisée uniquement via l'IP de l'école.
    - **VIP** (Intervenant/BDE) : Publication autorisée partout.
- **Mailing List (Whitelist)** : Table de référence des emails autorisés.

## Technical Context

### Files to Reference (read-only)
- `ai_docs/architecture.md` - Section "Accès Restreint" et "Vérification WiFi".
- `ai_docs/database.md` - Schéma des tables `users` et `authorized_emails`.

### Files to Implement/Modify

#### Backend (Java Spring Boot)
- **Dependencies** : Ajouter `spring-boot-starter-security`, `spring-boot-starter-mail` et `jjwt`.
- `com.mds.social.model.User` : Entité avec `email` et `role` (Enum).
- `com.mds.social.model.AuthToken` : Stockage temporaire des Magic Link tokens.
- `com.mds.social.security.JwtService` : Gestion de la création et validation des JWT.
- `com.mds.social.service.AuthService` : Logique de vérification de la mailing list et envoi d'emails.
- `com.mds.social.service.IpVerificationService` : Service pour comparer l'IP de la requête aux plages IP MDS.
- `com.mds.social.controller.AuthController` : Endpoints `/auth/login` (demande) et `/auth/verify` (validation).

#### Frontend (Next.js)
- `src/app/login/page.tsx` : Interface de saisie de l'email.
- `src/app/auth/callback/page.tsx` : Route de capture du token et stockage du JWT (Cookie/LocalStorage).
- `src/hooks/useAuth.ts` : Hook pour accéder à l'état de l'utilisateur et au rôle.

### Existing Patterns to Follow
- **Validation** : Vérifier que l'email finit par `@mydigitalschool.com` côté front et back.
- **Style** : Utiliser les composants Glassmorphism déjà présents sur la Home (`src/app/page.tsx`).

## Implementation Details

### API Endpoints
- `POST /api/auth/magic-link` : Prend l'email, vérifie la whitelist, génère le token et envoie le mail.
- `GET /api/auth/verify?token=...` : Valide le token, crée l'utilisateur s'il n'existe pas, retourne un JWT.
- `GET /api/auth/me` : Retourne les infos de l'utilisateur connecté.

### IP Verification Logic
Le backend doit récupérer l'IP via `X-Forwarded-For` ou `request.getRemoteAddr()`. 
Une variable d'environnement `MDS_WIFI_IP_RANGES` contiendra les IPs autorisées.

## Validation Criteria

### Functional Requirements
- [ ] Un email absent de la mailing list reçoit une erreur claire au login.
- [ ] Le Magic Link expire après 15 minutes.
- [ ] Un utilisateur `SIMPLE` reçoit une erreur 403 s'il tente de poster depuis une IP non-MDS.
- [ ] Un utilisateur `VIP` peut poster sans restriction d'IP.

### Technical Requirements
- [ ] Le JWT contient le rôle de l'utilisateur.
- [ ] Les endpoints de postage vérifient systématiquement le couple Rôle + IP.
- [ ] Utilisation de `JavaMailSender` pour l'envoi des mails.

### Testing Steps
1. Tenter de se connecter avec un email personnel (non MDS) -> Doit échouer.
2. Se connecter avec un email MDS présent dans la whitelist.
3. Cliquer sur le lien reçu par mail -> Vérifier la redirection vers le dashboard.
4. (Simuler) Poster un message en tant qu'étudiant depuis une IP externe -> Doit être rejeté.
5. (Simuler) Poster un message en tant que VIP depuis la même IP -> Doit être accepté.
