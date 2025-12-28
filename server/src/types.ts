export type Player = "X" | "O";
export type SquareValue = Player | null;
export type Board = SquareValue[];
export type RoomStatus = "waiting" | "playing" | "finished";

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
