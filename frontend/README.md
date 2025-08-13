# CHEECK'IABY

Application web d'échecs développée avec **React** pour le frontend et **Laravel** pour le backend. Ce projet est une plateforme où les amateurs d'échecs peuvent jouer et s'amuser.


### Technologies

* **Frontend**: React, React-router-dom, react-chessboard, chess.js
* **Backend**: Laravel (en cours de développement)
* **Autres**: Bootstrap (pour le style)


### Fonctionnalités

La version actuelle du frontend inclut :

-   **Page d'accueil interactive**:
    -   Un échiquier fonctionnel où l'on peut déplacer des pièces.
    -   Des options pour choisir de jouer en tant que Blanc ou Noir.
    -   Un minuteur pour les deux joueurs (avec options de temps).
    -   Des boutons pour commencer une nouvelle partie, abandonner ou réinitialiser.
    -   Un affichage des pièces capturées.
-   **Structure de base**: Le projet est configuré avec deux composants principaux, `Index.jsx` et `ChessGame.jsx`.

  ### Installation et démarrage

#### Prérequis

Assurez-vous d'avoir les éléments suivants installés :

* Node.js (version 18+)
* npm ou yarn

#### Instructions

1.  **Clonez le dépôt** :
    ```sh
    git clone https://github.com/FlavienThierry/CHEECK-IABY/
    cd CHEECK-IABY/
    ```

2.  **Installez les dépendances** :
    ```sh
    npm install
    # ou
    yarn install
    ```

3.  **Démarrez le serveur de développement** :
    ```sh
    npm run dev
    # ou
    yarn dev
    ```

4.  **Ouvrez l'application** : L'application sera disponible à l'adresse `http://localhost:5173` (ou un autre port, vérifiez le message du terminal).

### À venir

Voici les prochaines fonctionnalités prévues :

-   **Intégration du backend Laravel**: Connexion à l'API pour la gestion des utilisateurs, des parties et des statistiques.
-   **Gestion des utilisateurs**: Inscription, connexion, profils.
-   **Sauvegarde des parties**: Possibilité de sauvegarder et de rejouer des parties.
-   **Multijoueur en ligne**: Jouer contre d'autres utilisateurs en temps réel.
-   **Améliorations de l'interface utilisateur**: Refonte du design et ajout d'animations.
