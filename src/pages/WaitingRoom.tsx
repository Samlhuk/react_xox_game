import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useSocket } from "../context/SocketContext";

export default function WaitingRoom() {
  const { room, playerSymbol } = useSocket();
  const navigate = useNavigate();

  useEffect(() => {
    if (room?.status === "playing") {
      navigate("/game");
    }
  }, [room?.status, navigate]);

  if (!room || !playerSymbol) {
    navigate("/room-select");
    return null;
  }

  const isHost = playerSymbol === "X";
  const opponent = room.players[playerSymbol === "X" ? "O" : "X"];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            Waiting Room
          </h1>
          <p className="text-gray-400 text-lg">
            Share the room code with your friend
          </p>
        </div>

        {/* Room Code Display */}
        <div className="bg-gray-800 rounded-xl p-8 shadow-2xl border border-gray-700 mb-6">
          <div className="text-center">
            <p className="text-gray-400 text-sm mb-2">Room Code</p>
            <div className="inline-block bg-gray-900 px-8 py-4 rounded-lg border-2 border-purple-500">
              <p className="text-5xl font-bold text-white tracking-widest">
                {room.roomId}
              </p>
            </div>
            <p className="text-gray-500 text-sm mt-4">
              Copy and share this code
            </p>
          </div>
        </div>

        {/* Players */}
        <div className="bg-gray-800 rounded-xl p-6 shadow-2xl border border-gray-700">
          <h2 className="text-xl font-bold text-white mb-4">Players</h2>

          <div className="space-y-4">
            {/* Player X */}
            <div
              className={`flex items-center justify-between p-4 rounded-lg ${
                isHost
                  ? "bg-blue-500/20 border-2 border-blue-500"
                  : "bg-gray-700"
              }`}
            >
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-2xl font-bold">
                  X
                </div>
                <div>
                  <p className="font-semibold text-white">
                    {room.players.X?.name}
                  </p>
                  {isHost && <p className="text-sm text-gray-400">You</p>}
                </div>
              </div>
              <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
            </div>

            {/* Player O */}
            <div
              className={`flex items-center justify-between p-4 rounded-lg ${
                !isHost && opponent
                  ? "bg-red-500/20 border-2 border-red-500"
                  : "bg-gray-700"
              }`}
            >
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center text-2xl font-bold">
                  O
                </div>
                <div>
                  {opponent ? (
                    <>
                      <p className="font-semibold text-white">
                        {opponent.name}
                      </p>
                      {!isHost && <p className="text-sm text-gray-400">You</p>}
                    </>
                  ) : (
                    <p className="text-gray-400 italic">
                      Waiting for player...
                    </p>
                  )}
                </div>
              </div>
              {opponent ? (
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
              ) : (
                <div className="flex space-x-1">
                  <div
                    className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"
                    style={{ animationDelay: "0ms" }}
                  ></div>
                  <div
                    className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"
                    style={{ animationDelay: "150ms" }}
                  ></div>
                  <div
                    className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"
                    style={{ animationDelay: "300ms" }}
                  ></div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Status Message */}
        <div className="mt-6 text-center">
          {!opponent ? (
            <div className="bg-yellow-500/20 border border-yellow-500/30 rounded-lg p-4">
              <p className="text-yellow-400">
                ⏳ Waiting for opponent to join...
              </p>
            </div>
          ) : (
            <div className="bg-green-500/20 border border-green-500/30 rounded-lg p-4">
              <p className="text-green-400">
                ✓ Both players connected! Starting game...
              </p>
            </div>
          )}
        </div>

        <button
          onClick={() => navigate("/room-select")}
          className="mt-6 w-full px-4 py-2 text-gray-400 hover:text-white transition-colors"
        >
          ← Leave Room
        </button>
      </div>
    </div>
  );
}
