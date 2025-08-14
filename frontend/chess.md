Pour ajouter un système qui permet de changer l'orientation de l'échiquier selon les boutons "Jouer comme: Blanc" ou "Noir", vous devrez gérer l'état de l'orientation dans votre composant parent (`Index.jsx`) et le passer en tant que prop à votre composant `ChessGame.jsx`.

Voici les modifications à apporter :

### 1\. Modifier `src/components/Index.jsx`

Dans `Index.jsx`, nous allons ajouter un état pour `boardOrientation` et des fonctions pour le modifier via les boutons.

```jsx
import React, { useState } from 'react'; // Importer useState
import ChessGame from './ChessGame';
import Header from './Header';

function Index() {
  // État pour gérer l'orientation de l'échiquier
  // 'white' par défaut, peut être 'black'
  const [boardOrientation, setBoardOrientation] = useState('white');

  // Fonction pour changer l'orientation en blanc
  const playAsWhite = () => {
    setBoardOrientation('white');
  };

  // Fonction pour changer l'orientation en noir
  const playAsBlack = () => {
    setBoardOrientation('black');
  };

  return (
    <>
     <div>
      <Header />

      <div className='section d-flex'>
        <div className="bloc-description w-25 me-2 p-2 align-items-center text-center">
            <h5>Rejoignez notre communauté en vous inscrivant sur cheeck'aby !</h5>

            <div className='d-flex justify-content-center'>
                <p className="w-25 text-light p-1 rounded couleur_primaire border">S'inscrire</p>
            </div>

            <p className="pt-2">
                En vous inscrivant, vous pouvez jouer avec un ami, avoir des leçons gratuites accompagnées par le coaching de RaFlav
            </p>
            <p>Bon game à Vous!</p>
        </div>

        <div className="bloc-game border w-50 me-2">
          {/* Passer la prop boardOrientation à ChessGame */}
          <ChessGame initialBoardOrientation={boardOrientation} />
        </div>

        <div className="bloc-description d-flex flex-column align-items-center w-25 me-2 rounded p-3 text-center">
            <h4 className="text-">Ici, vous pouvez configurer le jeu à votre préférence.</h4>
            <p className="">Jouer comme: <br />
                {/* Ajouter les gestionnaires d'événements onClick */}
                <button
                  type="button"
                  className="couleur_secondaire rounded me-2"
                  onClick={playAsWhite}
                  style={{ backgroundColor: boardOrientation === 'white' ? '#8B4513' : '#555', color: 'white' }} // Mettre en évidence la sélection
                >
                  Blanc
                </button>
                <button
                  type="button"
                  className="couleur_secondaire rounded me-2"
                  onClick={playAsBlack}
                  style={{ backgroundColor: boardOrientation === 'black' ? '#8B4513' : '#555', color: 'white' }} // Mettre en évidence la sélection
                >
                  Noir
                </button>
            </p>
            <p>
                Niveau:<br />
                <select className="p-2 couleur_primaire text-center">
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3" selected>3</option>
                    <option value="4">4</option>
                </select>
            </p>
            <p>
                Minuteur:<br />
                <select className="p-2 couleur_secondaire text-light">
                    <option>Aucune</option>
                    <option>1 min</option>
                    <option>5 min</option>
                    <option>10 min</option>
                </select>
            </p>
            <p>
                Couleur de la table: <br />
                <select className="p-2 couleur_primaire  text-light text-center">
                    <option>Par défaut</option>
                    <option>Rouge</option>
                    <option>Verte</option>
                    <option>Bleue</option>
                </select>
            </p>
            <hr />
            <div className="d-flex">
                <button type="button" className="me-2 couleur_primaire">Commencer</button>
                <button type="button" className="fs-6 couleur_secondaire">Nouvelle partie</button>
            </div>
        </div>
      </div>

      <footer className="text-center fs-6 mt-3">
        Tous droits résérvés. Copyright 2026.<br />
        Cheeck'aby
    </footer>
     </div>
    </>
  )
}

export default Index;
```

**Explications des changements dans `Index.jsx` :**

  * **`useState('white')` :** Un nouvel état `boardOrientation` est créé, initialisé à `'white'` (les blancs en bas).
  * **`playAsWhite` et `playAsBlack` :** Deux fonctions sont ajoutées pour mettre à jour cet état.
  * **`onClick` sur les boutons :** Les boutons "Blanc" et "Noir" appellent respectivement `playAsWhite` et `playAsBlack` lorsqu'ils sont cliqués.
  * **Mise en évidence du bouton sélectionné :** J'ai ajouté un style inline basique pour que le bouton actuellement sélectionné (Blanc ou Noir) ait une couleur de fond différente (`#8B4513` pour marron) pour donner un retour visuel à l'utilisateur. Vous pouvez adapter ces styles à votre CSS existant.
  * **Passer la prop :** `<ChessGame initialBoardOrientation={boardOrientation} />` passe la valeur de l'état `boardOrientation` au composant `ChessGame` via une prop nommée `initialBoardOrientation`.

### 2\. Modifier `src/components/ChessGame.jsx`

Dans `ChessGame.jsx`, nous allons accepter cette prop et l'utiliser pour la propriété `boardOrientation` du composant `Chessboard`.

```jsx
import React, { useState, useCallback, useRef, useEffect } from 'react';
import { Chessboard } from 'react-chessboard';
import { Chess } from 'chess.js';

const LOCAL_STORAGE_FEN_KEY = 'chessGameFen';

// Accepter la prop initialBoardOrientation
function ChessGame({ initialBoardOrientation }) {
  const getInitialFen = () => {
    const savedFen = localStorage.getItem(LOCAL_STORAGE_FEN_KEY);
    if (savedFen && new Chess(savedFen).validate_fen(savedFen).valid) {
      return savedFen;
    }
    return new Chess().fen();
  };

  const chess = useRef(new Chess(getInitialFen()));

  const [gamePosition, setGamePosition] = useState(chess.current.fen());
  const [gameStatus, setGameStatus] = useState('');

  // Ajout d'un état local pour l'orientation, initialisé par la prop
  const [currentBoardOrientation, setCurrentBoardOrientation] = useState(initialBoardOrientation);

  // Mettre à jour l'orientation locale si la prop change
  useEffect(() => {
    setCurrentBoardOrientation(initialBoardOrientation);
  }, [initialBoardOrientation]);


  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_FEN_KEY, gamePosition);
    updateGameStatus(chess.current);
  }, [gamePosition]);

  const onPieceDrop = useCallback((sourceSquare, targetSquare, piece) => {
    const game = chess.current;

    console.log(`onPieceDrop appelée : ${sourceSquare} -> ${targetSquare}, Pièce: ${piece}`);
    console.log(`FEN actuelle avant le coup: ${game.fen()}`);
    console.log(`Au tour des: ${game.turn()}`);

    try {
      const move = game.move({
        from: sourceSquare,
        to: targetSquare,
        promotion: piece[1].toLowerCase() === 'p' && (targetSquare[1] === '8' || targetSquare[1] === '1') ? 'q' : undefined,
      });

      console.log('Résultat de game.move():', move);

      if (move === null) {
        setGameStatus('Coup illégal !');
        console.log('Le coup a été considéré comme illégal par chess.js');
        return false;
      }

      setGamePosition(game.fen());
      console.log('Nouvelle FEN après coup légal:', game.fen());
      return true;
    } catch (e) {
      console.error("Erreur lors du coup :", e);
      setGameStatus('Une erreur est survenue.');
      return false;
    }
  }, []);

  const updateGameStatus = useCallback((game) => {
    if (game.in_checkmate()) {
      setGameStatus(`Échec et mat ! ${game.turn() === 'w' ? 'Les Noirs' : 'Les Blancs'} ont gagné.`);
    } else if (game.in_draw()) {
      setGameStatus('Partie nulle !');
    } else if (game.in_stalemate()) {
      setGameStatus('Pat ! Partie nulle.');
    } else if (game.in_threefold_repetition()) {
      setGameStatus('Répétition triple ! Partie nulle.');
    } else if (game.in_fifty_move_rule()) {
      setGameStatus('Règle des 50 coups ! Partie nulle.');
    } else {
      setGameStatus(`Au tour des ${game.turn() === 'w' ? 'Blancs' : 'Noirs'}`);
    }
  }, []);

  const resetGame = useCallback(() => {
    chess.current.reset();
    setGamePosition(chess.current.fen());
  }, []);

  const undoMove = useCallback(() => {
    chess.current.undo();
    setGamePosition(chess.current.fen());
  }, []);

  const primaryButtonStyle = {
    padding: '10px 20px',
    fontSize: '16px',
    backgroundColor: '#8B4513',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    margin: '0 5px',
  };

  const secondaryButtonStyle = {
    padding: '10px 20px',
    fontSize: '16px',
    backgroundColor: '#555',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    margin: '0 5px',
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '20px' }}>
      <div style={{ width: '100%', maxWidth: '500px' }}>
        <Chessboard
          position={gamePosition}
          onPieceDrop={onPieceDrop}
          boardOrientation={currentBoardOrientation} // Utiliser la prop pour l'orientation
          customDarkSquareStyle={{ backgroundColor: '#555' }}
          customLightSquareStyle={{ backgroundColor: '#BBB' }}
        />
      </div>

      <h2 style={{ marginTop: '20px', color: '#333' }}>{gameStatus || "Déplacez une pièce pour commencer !"}</h2>

      <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'center' }}>
        <button
          onClick={resetGame}
          style={primaryButtonStyle}
        >
          Nouvelle Partie
        </button>
        <button
          onClick={undoMove}
          disabled={chess.current.history().length === 0}
          style={secondaryButtonStyle}
        >
          Annuler Coup
        </button>
      </div>
    </div>
  );
}

export default ChessGame;
```

**Explications des changements dans `ChessGame.jsx` :**

  * **`function ChessGame({ initialBoardOrientation })` :** Le composant `ChessGame` reçoit maintenant `initialBoardOrientation` comme prop.
  * **`const [currentBoardOrientation, setCurrentBoardOrientation] = useState(initialBoardOrientation);`**: Un état local est créé dans `ChessGame` pour stocker l'orientation. Il est initialisé avec la prop.
  * **`useEffect(() => { setCurrentBoardOrientation(initialBoardOrientation); }, [initialBoardOrientation]);`**: Ce `useEffect` garantit que si la prop `initialBoardOrientation` change dans le composant parent (`Index.jsx`), l'état local `currentBoardOrientation` dans `ChessGame` est mis à jour, ce qui force un re-rendu de l'échiquier avec la nouvelle orientation.
  * **`boardOrientation={currentBoardOrientation}` :** La prop `boardOrientation` du composant `Chessboard` est maintenant liée à l'état `currentBoardOrientation`.

Après ces modifications, lorsque vous cliquerez sur les boutons "Blanc" ou "Noir" dans `Index.jsx`, l'orientation de l'échiquier devrait changer en conséquence.






### MINUTEUR

D'accord \! Pour ajouter un système de minuteur qui démarre au clic sur le bouton "Commencer", nous allons intégrer la gestion du temps directement dans votre composant `Index.jsx` (où se trouvent les boutons de contrôle) et la passer à `ChessGame.jsx` si nécessaire, ou la gérer uniquement dans `Index.jsx` si le timer n'a pas besoin d'influencer directement la logique de `ChessGame`.

Étant donné que le minuteur affecte le jeu global, il est préférable de le gérer dans `Index.jsx` et d'afficher le temps restant pour chaque joueur.

Voici comment procéder :

### 1\. Modifications dans `src/components/Index.jsx`

Nous allons ajouter des états pour les minuteurs (un pour chaque joueur), un état pour savoir si le jeu est démarré, et utiliser `useEffect` pour gérer le décompte du temps.

```jsx
import React, { useState, useCallback, useEffect } from 'react'; // Importer useEffect
import ChessGame from './ChessGame';
import Header from './Header';

function Index() {
  const [boardOrientation, setBoardOrientation] = useState('white');
  const [gameStarted, setGameStarted] = useState(false); // Nouveau: état pour savoir si le jeu a commencé
  const [whiteTime, setWhiteTime] = useState(300); // 5 minutes en secondes (5 * 60)
  const [blackTime, setBlackTime] = useState(300); // 5 minutes en secondes
  const [activePlayer, setActivePlayer] = useState('white'); // 'white' ou 'black' pour le joueur dont c'est le tour

  // ---- Fonctions de gestion de l'orientation (inchangées) ----
  const playAsWhite = () => {
    setBoardOrientation('white');
  };

  const playAsBlack = () => {
    setBoardOrientation('black');
  };

  // ---- Fonctions de gestion du minuteur ----
  // Fonction appelée lorsque la partie démarre
  const startGame = () => {
    setGameStarted(true);
    // Initialiser les temps si ce n'est pas déjà fait ou si c'est une nouvelle partie
    // Ici, on pourrait charger le temps depuis une sélection de l'utilisateur
    setWhiteTime(300); // Réinitialiser à 5 minutes pour l'exemple
    setBlackTime(300); // Réinitialiser à 5 minutes pour l'exemple
    setActivePlayer('white'); // Les blancs commencent
  };

  // Fonction appelée lorsque la partie est terminée ou réinitialisée
  const resetGameTimer = () => {
    setGameStarted(false);
    setWhiteTime(300);
    setBlackTime(300);
    setActivePlayer('white');
    // NOTE: Le resetGame de ChessGame doit aussi être appelé pour réinitialiser le plateau.
    // Nous devrons passer cette fonction à ChessGame.
  };

  // Effet pour le décompte du temps
  useEffect(() => {
    let timerId;
    if (gameStarted) {
      timerId = setInterval(() => {
        if (activePlayer === 'white') {
          setWhiteTime((prevTime) => prevTime > 0 ? prevTime - 1 : 0);
        } else {
          setBlackTime((prevTime) => prevTime > 0 ? prevTime - 1 : 0);
        }

        // Vérifier si un joueur est à court de temps
        if (whiteTime === 0 || blackTime === 0) {
          clearInterval(timerId);
          // Ici, vous pourriez déclencher une fin de partie par temps
          console.log("Temps écoulé !");
          setGameStarted(false); // Arrêter le jeu
        }
      }, 1000); // Décrémente toutes les secondes
    }

    // Fonction de nettoyage
    return () => clearInterval(timerId);
  }, [gameStarted, activePlayer, whiteTime, blackTime]); // Déclenche l'effet si ces états changent

  // Fonction pour formater le temps (secondes en MM:SS)
  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  // --- Gestion du changement de tour (doit être appelée par ChessGame) ---
  const handleTurnChange = (newTurn) => {
    // newTurn sera 'w' ou 'b' (blanc ou noir)
    setActivePlayer(newTurn === 'w' ? 'white' : 'black');
  };


  // --- Styles des boutons (peuvent être extraits dans un fichier CSS) ---
  const configButtonClass = "p-2 rounded me-2";
  const selectedConfigButtonStyle = { backgroundColor: '#8B4513', color: 'white' };
  const defaultConfigButtonStyle = { backgroundColor: '#555', color: 'white' }; // Ou votre couleur_secondaire

  const primaryActionButtonStyle = "me-2 couleur_primaire";
  const secondaryActionButtonStyle = "fs-6 couleur_secondaire";


  return (
    <>
     <div>
      <Header />

      <div className='section d-flex'>
        <div className="bloc-description w-25 me-2 p-2 align-items-center text-center">
            <h5>Rejoignez notre communauté en vous inscrivant sur cheeck'aby !</h5>

            <div className='d-flex justify-content-center'>
                <p className="w-25 text-light p-1 rounded couleur_primaire border">S'inscrire</p>
            </div>

            <p className="pt-2">
                En vous inscrivant, vous pouvez jouer avec un ami, avoir des leçons gratuites accompagnées par le coaching de RaFlav
            </p>
            <p>Bon game à Vous!</p>
        </div>

        <div className="bloc-game border w-50 me-2">
          {/* Passer la prop boardOrientation et la fonction de changement de tour */}
          <ChessGame
            initialBoardOrientation={boardOrientation}
            onTurnChange={handleTurnChange} // Nouveau: passer la fonction de callback
            gameStarted={gameStarted} // Nouveau: passer l'état du jeu démarré
          />
        </div>

        <div className="bloc-description d-flex flex-column align-items-center w-25 me-2 rounded p-3 text-center">
            <h4 className="text-">Ici, vous pouvez configurer le jeu à votre préférence.</h4>
            <p className="">Jouer comme: <br />
                <button
                  type="button"
                  className={configButtonClass}
                  onClick={playAsWhite}
                  style={boardOrientation === 'white' ? selectedConfigButtonStyle : defaultConfigButtonStyle}
                >
                  Blanc
                </button>
                <button
                  type="button"
                  className={configButtonClass}
                  onClick={playAsBlack}
                  style={boardOrientation === 'black' ? selectedConfigButtonStyle : defaultConfigButtonStyle}
                >
                  Noir
                </button>
            </p>
            <p>
                Niveau:<br />
                <select className="p-2 couleur_primaire text-center">
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3" selected>3</option>
                    <option value="4">4</option>
                </select>
            </p>
            <p>
                Minuteur:<br />
                <select className="p-2 couleur_secondaire text-light">
                    <option value="none">Aucune</option>
                    <option value="60">1 min</option>
                    <option value="300">5 min</option>
                    <option value="600">10 min</option>
                </select>
            </p>
            <p>
                Couleur de la table: <br />
                <select className="p-2 couleur_primaire  text-light text-center">
                    <option>Par défaut</option>
                    <option>Rouge</option>
                    <option>Verte</option>
                    <option>Bleue</option>
                </select>
            </p>
            <hr />
            {/* Affichage des minuteurs */}
            <div style={{ display: 'flex', justifyContent: 'space-around', width: '100%', marginBottom: '15px' }}>
                <div style={{ padding: '8px', borderRadius: '5px', backgroundColor: activePlayer === 'white' && gameStarted ? '#8B4513' : '#555', color: 'white', fontWeight: 'bold' }}>
                    Blanc: {formatTime(whiteTime)}
                </div>
                <div style={{ padding: '8px', borderRadius: '5px', backgroundColor: activePlayer === 'black' && gameStarted ? '#8B4513' : '#555', color: 'white', fontWeight: 'bold' }}>
                    Noir: {formatTime(blackTime)}
                </div>
            </div>

            <div className="d-flex">
                <button
                  type="button"
                  className={primaryActionButtonStyle}
                  onClick={startGame} // Nouveau: Gérer le clic sur "Commencer"
                  disabled={gameStarted} // Désactiver si le jeu est déjà démarré
                >
                  Commencer
                </button>
                <button
                  type="button"
                  className={secondaryActionButtonStyle}
                  onClick={resetGameTimer} // Nouveau: Gérer le clic sur "Nouvelle partie" (pour le timer)
                >
                  Nouvelle partie
                </button>
            </div>
        </div>
      </div>

      <footer className="text-center fs-6 mt-3">
        Tous droits résérvés. Copyright 2026.<br />
        Cheeck'aby
    </footer>
     </div>
    </>
  )
}

export default Index;
```

### 2\. Modifications dans `src/components/ChessGame.jsx`

`ChessGame` aura besoin de recevoir la fonction `onTurnChange` pour informer son parent du changement de joueur, et aussi l'état `gameStarted` pour désactiver les mouvements si le jeu n'est pas démarré.

```jsx
import React, { useState, useCallback, useRef, useEffect } from 'react';
import { Chessboard } from 'react-chessboard';
import { Chess } from 'chess.js';

const LOCAL_STORAGE_FEN_KEY = 'chessGameFen';

// Accepter les props initialBoardOrientation, onTurnChange, gameStarted
function ChessGame({ initialBoardOrientation, onTurnChange, gameStarted }) { // Ajouter onTurnChange et gameStarted
  const getInitialFen = () => {
    const savedFen = localStorage.getItem(LOCAL_STORAGE_FEN_KEY);
    if (savedFen && new Chess(savedFen).validate_fen(savedFen).valid) {
      return savedFen;
    }
    return new Chess().fen();
  };

  const chess = useRef(new Chess(getInitialFen()));

  const [gamePosition, setGamePosition] = useState(chess.current.fen());
  const [gameStatus, setGameStatus] = useState('');

  const [currentBoardOrientation, setCurrentBoardOrientation] = useState(initialBoardOrientation);

  useEffect(() => {
    setCurrentBoardOrientation(initialBoardOrientation);
  }, [initialBoardOrientation]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_FEN_KEY, gamePosition);
    updateGameStatus(chess.current);
    // Informer le parent du joueur actuel à chaque changement de position (donc après chaque coup)
    if (onTurnChange) {
      onTurnChange(chess.current.turn());
    }
  }, [gamePosition, onTurnChange]); // Ajouter onTurnChange aux dépendances

  const onPieceDrop = useCallback((sourceSquare, targetSquare, piece) => {
    // Empêcher les mouvements si le jeu n'est pas démarré
    if (!gameStarted) {
        setGameStatus('Cliquez sur "Commencer" pour démarrer la partie !');
        return false;
    }

    const game = chess.current;

    console.log(`onPieceDrop appelée : ${sourceSquare} -> ${targetSquare}, Pièce: ${piece}`);
    console.log(`FEN actuelle avant le coup: ${game.fen()}`);
    console.log(`Au tour des: ${game.turn()}`);

    try {
      const move = game.move({
        from: sourceSquare,
        to: targetSquare,
        promotion: piece[1].toLowerCase() === 'p' && (targetSquare[1] === '8' || targetSquare[1] === '1') ? 'q' : undefined,
      });

      console.log('Résultat de game.move():', move);

      if (move === null) {
        setGameStatus('Coup illégal !');
        console.log('Le coup a été considéré comme illégal par chess.js');
        return false;
      }

      setGamePosition(game.fen());
      console.log('Nouvelle FEN après coup légal:', game.fen());
      return true;
    } catch (e) {
      console.error("Erreur lors du coup :", e);
      setGameStatus('Une erreur est survenue.');
      return false;
    }
  }, [gameStarted]); // Ajouter gameStarted aux dépendances du useCallback

  const updateGameStatus = useCallback((game) => {
    if (game.in_checkmate()) {
      setGameStatus(`Échec et mat ! ${game.turn() === 'w' ? 'Les Noirs' : 'Les Blancs'} ont gagné.`);
    } else if (game.in_draw()) {
      setGameStatus('Partie nulle !');
    } else if (game.in_stalemate()) {
      setGameStatus('Pat ! Partie nulle.');
    } else if (game.in_threefold_repetition()) {
      setGameStatus('Répétition triple ! Partie nulle.');
    } else if (game.in_fifty_move_rule()) {
      setGameStatus('Règle des 50 coups ! Partie nulle.');
    } else if (game.in_check()) {
      setGameStatus(`${game.turn() === 'w' ? 'Les Blancs' : 'Les Noirs'} sont en échec !`);
    } else {
      setGameStatus(`Au tour des ${game.turn() === 'w' ? 'Blancs' : 'Noirs'}`);
    }
  }, []);

  const resetGame = useCallback(() => {
    chess.current.reset();
    setGamePosition(chess.current.fen());
    // Pas besoin de appeler onTurnChange ici, car l'useEffect après setGamePosition le fera
  }, []);

  const undoMove = useCallback(() => {
    chess.current.undo();
    setGamePosition(chess.current.fen());
    // Pas besoin de appeler onTurnChange ici, car l'useEffect après setGamePosition le fera
  }, []);

  const primaryButtonStyle = {
    padding: '10px 20px',
    fontSize: '16px',
    backgroundColor: '#8B4513',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    margin: '0 5px',
  };

  const secondaryButtonStyle = {
    padding: '10px 20px',
    fontSize: '16px',
    backgroundColor: '#555',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    margin: '0 5px',
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '20px' }}>
      <div style={{ width: '100%', maxWidth: '500px' }}>
        <Chessboard
          position={gamePosition}
          onPieceDrop={onPieceDrop}
          boardOrientation={currentBoardOrientation}
          customDarkSquareStyle={{ backgroundColor: '#555' }}
          customLightSquareStyle={{ backgroundColor: '#BBB' }}
        />
      </div>

      <h2 style={{ marginTop: '20px', color: '#333' }}>{gameStatus || "Déplacez une pièce pour commencer !"}</h2>

      <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'center' }}>
        <button
          onClick={resetGame}
          style={primaryButtonStyle}
        >
          Nouvelle Partie
        </button>
        <button
          onClick={undoMove}
          disabled={chess.current.history().length === 0}
          style={secondaryButtonStyle}
        >
          Annuler Coup
        </button>
      </div>
    </div>
  );
}

export default ChessGame;
```

### Explications des changements :

**Dans `Index.jsx` :**

  * **Nouveaux États pour le Minuteur :**
      * `gameStarted` (boolean) : Indique si le bouton "Commencer" a été cliqué.
      * `whiteTime` et `blackTime` (number) : Stockent le temps restant pour chaque joueur en secondes. Initialisé à 5 minutes (300 secondes).
      * `activePlayer` (`'white'` ou `'black'`) : Garde une trace du joueur dont c'est le tour, pour savoir quel minuteur décrémenter.
  * **`startGame()` :** Cette fonction est appelée par le bouton "Commencer". Elle met `gameStarted` à `true` et réinitialise les minuteurs.
  * **`resetGameTimer()` :** Cette fonction est appelée par le bouton "Nouvelle partie". Elle réinitialise les minuteurs et met `gameStarted` à `false`. (Notez qu'elle ne réinitialise que le timer, vous devrez lier le bouton "Nouvelle partie" ici *aussi* au `resetGame` du `ChessGame` si vous voulez qu'il réinitialise le plateau).
  * **`useEffect` pour le Décompte :**
      * Un `useEffect` est utilisé pour créer un `setInterval` qui décrémente le temps du `activePlayer` toutes les secondes.
      * Le `setInterval` est conditionnel (`if (gameStarted)`).
      * Une fonction de nettoyage (`return () => clearInterval(timerId);`) est essentielle pour éviter les fuites de mémoire et les bugs lorsque le composant est démonté ou que les dépendances changent.
      * Il vérifie si le temps d'un joueur atteint 0 pour arrêter le jeu.
  * **`formatTime()` :** Une fonction utilitaire pour convertir les secondes en format "MM:SS".
  * **`handleTurnChange(newTurn)` :** C'est une fonction de *callback* passée à `ChessGame`. Elle sera appelée par `ChessGame` après chaque coup valide pour informer `Index.jsx` de quel joueur c'est le tour, permettant ainsi de basculer le minuteur actif.
  * **Affichage des Minuteurs :** Des `div` stylisées sont ajoutées dans la section de configuration pour afficher le temps de chaque joueur. Le fond est mis en évidence pour le joueur actif.
  * **Désactivation du Bouton "Commencer" :** Le bouton "Commencer" est désactivé si `gameStarted` est `true` pour éviter de le cliquer plusieurs fois.
  * **Passage des Props à `ChessGame` :** `onTurnChange` et `gameStarted` sont passés comme nouvelles props à `ChessGame`.

**Dans `ChessGame.jsx` :**

  * **Nouvelles Props :** Le composant `ChessGame` accepte maintenant `onTurnChange` et `gameStarted`.
  * **Désactivation des Mouvements :**
    ```javascript
    if (!gameStarted) {
        setGameStatus('Cliquez sur "Commencer" pour démarrer la partie !');
        return false;
    }
    ```
    Cette logique est ajoutée au début de `onPieceDrop` pour empêcher les joueurs de bouger les pièces avant que la partie ne soit officiellement commencée.
  * **Notification du Changement de Tour :** Dans le `useEffect` qui s'exécute après chaque `setGamePosition` :
    ```javascript
    if (onTurnChange) {
      onTurnChange(chess.current.turn());
    }
    ```
    Après un coup valide, `ChessGame` appelle `onTurnChange` pour dire à `Index.jsx` de qui est le tour (`'w'` pour blanc, `'b'` pour noir). Ceci est crucial pour que le minuteur décrémente le bon joueur.
  * **Dépendances des `useCallback` et `useEffect` :** J'ai mis à jour les tableaux de dépendances (`[]`) pour inclure les nouvelles props (`gameStarted`, `onTurnChange`) afin de s'assurer que les fonctions sont recréées si ces props changent (ce qui est important pour `useCallback`).

Après ces modifications, le minuteur devrait s'afficher et décompter pour le joueur actif une fois que vous cliquez sur "Commencer". Le temps s'arrêtera si le jeu n'est pas démarré ou si un joueur n'a plus de temps.