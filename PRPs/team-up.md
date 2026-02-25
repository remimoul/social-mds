# Product Requirement Project (PRP) : TeamUp (Networking Inter-Promos)

## 🎯 Vision & Objectifs
**TeamUp** est le moteur de collaboration de MyDigitalScoop. Il permet de briser les silos entre les promotions (B1, B2, B3, Mastère) et les filières (Web, Design, Marketing) en facilitant la création de binômes ou de groupes autour de projets concrets (side-projects, portfolios, hackathons internes).

**Objectifs clés :**
- Valoriser les compétences techniques des étudiants.
- Créer du lien social entre des étudiants qui ne se croisent jamais.
- Enrichir les portfolios avec des collaborations réelles et multi-disciplinaires.

---

## 👥 Personas
| Discipline | Besoin | Rôle dans TeamUp |
| :--- | :--- | :--- |
| **Développeur** | Besoin d'un design propre pour son app. | Posteur (Cherche Design) / Helper (Aide en Code). |
| **Designer** | Besoin d'intégrer son portfolio ou un prototype. | Posteur (Cherche Dev) / Helper (Aide en UI). |
| **Marketeur** | Besoin d'un site pour une campagne fictive. | Posteur (Cherche Dev/Design) / Helper (Aide en SEO/Strat). |

---

## 🛠️ Spécifications Fonctionnelles

### 1. Le "Board" de Collaboration
- **Publication d'Annonces :**
    - Titre du projet.
    - Description courte.
    - **Tag "Cherche" :** (ex: UI/UX Design, React, SEO).
    - **Tag "Offre en échange" :** (ex: Intégration HTML/CSS, Montage Vidéo).
- **Filtrage Intelligent :**
    - Filtrer les annonces par talent recherché.
    - Filtrer par niveau de promotion (ex: "Cherche uniquement un Mastère").

### 2. Le Système de "Match"
- **Manifestation d'intérêt :** Un bouton "Je suis intéressé" qui envoie une notification au posteur.
- **Lien avec le Profil :** Cliquer sur un posteur permet de voir ses compétences réelles validées sur son profil.
- **Statut de l'annonce :** "Ouvert", "En cours", "Team au complet".

---

## 💻 Contraintes Techniques

### Sécurité & Publication
- **WiFi de l'école :** Comme pour les Scoops, la publication d'une annonce TeamUp est soumise à la vérification d'IP (WiFi MDS) pour garantir que seuls les étudiants physiquement présents animent le réseau.
- **Identité :** Pas d'anonymat ici. La confiance repose sur le profil réel de l'étudiant.

### UI/UX (React 19)
- **Composants :**
    - `CollaborationCard.tsx` : Carte affichant le projet + badges de talents (couleurs distinctes : Bleu pour Dev, Rose pour Design, Vert pour Market).
    - `TalentBadge.tsx` : Badge réutilisable lié aux tags du profil.
- **Animations :** Transition fluide lors du filtrage des annonces avec Framer Motion.

---

## 🗄️ Modèle de Données (Draft)

### Entity: TeamUpPost
- `id`: UUID
- `authorId`: UUID (Ref User)
- `title`: String
- `description`: Text
- `talentNeeded`: List<Enum_Talent>
- `talentOffered`: List<Enum_Talent>
- `status`: Enum (OPEN, IN_PROGRESS, CLOSED)
- `createdAt`: DateTime

---

## 📈 Critères de Succès
1. Au moins 30% des étudiants ont publié ou répondu à une annonce dans le premier mois.
2. Temps moyen pour trouver un collaborateur < 1 semaine.
3. Les profils avec des tags complets reçoivent 2x plus de sollicitations.
