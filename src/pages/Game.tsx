import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useSocket } from "../context/SocketContext";
import GameBoard from "../components/GameBoard";
import GameEndModal from "../components/GameEndModal";

export default function Game() {
  const { room, playerSymbol, makeMove, leaveRoom, requestRematch } = useSocket();
  const navigate = useNavigate();
  const [isProcessingMove, setIsProcessingMove] = useState(false);
  const moveTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!room || !playerSymbol) {
      navigate("/room-select");
    }
  }, [room, playerSymbol, navigate]);

  // Clear timeout on unmount
  useEffect(() => {
    return () => {
      if (moveTimeoutRef.current) {
        clearTimeout(moveTimeoutRef.current);
      }
    };
  }, []);

  if (!room || !playerSymbol) {
    return null;
  }

  const handleSquareClick = (index: number) => {
    // Prevent double clicks
    if (isProcessingMove) return;
    
    // Only allow move if it's this player's turn
    if (room.currentTurn !== playerSymbol) {
      return;
    }

    // Prevent rapid successive moves
    setIsProcessingMove(true);
    makeMove(index);

    // Debounce: reset after 300ms
    if (moveTimeoutRef.current) {
      clearTimeout(moveTimeoutRef.current);
    }
    moveTimeoutRef.current = setTimeout(() => {
      setIsProcessingMove(false);
    }, 300);
  };

  const handleLeaveGame = () => {
    leaveRoom();
    navigate("/");
  };

  const handleRematch = () => {
    requestRematch();
  };

  const isMyTurn = room.currentTurn === playerSymbol;
  const opponent = room.players[playerSymbol === "X" ? "O" : "X"];
  const me = room.players[playerSymbol];
  const gameOver = room.winner !== null || room.isDraw;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        <h1 className="text-5xl font-bold text-center mb-8 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
          Tic Tac Toe
        </h1>

        {/* Players Info */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          {/* You */}
          <div
            className={`bg-gray-800 rounded-xl p-4 border-2 ${
              isMyTurn && !gameOver
                ? "border-purple-500 shadow-lg shadow-purple-500/50"
                : "border-gray-700"
            }`}
          >
            <div className="flex items-center space-x-3">
              <div
                className={`w-12 h-12 ${
                  playerSymbol === "X" ? "bg-blue-500" : "bg-red-500"
                } rounded-full flex items-center justify-center text-2xl font-bold`}
              >
                {playerSymbol}
              </div>
              <div className="flex-1">
                <p className="font-semibold text-white">{me?.name} (You)</p>
                {isMyTurn && !gameOver && (
                  <p className="text-sm text-purple-400">Your Turn</p>
                )}
              </div>
            </div>
          </div>

          {/* Opponent */}
          <div
            className={`bg-gray-800 rounded-xl p-4 border-2 ${
              !isMyTurn && !gameOver
                ? "border-purple-500 shadow-lg shadow-purple-500/50"
                : "border-gray-700"
            }`}
          >
            <div className="flex items-center space-x-3">
              <div
                className={`w-12 h-12 ${
                  playerSymbol === "X" ? "bg-red-500" : "bg-blue-500"
                } rounded-full flex items-center justify-center text-2xl font-bold`}
              >
                {playerSymbol === "X" ? "O" : "X"}
              </div>
              <div className="flex-1">
                <p className="font-semibold text-white">{opponent?.name}</p>
                {!isMyTurn && !gameOver && (
                  <p className="text-sm text-purple-400">Opponent's Turn</p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Game Status */}
        <div className="bg-gray-800 rounded-xl p-6 shadow-xl mb-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-center sm:text-left">
              {room.winner ? (
                <span className="text-green-400 text-2xl font-bold animate-bounce">
                  🎉{" "}
                  {room.winner === playerSymbol
                    ? "You Win!"
                    : `${opponent?.name} Wins!`}{" "}
                  🎉
                </span>
              ) : room.isDraw ? (
                <span className="text-yellow-400 text-2xl font-bold">
                  🤝 It's a Draw! 🤝
                </span>
              ) : (
                <span className="text-xl">
                  {isMyTurn ? (
                    <span className="text-purple-400 font-bold">
                      Your Turn - Click a square
                    </span>
                  ) : (
                    <span className="text-gray-400">
                      Waiting for {opponent?.name}...
                    </span>
                  )}
                </span>
              )}
            </div>
            <button
              onClick={handleLeaveGame}
              className="px-6 py-3 bg-gradient-to-r from-red-500 to-pink-500 text-white font-semibold rounded-lg hover:from-red-600 hover:to-pink-600 transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-red-500/50"
            >
              🚪 Leave Game
            </button>
          </div>
        </div>

        {/* Game Board */}
        <div className="flex justify-center">
          <GameBoard
            board={room.board}
            onSquareClick={handleSquareClick}
            winningLine={room.winningLine}
            isGameOver={gameOver}
          />
        </div>

        {/* Room Info */}
        <div className="mt-8 text-center text-gray-400">
          <p className="text-sm">Room Code: {room.roomId}</p>
          <p className="text-xs mt-2">Phase 2: Multiplayer Mode</p>
        </div>
      </div>
    </div>
  );
}
