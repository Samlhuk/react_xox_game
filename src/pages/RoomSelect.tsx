import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSocket } from "../context/SocketContext";

export default function RoomSelect() {
  const [roomId, setRoomId] = useState("");
  const [mode, setMode] = useState<"create" | "join" | null>(null);
  const { createRoom, joinRoom, playerName } = useSocket();
  const navigate = useNavigate();

  const handleCreateRoom = () => {
    createRoom();
    navigate("/waiting-room");
  };

  const handleJoinRoom = (e: React.FormEvent) => {
    e.preventDefault();
    if (roomId.trim()) {
      joinRoom(roomId.trim().toUpperCase());
      navigate("/game");
    }
  };

  if (!playerName) {
    navigate("/");
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 flex items-center justify-center p-4">
      <div className="max-w-lg w-full">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold mb-2 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            Welcome, {playerName}!
          </h1>
          <p className="text-gray-400 text-lg">Choose how to play</p>
        </div>

        <div className="space-y-4">
          {/* Create Room Option */}
          <div className="bg-gray-800 rounded-xl p-6 shadow-2xl border border-gray-700">
            <button
              onClick={() => setMode(mode === "create" ? null : "create")}
              className="w-full text-left"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-white mb-2">
                    🎮 Create Room
                  </h2>
                  <p className="text-gray-400">
                    Start a new game and invite a friend
                  </p>
                </div>
                <svg
                  className={`w-6 h-6 text-purple-500 transition-transform ${
                    mode === "create" ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>
            </button>

            {mode === "create" && (
              <div className="mt-6 pt-6 border-t border-gray-700">
                <button
                  onClick={handleCreateRoom}
                  className="w-full px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-purple-500/50"
                >
                  Create New Room
                </button>
              </div>
            )}
          </div>

          {/* Join Room Option */}
          <div className="bg-gray-800 rounded-xl p-6 shadow-2xl border border-gray-700">
            <button
              onClick={() => setMode(mode === "join" ? null : "join")}
              className="w-full text-left"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-white mb-2">
                    🚪 Join Room
                  </h2>
                  <p className="text-gray-400">
                    Enter a room code to join a game
                  </p>
                </div>
                <svg
                  className={`w-6 h-6 text-blue-500 transition-transform ${
                    mode === "join" ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>
            </button>

            {mode === "join" && (
              <form
                onSubmit={handleJoinRoom}
                className="mt-6 pt-6 border-t border-gray-700"
              >
                <label
                  htmlFor="roomId"
                  className="block text-sm font-medium text-gray-300 mb-2"
                >
                  Room Code
                </label>
                <input
                  type="text"
                  id="roomId"
                  value={roomId}
                  onChange={(e) => setRoomId(e.target.value.toUpperCase())}
                  placeholder="e.g., ABC123"
                  className="w-full px-4 py-3 bg-gray-900 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all uppercase"
                  maxLength={6}
                  required
                />
                <button
                  type="submit"
                  className="w-full mt-4 px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-lg hover:from-blue-600 hover:to-cyan-600 transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-blue-500/50"
                >
                  Join Room
                </button>
              </form>
            )}
          </div>
        </div>

        <button
          onClick={() => navigate("/")}
          className="mt-6 w-full px-4 py-2 text-gray-400 hover:text-white transition-colors"
        >
          ← Back
        </button>
      </div>
    </div>
  );
}
