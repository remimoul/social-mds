# Product Requirement Project (PRP) : Hub BDE (Sondages & Billetterie)

## 🎯 Vision & Objectifs
Le **Hub BDE** est l'espace centralisé pour l'animation de la vie étudiante. Il permet aux membres du Bureau des Étudiants (rôle VIP) de structurer leurs événements et d'engager la communauté via des outils interactifs.

**Objectifs clés :**
- Augmenter la participation aux événements de l'école.
- Donner une utilité concrète au rôle "Gestionnaire BDE".
- Simplifier la logistique des soirées et activités (comptage des participants).

---

## 👥 Personas
| Rôle | Action | Besoin |
| :--- | :--- | :--- |
| **Gestionnaire BDE (VIP)** | Créateur | Publier des sondages pour choisir des thèmes et ouvrir des billetteries. |
| **Étudiant (Membre)** | Participant | Voter pour ses préférences et réserver sa place pour un événement. |
| **Alain (Admin)** | Modérateur | Garder un œil sur la conformité des événements et la pertinence des sondages. |

---

## 🛠️ Spécifications Fonctionnelles

### 1. Système de Sondages (Polls)
- **Création (BDE uniquement) :**
    - Titre du sondage.
    - Options multiples (minimum 2, maximum 6).
    - Date de clôture automatique.
    - Toggle "Résultats visibles uniquement après le vote".
- **Participation (Tous) :**
    - Un seul vote par utilisateur.
    - Animation de barre de progression lors de l'affichage des résultats (Framer Motion).
    - Possibilité de changer son vote tant que le sondage est ouvert.

### 2. Billetterie Simplifiée (Events Booking)
- **Gestion (BDE uniquement) :**
    - Définir une capacité maximale (ex: 100 places).
    - Liste des inscrits exportable ou consultable.
    - Statut de l'événement : "Ouvert", "Complet", "Terminé".
- **Réservation (Tous) :**
    - Bouton "Réserver ma place" avec confirmation visuelle.
    - Génération d'un pass numérique simple (ID de réservation + Email).
    - Système de liste d'attente automatique si complet.

---

## 💻 Contraintes Techniques

### Sécurité & Rôles
- **Vérification WiFi :** Les étudiants peuvent voter ou réserver de partout. Cependant, la *création* par un membre BDE (VIP) ne subit aucune restriction géographique, conformément au `GEMINI.md`.
- **Backend (Spring Boot) :**
    - `POST /api/polls` : Création (🔒 VIP).
    - `PUT /api/polls/{id}/vote` : Vote (🔒 Authentifié).
    - `POST /api/events/{id}/book` : Réservation avec gestion de la concurrence (pour ne pas dépasser la capacité).

### UI/UX (React 19)
- **Composants :**
    - `PollCard.tsx` : Affichage interactif des options.
    - `BookingWidget.tsx` : Affichage de la jauge de remplissage.
- **Feedback :** Utilisation de `ToastContext` pour confirmer les réservations ou les votes.

---

## 🗄️ Modèle de Données (Draft)

### Entity: Poll
- `id`: UUID
- `question`: String
- `options`: List<PollOption>
- `createdBy`: User (VIP)
- `endsAt`: DateTime

### Entity: EventBooking
- `id`: UUID
- `eventId`: UUID (Ref vers Event existant)
- `maxCapacity`: Integer
- `participants`: List<User>
- `waitlist`: List<User>

---

## 📈 Critères de Succès
1. Un membre BDE peut créer un sondage en moins de 30 secondes.
2. La mise à jour des résultats d'un sondage est instantanée (Optimistic UI).
3. Impossible de réserver une place si la `maxCapacity` est atteinte.
