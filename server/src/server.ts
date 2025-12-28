import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";
import cors from "cors";
import { RoomManager } from "./roomManager.js";
import { checkWinner, checkDraw } from "./gameLogic.js";
import { Player } from "./types.js";

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: ["http://localhost:5173", "http://localhost:5174"],
    methods: ["GET", "POST"],
  },
});

app.use(cors());
app.use(express.json());

const roomManager = new RoomManager();

io.on("connection", (socket) => {
  console.log(`✅ Client connected: ${socket.id}`);

  // Create a new room
  socket.on("createRoom", (playerName: string) => {
    const roomId = roomManager.generateRoomId();
    const room = roomManager.createRoom(roomId, playerName, socket.id);
    socket.join(roomId);

    socket.emit("roomCreated", {
      roomId,
      playerSymbol: "X",
      room,
    });

    console.log(`🎮 Room created: ${roomId} by ${playerName}`);
  });

  // Join an existing room
  socket.on(
    "joinRoom",
    ({ roomId, playerName }: { roomId: string; playerName: string }) => {
      const room = roomManager.joinRoom(roomId, playerName, socket.id);

      if (!room) {
        socket.emit("error", { message: "Room not found or full" });
        return;
      }

      socket.join(roomId);

      // Notify the player who joined
      socket.emit("playerJoined", {
        roomId,
        playerSymbol: "O",
        room,
      });

      // Notify the room creator
      io.to(roomId).emit("gameStart", { room });

      console.log(`🎮 ${playerName} joined room: ${roomId}`);
    }
  );

  // Handle player move
  socket.on(
    "makeMove",
    ({ roomId, index }: { roomId: string; index: number }) => {
      const room = roomManager.getRoom(roomId);

      if (!room) {
        socket.emit("error", { message: "Room not found" });
        return;
      }

      // Validate: is it this player's turn?
      const playerSymbol = roomManager.getPlayerSymbol(roomId, socket.id);
      if (!playerSymbol || playerSymbol !== room.currentTurn) {
        socket.emit("error", { message: "Not your turn" });
        return;
      }

      // Validate: is the square empty?
      if (room.board[index] !== null) {
        socket.emit("error", { message: "Square already filled" });
        return;
      }

      // Validate: is the game active?
      if (room.status !== "playing") {
        socket.emit("error", { message: "Game is not active" });
        return;
      }

      // Update the board
      const newBoard = [...room.board];
      newBoard[index] = playerSymbol;
      roomManager.updateBoard(roomId, newBoard, index);

      // Check for winner
      const { winner, winningLine } = checkWinner(newBoard);
      if (winner) {
        roomManager.setWinner(roomId, winner, winningLine!);
        const updatedRoom = roomManager.getRoom(roomId);
        io.to(roomId).emit("gameOver", { room: updatedRoom });
        console.log(`🏆 ${winner} wins in room ${roomId}`);
        return;
      }

      // Check for draw
      if (checkDraw(newBoard)) {
        roomManager.setDraw(roomId);
        const updatedRoom = roomManager.getRoom(roomId);
        io.to(roomId).emit("gameOver", { room: updatedRoom });
        console.log(`🤝 Draw in room ${roomId}`);
        return;
      }

      // Switch turn and broadcast update
      roomManager.switchTurn(roomId);
      const updatedRoom = roomManager.getRoom(roomId);
      io.to(roomId).emit("gameStateUpdate", { room: updatedRoom });
    }
  );

  // Handle player leaving
  socket.on("leaveRoom", () => {
    const result = roomManager.removePlayer(socket.id);
    if (result) {
      const { room, remainingPlayer } = result;
      if (remainingPlayer && room.status === "finished") {
        // Opponent won by default
        io.to(room.roomId).emit("opponentWin", { room });
        console.log(
          `🏆 ${remainingPlayer} wins by default in room ${room.roomId}`
        );
      } else {
        io.to(room.roomId).emit("playerDisconnected", {
          message: "Opponent disconnected. Game ended.",
        });
      }
      console.log(`👋 Player left room: ${room.roomId}`);
    }
  });

  // Handle disconnect
  socket.on("disconnect", () => {
    const result = roomManager.removePlayer(socket.id);
    if (result) {
      const { room, remainingPlayer } = result;
      if (remainingPlayer && room.status === "finished") {
        // Opponent won by default
        io.to(room.roomId).emit("opponentWin", { room });
        console.log(
          `🏆 ${remainingPlayer} wins by default in room ${room.roomId}`
        );
      } else {
        io.to(room.roomId).emit("playerDisconnected", {
          message: "Opponent disconnected. Game ended.",
        });
      }
      console.log(`❌ Player disconnected from room: ${room.roomId}`);
    }
    console.log(`❌ Client disconnected: ${socket.id}`);
  });

  // Handle rematch request
  socket.on("requestRematch", ({ roomId }: { roomId: string }) => {
    const room = roomManager.resetGame(roomId);
    if (room) {
      io.to(roomId).emit("gameStart", { room });
      console.log(`🔄 Rematch started in room ${roomId}`);
    }
  });
});

const PORT = process.env.PORT || 3001;
httpServer.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
