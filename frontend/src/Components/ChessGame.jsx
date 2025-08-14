import { useState, useEffect, useCallback } from "react";
import { Chess } from "chess.js";
import { Chessboard } from "react-chessboard";
import wK from '../assets/wK.png';
import bK from '../assets/bK.png';

function ChessGame({ initialBoardOrientation, newGame, onTurnChange, gameStarted, gameOverMessage, onGameOver, onIllegalMoveBeforeStart, onCapturedPieces }) {
  const savedFen = localStorage.getItem("chessGameFen");
  const initialGame = new Chess(savedFen || undefined);

  const [game, setGame] = useState(initialGame);
  const [fen, setFen] = useState(initialGame.fen());
  const [gameStatus, setGameStatus] = useState('');
  const [history, setHistory] = useState(initialGame.history());
  const [currentBoardOrientation, setCurrentBoardOrientation] = useState(initialBoardOrientation);
  const [ whiteCapturedPieces, setWhiteCapturedPieces ] = useState([]);
  const [ blackCapturedPieces, setBlackCapturedPieces ] = useState([]);

  const onDrop = useCallback((sourceSquare, targetSquare) => {
    if (!gameStarted) {
      if (onIllegalMoveBeforeStart) {
        onIllegalMoveBeforeStart();
      }
      return false;
    }
    
    const move = game.move({
      from: sourceSquare,
      to: targetSquare,
      promotion: "q"
    });
    
    if (move === null) {
      setGameStatus("Coup illégal");
      return false;
    }

    setFen(game.fen());
    setHistory(game.history());

    localStorage.setItem("chessGameFen", game.fen());

    // gestion des pièces capturées
    const newHistory = game.history({ verbose: true });
    const capturedPieces = newHistory.filter(m => m.captured);
    if (onCapturedPieces){
      onCapturedPieces(capturedPieces);
    }

    if (onTurnChange){
      onTurnChange(game.turn());
    }

    if (game.isCheckmate()) {
      const winner = game.turn() === 'w' ? 'Noirs' : 'Blancs';
      if (onGameOver) {
        onGameOver(`Échec et mat ! Les ${winner} ont gagné !`);
      }
    } else if (game.isDraw()) {
      if (onGameOver) {
        onGameOver("Match nul !");
      }
    }
    
    return true;
  }, [game, gameStarted, onTurnChange, onGameOver, onIllegalMoveBeforeStart, onCapturedPieces]);

  function resetGame() {
    const newGameInstance = new Chess();
    setGame(newGameInstance);
    setFen(newGameInstance.fen());
    setGameStatus('');
    setHistory([]);
    localStorage.removeItem("chessGameFen");
    if (onTurnChange){
      onTurnChange('w');
    }
    if (onCapturedPieces) {
      onCapturedPieces([]);
    }
  }

  useEffect(() => {
    setCurrentBoardOrientation(initialBoardOrientation);
  }, [initialBoardOrientation]);

  useEffect(() => {
    if(newGame === true){
      resetGame();
    }
  }, [newGame]);

  useEffect(() => {
    setGame(new Chess(fen));
  }, [fen]);

  return (
    <div className="d-flex">
      <Chessboard 
        position={fen} 
        boardWidth={400} 
        onPieceDrop={onDrop} 
        boardOrientation={currentBoardOrientation}
      />    
      
      <div className="mt-2 d-flex flex-column align-items-center">
        <h6 className="mt-2">
          {gameOverMessage || gameStatus }
          <br />
          Tour
          {
            game.turn() === 'w' ? <img src={wK} alt="blanc" width={50}/> : <img src={bK} alt="Noir" width={50} />
          }
        </h6>
      </div>
    </div>
  );
}

export default ChessGame;