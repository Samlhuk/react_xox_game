export type Player = "X" | "O";
export type SquareValue = Player | null;
export type Board = SquareValue[];
export type GameStatus = "playing" | "won" | "draw";
export type RoomStatus = "waiting" | "playing" | "finished";

export interface GameState {
  board: Board;
  currentPlayer: Player;
  winner: Player | null;
  isDraw: boolean;
  winningLine: number[] | null;
}

export interface PlayerInfo {
  socketId: string;
  name: string;
  symbol: Player;
}

export interface Room {
  roomId: string;
  players: {
    X: PlayerInfo | null;
    O: PlayerInfo | null;
  };
  board: Board;
  currentTurn: Player;
  status: RoomStatus;
  winner: Player | null;
  winningLine: number[] | null;
  isDraw: boolean;
  lastMove: number | null;
}

export const WINNING_COMBINATIONS: number[][] = [
  // Rows
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  // Columns
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  // Diagonals
  [0, 4, 8],
  [2, 4, 6],
];

// Socket event names
export const SOCKET_EVENTS = {
  // Client → Server
  CREATE_ROOM: "createRoom",
  JOIN_ROOM: "joinRoom",
  MAKE_MOVE: "makeMove",
  LEAVE_ROOM: "leaveRoom",
  REQUEST_REMATCH: "requestRematch",

  // Server → Client
  ROOM_CREATED: "roomCreated",
  PLAYER_JOINED: "playerJoined",
  GAME_START: "gameStart",
  GAME_STATE_UPDATE: "gameStateUpdate",
  GAME_OVER: "gameOver",
  OPPONENT_WIN: "opponentWin",
  PLAYER_DISCONNECTED: "playerDisconnected",
  ERROR: "error",
} as const;
