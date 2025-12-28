import { Player } from "../types/game";

interface StatusBarProps {
  currentPlayer: Player;
  winner: Player | null;
  isDraw: boolean;
  onRestart: () => void;
}

export default function StatusBar({
  currentPlayer,
  winner,
  isDraw,
  onRestart,
}: StatusBarProps) {
  const getStatusMessage = () => {
    if (winner) {
      return (
        <span className="text-green-400 text-2xl font-bold animate-bounce">
          🎉 Player {winner} Wins! 🎉
        </span>
      );
    }
    if (isDraw) {
      return (
        <span className="text-yellow-400 text-2xl font-bold">
          🤝 It's a Draw! 🤝
        </span>
      );
    }
    return (
      <span className="text-xl">
        Current Turn:
        <span
          className={`ml-2 font-bold text-3xl ${
            currentPlayer === "X" ? "text-blue-400" : "text-red-400"
          }`}
        >
          {currentPlayer}
        </span>
      </span>
    );
  };

  return (
    <div className="bg-gray-800 rounded-xl p-6 shadow-xl mb-6">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">{getStatusMessage()}</div>
        <button
          onClick={onRestart}
          className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-purple-500/50"
        >
          🔄 Restart Game
        </button>
      </div>
    </div>
  );
}
