import { SquareValue } from "../types/game";

interface SquareProps {
  value: SquareValue;
  onClick: () => void;
  isWinningSquare: boolean;
  isDisabled: boolean;
  isLastMove: boolean;
}

export default function Square({
  value,
  onClick,
  isWinningSquare,
  isDisabled,
  isLastMove,
}: SquareProps) {
  return (
    <button
      onClick={onClick}
      disabled={isDisabled}
      className={`
        w-24 h-24 sm:w-28 sm:h-28 
        text-4xl sm:text-5xl font-bold 
        bg-gray-800 
        border-2 border-gray-600 
        rounded-lg 
        transition-all duration-200 
        ${
          !isDisabled && !value
            ? "hover:bg-gray-700 hover:scale-105 cursor-pointer"
            : ""
        } 
        ${isDisabled ? "cursor-not-allowed" : ""} 
        ${isWinningSquare ? "bg-green-600 border-green-400 animate-pulse" : ""} 
        ${
          isLastMove && !isWinningSquare
            ? "bg-purple-900/50 border-purple-500"
            : ""
        }
        ${value === "X" ? "text-blue-400" : ""} 
        ${value === "O" ? "text-red-400" : ""}
        ${
          !value && !isDisabled
            ? "hover:shadow-lg hover:shadow-blue-500/50"
            : ""
        }
      `}
    >
      {value}
    </button>
  );
}
