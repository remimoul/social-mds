# Product Requirement Project (PRP) : SpeakUp (Boîte à Idées Campus)

## 🎯 Vision & Objectifs
**SpeakUp** est le canal de démocratie participative de MyDigitalSchool. Il permet aux étudiants de devenir acteurs de leur vie sur le campus en proposant des améliorations concrètes. C'est un outil de dialogue direct entre les étudiants et l'administration (Alain).

**Objectifs clés :**
- Offrir un canal officiel et structuré pour les suggestions étudiantes.
- Prioriser les besoins réels via un système de vote communautaire.
- Garantir une transparence totale sur le traitement des demandes par l'administration.

---

## 👥 Personas
| Rôle | Action | Besoin |
| :--- | :--- | :--- |
| **Étudiant (Membre)** | Proposeur / Voteur | Soumettre une idée et voter pour celles des autres pour montrer leur importance. |
| **Alain (Admin)** | Décideur | Identifier rapidement les besoins prioritaires et communiquer sur les décisions prises. |

---

## 🛠️ Spécifications Fonctionnelles

### 1. Dépôt de Suggestion
- **Formulaire simplifié :**
    - Titre de l'idée.
    - Description détaillée.
    - Catégorie (ex: Équipement, Vie Sociale, Pédagogie, Cafétéria).
- **Anonymat :** L'identité de l'auteur est **masquée** pour les autres étudiants afin de favoriser la liberté d'expression. Elle reste cependant traçable par le système et l'administrateur (Alain) pour éviter les abus.
- **Contrainte de publication :** Soumis à la vérification IP (WiFi MDS) pour s'assurer que l'idée émane du terrain.

### 2. Système de Vote & "Threshold" (Seuil)
- **Engagement :** Système de "Upvote" (ou Like) simple.
- **Priorisation automatique :** 
    - Tant que l'idée a peu de votes, elle reste en "Discussion".
    - Dès qu'elle atteint un **seuil critique** (ex: 50 votes), elle passe en statut **"Hot"** et déclenche une notification prioritaire sur le dashboard d'Alain.

### 3. Cycle de Vie d'une Idée (Feedback Admin)
L'admin peut changer le statut de l'idée, ce qui est visible par tous en temps réel :
- 📥 **Reçu** : L'idée est en ligne et attend des votes.
- 👀 **En cours d'étude** : L'administration examine la faisabilité (seuil atteint).
- ✅ **Accepté** : Le projet peut être mis en place (validation de faisabilité).
- ❌ **Refusé** : Impossible à réaliser (avec un court commentaire explicatif d'Alain).
- 🏆 **Réalisé** : L'idée est concrétisée !

---

## 💻 Contraintes Techniques

### Dashboard Admin (Alain)
- Ajout d'une section "SpeakUp" dans le dashboard existant (`src/app/admin/page.tsx`).
- Tri des idées par "Nombre de votes" et "Urgence (Seuil atteint)".

### UI/UX (React 19)
- **Composants :**
    - `IdeaCard.tsx` : Affiche l'idée, le compteur de votes et le statut coloré.
    - `StatusBadge.tsx` : Badge dynamique (Gris: Reçu, Bleu: Étude, Vert: Accepté, Rouge: Refusé).
- **Real-time :** Mise à jour du compteur de votes sans rechargement de page.

---

## 🗄️ Modèle de Données (Draft)

### Entity: Idea
- `id`: UUID
- `authorId`: UUID (Ref User)
- `title`: String
- `description`: Text
- `category`: Enum_Category
- `status`: Enum_Status (SUBMITTED, REVIEWING, ACCEPTED, REJECTED, DONE)
- `votesCount`: Integer (Dénormalisé pour la performance)
- `adminComment`: Text (Optionnel, pour expliquer un refus)

---

## 📈 Critères de Succès
1. Au moins 5 idées concrètes "Réalisées" par semestre.
2. 100% des idées ayant atteint le seuil reçoivent une réponse d'Alain sous 10 jours.
3. Augmentation du sentiment d'écoute au sein de l'école (via sondage annuel).
