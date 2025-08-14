// src/components/Index.jsx
import { useCallback, useEffect, useState } from 'react';
import ChessGame from './ChessGame';
import Header from './Header';

function Index() {
  const [ boardOrientation, setBoardOrientation ] = useState('white');
  const [ askNewGame, setAskNewGame ] = useState(false);
  const [ gameStarted, setGameStarted ] = useState(false);
  const [ time, setTime ] = useState('300');
  const [ whiteTime, setWhiteTime ] = useState(Number('300'));
  const [ blackTime, setBlackTime ] = useState(Number('300'));
  const [ activePlayer, setActivePlayer ] = useState('white');
  const [ gameOverMessage, setGameOverMessage ] = useState(null);
  const [ shakeStartButton, setShakeStartButton ] = useState(false);
  const [ whiteCapturedPieces, setWhiteCapturedPieces ] = useState([]);
  const [ blackCapturedPieces, setBlackCapturedPieces ] = useState([]);

  const playAsWhite = () => {
    setBoardOrientation('white');
  };

  const playAsBlack = () => {
    setBoardOrientation('black');
  };

  const startNewGame = () => {
    setAskNewGame(true); // Indique au composant enfant de réinitialiser l'échiquier
    setGameStarted(true);
    setGameOverMessage(null);
    setWhiteTime(Number(time));
    setBlackTime(Number(time));
    setActivePlayer('white');
    setWhiteCapturedPieces([]); 
    setBlackCapturedPieces([]); 

    // Réinitialise l'état 'askNewGame' pour le prochain re-render
    setTimeout(() => {
      setAskNewGame(false);
    }, 50); 
  };
  
  const newGame = () => {
    if (confirm("Voulez-vous faire une nouvelle partie ? ")) {
      startNewGame();
    }
  };
  
  const handleForfeit = () => {
    setGameStarted(false);
    const forfeitMessage = boardOrientation === 'white' 
      ? 'Partie abandonnée ! Les blancs ont perdu.' 
      : 'Partie abandonnée ! Les noirs ont perdu.';
    setGameOverMessage(forfeitMessage);
  };
  
  const handleIllegalMoveBeforeStart = () => {
    setShakeStartButton(true);
    setTimeout(() => {
      setShakeStartButton(false);
    }, 500); 
  };

  useEffect(() => {
    if (!gameStarted) {
      if (time === 'none') {
        setWhiteTime(Infinity);
        setBlackTime(Infinity);
      } else {
        setWhiteTime(Number(time));
        setBlackTime(Number(time));
      }
    }
  }, [time, gameStarted]);

  useEffect(() => {
    let timerId;
    if (gameStarted && time !== 'none' && !gameOverMessage) {
      timerId = setInterval(() => {
        if (activePlayer === 'white') {
          setWhiteTime((prevTime) => prevTime > 0 ? prevTime - 1 : 0);
        } else {
          setBlackTime((prevTime) => prevTime > 0 ? prevTime - 1 : 0);
        }

        if (whiteTime === 0 || blackTime === 0){
          clearInterval(timerId);
          setGameStarted(false);
          const loser = whiteTime === 0 ? 'blancs' : 'noirs';
          setGameOverMessage(`Les ${loser} ont perdu au temps !`);
        }
      }, 1000);
    }
    return () => clearInterval(timerId);
  }, [gameStarted, activePlayer, whiteTime, blackTime, time, gameOverMessage]);

  const formatTime = (seconds) => {
    if (seconds === Infinity) return '--:--';
    const minuts = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minuts.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  };
  
  const handleTurnChange = useCallback((newTurn) => {
    setActivePlayer(newTurn === 'w' ? 'white' : 'black');
  }, []);
  
  const handleGameOver = useCallback((message) => {
    setGameStarted(false);
    setGameOverMessage(message);
  }, []);

  const handleCapturedPieces = useCallback((capturedPieces) => {
    const whitePieces = capturedPieces.filter(p => p.color === 'w').map(p => p.captured);
    const blackPieces = capturedPieces.filter(p => p.color === 'b').map(p => p.captured);
    setWhiteCapturedPieces(whitePieces);
    setBlackCapturedPieces(blackPieces);
  }, []);

  // fonction pour obtenir le chemin de l'image
  const getPieceImage = (piece) => {
    const color = piece === piece.toUpperCase() ? 'w' : 'b';
    const pieceType = piece.toLowerCase();
    return `src/assets/pieces/${color}${pieceType.toUpperCase()}.png`;
  };

  const renderCapturedPieces = (pieces) => {
    return pieces.map((piece, index) => (
      <img 
        key={index} 
        src={getPieceImage(piece)} 
        alt={piece} 
        style={{ width: '25px', height: '25px', marginRight: '5px' }} />
    ));
  };

  const renderBoard = () => {
    const gameBoard = (
      <ChessGame 
        initialBoardOrientation={boardOrientation}
        newGame={askNewGame}
        onTurnChange={handleTurnChange}
        gameStarted={gameStarted}
        onGameOver={handleGameOver}
        gameOverMessage={gameOverMessage}
        onIllegalMoveBeforeStart={handleIllegalMoveBeforeStart}
        onCapturedPieces={handleCapturedPieces}
      />
    );
    
    // Le rendu de la capture se base sur l'orientation de l'échiquier
    const blackPiecesDisplay = renderCapturedPieces(blackCapturedPieces);
    const whitePiecesDisplay = renderCapturedPieces(whiteCapturedPieces);
    
    if (boardOrientation === 'white') {
      return (
        <>
          <div className='d-flex justify-content-end fs-4'>noir: {formatTime(blackTime)}</div>
          <div className="captured-pieces d-flex justify-content-end">{blackPiecesDisplay}</div>
          {gameBoard}
          <div className='fs-4 '>blanc: {formatTime(whiteTime)}</div>
          <div className="captured-pieces">{whitePiecesDisplay}</div>
        </>
      );
    } else {
      return (
        <>
          <div className='d-flex justify-content-end fs-4'>blanc: {formatTime(whiteTime)}</div>
          <div className="captured-pieces d-flex justify-content-end">{whitePiecesDisplay}</div>
          {gameBoard}
          <div className='fs-4 '>noir: {formatTime(blackTime)}</div>
          <div className="captured-pieces">{blackPiecesDisplay}</div>
        </>
      );
    }
  };

  return (
    <>
     <div>
      <Header />
      <div className='section d-flex'>
        {/* appel pour rejoindre la communauté */}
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

        {/* bloc contenant game */}
        <div className="bloc-game d-flex justify-content-center w-50 me-2">
          <div>
            {renderBoard()}
          </div>  
        </div>

        {/* bloc contenant les configurations du jeu */}
        <div className="bloc-description d-flex flex-column align-items-center w-25 me-2 rounded p-3 text-center">
            <h4 className="text-">Ici, vous pouvez configurer le jeu à votre préférence.</h4>
            <p className="">Jouer comme: <br />
              <button 
                type="button" 
                className="couleur_secondaire rounded me-2"
                style={{ backgroundColor: boardOrientation === 'white' ? '#8B4513' : '' }}
                onClick={playAsWhite}
              >
                Blanc
              </button>
              <button 
                type="button" 
                className="couleur_secondaire rounded me-2"
                style={{ backgroundColor: boardOrientation === 'black' ? '#8B4513' : '' }}
                onClick={playAsBlack}
              >
                Noir
              </button>
            </p>
            <p>
                Niveau:<br />
                <select className="p-2 couleur_secondaire text-center">
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3" defaultValue>3</option>
                    <option value="4">4</option>
                </select>
            </p>
            <p>
                Minuteur:<br />
                <select 
                  className="p-2 couleur_secondaire text-light"
                  onChange={(e) => setTime(e.target.value)}
                  value={time}
                >
                    <option value='none'>Aucune</option>
                    <option value='60'>1 min</option>
                    <option value='300'>5 min</option>
                    <option value='600'>10 min</option>
                </select>               
            </p>
            <p>
                Couleur de la table: <br />
                <select className="p-2 couleur_secondaire  text-light text-center">
                    <option>Par défaut</option>
                    <option>Rouge</option>
                    <option>Verte</option>
                    <option>Bleue</option>
                </select>               
            </p>
            <hr />
            <div className="d-flex">
                {gameStarted && (
                    <button 
                      type="button" 
                      className="me-2 couleur_primaire"
                      onClick={handleForfeit}
                    >Abandonner</button>
                )}
                {!gameStarted && (
                    <button 
                      type="button" 
                      className={`me-2 couleur_primaire ${shakeStartButton ? 'shake-animation' : ''}`}
                      onClick={startNewGame}
                    >Commencer</button>
                )}
                <button 
                  type="button" 
                  className="fs-6 couleur_secondaire"
                  onClick={newGame}
                >Nouvelle partie</button>
            </div>
        </div>  
      </div>
      <footer className="text-center fs-6 mt-3">
        Tous droits résérvés. Copyright 2026.<br />
        Cheeck'aby
    </footer>
     </div>
    </>
  );
}

export default Index;