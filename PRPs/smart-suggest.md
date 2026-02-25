# Product Requirement Project (PRP) : Smart-Suggest (Autocomplétion Globale)

## 🎯 Vision & Objectifs
**Smart-Suggest** est la couche d'intelligence d'interface qui facilite la découverte de contenu et la navigation. Elle réduit l'effort de saisie pour l'utilisateur en proposant des suggestions pertinentes en temps réel (utilisateurs, tags, compétences).

**Objectifs clés :**
- Fluidifier la recherche d'étudiants ou d'intervenants.
- Accélérer le tagging dans les fonctionnalités **TeamUp** et **SpeakUp**.
- Améliorer l'engagement via les mentions (@) et hashtags (#).

---

## 👥 Personas
| Rôle | Action | Besoin |
| :--- | :--- | :--- |
| **Étudiant (Membre)** | Recherche / Tagging | Trouver un camarade sans connaître l'orthographe exacte ou trouver un talent spécifique. |
| **Gestionnaire BDE** | Communication | Taguer rapidement des intervenants ou des canaux officiels dans les annonces. |

---

## 🛠️ Spécifications Fonctionnelles

### 1. Recherche Globale (QuickNav)
- **Déclenchement :** Suggestion dès le 2ème ou 3ème caractère saisi dans la barre de recherche.
- **Groupement des résultats :**
    - 👤 **Utilisateurs** (Nom + Prénom + Promo).
    - 🏷️ **Compétences** (Tags liés à TeamUp).
    - 📢 **Canaux / Rubriques** (SpeakUp, Événements).

### 2. Mentions & Tags Intelligents (Contextuel)
- **Mentions (@) :** Dans les "Scoops" ou commentaires, propose la liste des membres de l'école.
- **Hashtags (#) :** Propose les hashtags déjà existants pour éviter la création de doublons (ex: #UIUX vs #UserInterface).
- **Skills (TeamUp) :** Autocomplétion forcée sur la liste officielle des compétences de l'école (Dev, Design, Marketing).

---

## 💻 Contraintes Techniques

### Performance & UX
- **Debouncing :** Attendre 300ms après la dernière frappe avant de lancer la requête API (pour économiser le serveur).
- **Optimistic Loading :** Affichage d'un loader discret (skeleton) pendant la récupération des données.
- **Accessibilité :** Support complet du clavier (Flèches ↑↓ pour naviguer, Entrée pour sélectionner, Echap pour fermer).

### Backend (Spring Boot)
- **Endpoint :** `GET /api/search/suggest?query=...&type=ALL|USERS|TAGS`
- **Algorithme :** Recherche de type "Full-text" ou "Fuzzy search" (pour tolérer les petites fautes de frappe).

---

## 🎨 UI/UX (React 19)
- **Composant :** `SmartSearchInput.tsx` (Réutilisable partout).
- **Design :** Mise en évidence des lettres correspondantes (ex: si je tape "Des", le résultat "**Des**ign" affiche "Des" en gras).
- **Limitation :** Afficher maximum 5 à 8 résultats par catégorie pour ne pas noyer l'utilisateur.

---

## 📈 Critères de Succès
1. Temps de réponse des suggestions < 150ms.
2. 70% des recherches sur la plateforme utilisent une suggestion Smart-Suggest.
3. Réduction de 40% des tags orphelins (tags créés par erreur avec une faute de frappe).
