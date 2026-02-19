# User Settings PRP

## Goal
Fournir aux membres de MyDigitalScoop une interface centralisée pour gérer leur identité numérique, personnaliser leur expérience utilisateur et contrôler leurs préférences de confidentialité et de notifications.

## Why
L'auto-gestion des informations de profil (bio, nom d'affichage) favorise l'expression personnelle au sein du campus, tandis que les réglages de thème et de notifications assurent un confort d'utilisation adapté aux besoins de chacun.

## What
Une page de paramètres divisée en sections claires :
- **Profil Public** : Mise à jour du nom d'affichage, de la biographie et de la photo de profil.
- **Préférences d'Affichage** : Choix du thème (Clair, Sombre, Système).
- **Notifications** : Gestion des alertes par email (ex: nouveaux messages, mentions).
- **Compte & Sécurité** : Visualisation des informations liées au compte (Email MDS, Rôle) et option de suppression de compte.

## Technical Context

### Files to Reference (read-only)
- `ai_docs/database.md` - Schéma de la table `users`.
- `PRPs/light-mode-design-system.md` - Pour l'implémentation du switch de thème.

### Files to Implement/Modify

#### Backend (Java Spring Boot)
- `com.mds.social.controller.UserController` : Ajouter `PATCH /api/users/me` pour la mise à jour des infos.
- `com.mds.social.model.UserSettings` : Entité ou colonnes dans `User` pour stocker les préférences (thème, notifications).
- `com.mds.social.service.UserService` : Logique de validation des modifications.

#### Frontend (Next.js)
- `src/app/settings/page.tsx` : Layout principal des paramètres avec navigation latérale ou onglets.
- `src/components/settings/ProfileForm.tsx` : Formulaire de modification du profil avec validation.
- `src/components/settings/ThemeToggle.tsx` : Sélecteur de thème visuel.
- `src/components/settings/NotificationSettings.tsx` : Liste de commutateurs (switches) pour les préférences.

### Existing Patterns to Follow
- **Formulaires** : Utiliser `react-hook-form` avec `zod` pour la validation côté client.
- **Feedback** : Afficher des "Toasts" (notifications éphémères) pour confirmer la sauvegarde des modifications.
- **Thème** : Utiliser `next-themes` pour la gestion du mode clair/sombre.

## Implementation Details

### API Endpoints
- `GET /api/users/me` : Récupère les données complètes de l'utilisateur.
- `PATCH /api/users/me` : Met à jour partiellement l'utilisateur (bio, name, preferences).
- `DELETE /api/users/me` : Supprime le compte (après confirmation).

### UI Components
- **SettingsSection** : Un conteneur avec un titre et une description pour grouper les réglages.
- **GlassInput** : Input stylisé en glassmorphism pour rester cohérent avec le design système.

## Validation Criteria

### Functional Requirements
- [ ] Les modifications de profil sont immédiatement visibles sur la page profil.
- [ ] Le changement de thème s'applique sans rechargement de la page.
- [ ] L'email et le rôle ne peuvent pas être modifiés par l'utilisateur (lecture seule).
- [ ] Une confirmation est demandée avant toute action destructive (suppression de compte).

### Technical Requirements
- [ ] Les données envoyées au backend sont validées (longueur de bio, caractères autorisés).
- [ ] Utilisation de `loading` states sur les boutons lors de la sauvegarde.

### Testing Steps
1. Naviguer vers `/settings`.
2. Modifier sa biographie et cliquer sur "Enregistrer".
3. Vérifier sur son profil que la nouvelle biographie est affichée.
4. Changer le thème en "Light" et vérifier que l'UI s'adapte immédiatement.
5. Tenter de modifier son email (le champ doit être désactivé).
