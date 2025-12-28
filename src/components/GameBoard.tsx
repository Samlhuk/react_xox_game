import { Board } from "../types/game";
import Square from "./Square";

interface GameBoardProps {
  board: Board;
  onSquareClick: (index: number) => void;
  winningLine: number[] | null;
  isGameOver: boolean;
  lastMove: number | null;
}

export default function GameBoard({
  board,
  onSquareClick,
  winningLine,
  isGameOver,
  lastMove,
}: GameBoardProps) {
  return (
    <div className="grid grid-cols-3 gap-3 p-6 bg-gray-900 rounded-xl shadow-2xl">
      {board.map((value, index) => (
        <Square
          key={index}
          value={value}
          onClick={() => onSquareClick(index)}
          isWinningSquare={winningLine?.includes(index) || false}
          isDisabled={isGameOver || value !== null}
          isLastMove={lastMove === index}
        />
      ))}
    </div>
  );
}
