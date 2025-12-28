import { Player, Room } from "../types/game";

interface GameEndModalProps {
  room: Room;
  playerSymbol: Player;
  onRematch: () => void;
  onLeave: () => void;
}

export default function GameEndModal({
  room,
  playerSymbol,
  onRematch,
  onLeave,
}: GameEndModalProps) {
  if (room.status !== "finished") return null;

  const isWinner = room.winner === playerSymbol;
  const opponent = room.players[playerSymbol === "X" ? "O" : "X"];
  const me = room.players[playerSymbol];

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn">
      <div className="bg-gray-800 rounded-2xl p-8 max-w-md w-full shadow-2xl border-2 border-gray-700 transform animate-scaleIn">
        {/* Result Icon & Message */}
        <div className="text-center mb-6">
          {room.isDraw ? (
            <>
              <div className="text-7xl mb-4">🤝</div>
              <h2 className="text-4xl font-bold text-yellow-400 mb-2">
                It's a Draw!
              </h2>
              <p className="text-gray-400">Well played by both!</p>
            </>
          ) : isWinner ? (
            <>
              <div className="text-7xl mb-4 animate-bounce">🎉</div>
              <h2 className="text-4xl font-bold text-green-400 mb-2">
                You Win!
              </h2>
              <p className="text-gray-400">Congratulations, {me?.name}!</p>
            </>
          ) : (
            <>
              <div className="text-7xl mb-4">😔</div>
              <h2 className="text-4xl font-bold text-red-400 mb-2">You Lose</h2>
              <p className="text-gray-400">{opponent?.name} wins this round!</p>
            </>
          )}
        </div>

        {/* Player Stats */}
        <div className="bg-gray-900 rounded-lg p-4 mb-6">
          <div className="grid grid-cols-2 gap-4 text-center">
            <div>
              <div
                className={`w-16 h-16 mx-auto ${
                  playerSymbol === "X" ? "bg-blue-500" : "bg-red-500"
                } rounded-full flex items-center justify-center text-3xl font-bold mb-2`}
              >
                {playerSymbol}
              </div>
              <p className="text-sm text-gray-400">{me?.name}</p>
              <p className="text-lg font-semibold text-white">
                {isWinner && !room.isDraw
                  ? "👑 Winner"
                  : room.isDraw
                  ? "🤝"
                  : ""}
              </p>
            </div>
            <div>
              <div
                className={`w-16 h-16 mx-auto ${
                  playerSymbol === "X" ? "bg-red-500" : "bg-blue-500"
                } rounded-full flex items-center justify-center text-3xl font-bold mb-2`}
              >
                {playerSymbol === "X" ? "O" : "X"}
              </div>
              <p className="text-sm text-gray-400">{opponent?.name}</p>
              <p className="text-lg font-semibold text-white">
                {!isWinner && !room.isDraw
                  ? "👑 Winner"
                  : room.isDraw
                  ? "🤝"
                  : ""}
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={onRematch}
            className="flex-1 px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-semibold rounded-lg hover:from-green-600 hover:to-emerald-600 transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-green-500/50"
          >
            🔄 Rematch
          </button>
          <button
            onClick={onLeave}
            className="flex-1 px-6 py-3 bg-gradient-to-r from-gray-600 to-gray-700 text-white font-semibold rounded-lg hover:from-gray-700 hover:to-gray-800 transition-all duration-200 transform hover:scale-105"
          >
            🚪 Leave
          </button>
        </div>

        <p className="text-center text-gray-500 text-xs mt-4">
          Room: {room.roomId}
        </p>
      </div>
    </div>
  );
}
