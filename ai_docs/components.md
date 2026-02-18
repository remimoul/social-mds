# MyDigitalScoop - Composants Frontend

Liste des composants clés de l'interface MyDigitalScoop.

## 🚪 Auth
- `MagicLinkForm`: Champ email unique avec validation domaine `@mydigitalschool.com`.
- `LoginCallback`: Page de chargement traitant le retour du MagicLink.

## 📱 Feed & Posts
- `ScoopCreator`: Formulaire de création.
    - Affiche un message d'avertissement si l'utilisateur est un **Membre Simple** hors du WiFi MDS.
- `ScoopCard`: Affiche le contenu, l'auteur et la date.
- `FeedManager`: Gère le scroll infini et le rafraîchissement automatique des nouveaux scoops.

## 👮 Admin Panel (Back-office Alain)
- `ModerationQueue`: Liste des posts flaggés par l'IA avec mise en évidence des mots suspects.
- `ActionButtons`: Boutons rapides pour Valider/Supprimer/Bannir.
- `BannedWordEditor`: Interface pour ajouter/supprimer des mots de la liste noire.

## 🌐 Layouts
- `MainLayout`: Navigation latérale et conteneur principal.
- `AdminLayout`: Layout sécurisé pour les outils de modération d'Alain.
