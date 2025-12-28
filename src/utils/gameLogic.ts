import { Board, Player, WINNING_COMBINATIONS } from "../types/game";

export const checkWinner = (
  board: Board
): { winner: Player | null; winningLine: number[] | null } => {
  for (const combination of WINNING_COMBINATIONS) {
    const [a, b, c] = combination;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a] as Player, winningLine: combination };
    }
  }
  return { winner: null, winningLine: null };
};

export const checkDraw = (board: Board): boolean => {
  return board.every((square) => square !== null);
};
