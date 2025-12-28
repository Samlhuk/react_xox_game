import { Room, Player, PlayerInfo } from "./types.js";

export class RoomManager {
  private rooms: Map<string, Room> = new Map();

  generateRoomId(): string {
    return Math.random().toString(36).substring(2, 8).toUpperCase();
  }

  createRoom(roomId: string, playerName: string, socketId: string): Room {
    const room: Room = {
      roomId,
      players: {
        X: { socketId, name: playerName, symbol: "X" },
        O: null,
      },
      board: Array(9).fill(null),
      currentTurn: "X",
      status: "waiting",
      winner: null,
      winningLine: null,
      isDraw: false,
      lastMove: null,
    };
    this.rooms.set(roomId, room);
    return room;
  }

  joinRoom(roomId: string, playerName: string, socketId: string): Room | null {
    const room = this.rooms.get(roomId);
    if (!room) return null;
    if (room.status !== "waiting") return null;
    if (room.players.O) return null; // Room is full

    room.players.O = { socketId, name: playerName, symbol: "O" };
    room.status = "playing";
    this.rooms.set(roomId, room);
    return room;
  }

  getRoom(roomId: string): Room | undefined {
    return this.rooms.get(roomId);
  }

  getRoomBySocketId(socketId: string): Room | undefined {
    for (const room of this.rooms.values()) {
      if (
        room.players.X?.socketId === socketId ||
        room.players.O?.socketId === socketId
      ) {
        return room;
      }
    }
    return undefined;
  }

  updateBoard(roomId: string, board: Board, lastMove: number): void {
    const room = this.rooms.get(roomId);
    if (room) {
      room.board = board;
      room.lastMove = lastMove;
      this.rooms.set(roomId, room);
    }
  }

  setWinner(roomId: string, winner: Player, winningLine: number[]): void {
    const room = this.rooms.get(roomId);
    if (room) {
      room.winner = winner;
      room.winningLine = winningLine;
      room.status = "finished";
      this.rooms.set(roomId, room);
    }
  }

  setDraw(roomId: string): void {
    const room = this.rooms.get(roomId);
    if (room) {
      room.isDraw = true;
      room.status = "finished";
      this.rooms.set(roomId, room);
    }
  }

  switchTurn(roomId: string): void {
    const room = this.rooms.get(roomId);
    if (room) {
      room.currentTurn = room.currentTurn === "X" ? "O" : "X";
      this.rooms.set(roomId, room);
    }
  }

  removePlayer(
    socketId: string
  ): { room: Room; remainingPlayer: Player | null } | undefined {
    const room = this.getRoomBySocketId(socketId);
    if (!room) return undefined;

    // Determine which player is leaving and who remains
    let remainingPlayer: Player | null = null;
    if (room.players.X?.socketId === socketId && room.players.O) {
      remainingPlayer = "O";
    } else if (room.players.O?.socketId === socketId && room.players.X) {
      remainingPlayer = "X";
    }

    // Award win to remaining player if game was active
    if (remainingPlayer && room.status === "playing") {
      room.winner = remainingPlayer;
      room.status = "finished";
      this.rooms.set(room.roomId, room);
      return { room, remainingPlayer };
    }

    // Remove the room entirely
    this.rooms.delete(room.roomId);
    return { room, remainingPlayer };
  }

  getPlayerSymbol(roomId: string, socketId: string): Player | null {
    const room = this.rooms.get(roomId);
    if (!room) return null;
    if (room.players.X?.socketId === socketId) return "X";
    if (room.players.O?.socketId === socketId) return "O";
    return null;
  }

  resetGame(roomId: string): Room | null {
    const room = this.rooms.get(roomId);
    if (!room) return null;

    room.board = Array(9).fill(null);
    room.currentTurn = "X";
    room.status = "playing";
    room.winner = null;
    room.winningLine = null;
    room.isDraw = false;
    room.lastMove = null;
    this.rooms.set(roomId, room);
    return room;
  }
}
