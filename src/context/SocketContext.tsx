import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import { io, Socket } from "socket.io-client";
import toast from "react-hot-toast";
import { Room, Player, SOCKET_EVENTS } from "../types/game";

interface SocketContextType {
  socket: Socket | null;
  connected: boolean;
  room: Room | null;
  playerSymbol: Player | null;
  playerName: string;
  setPlayerName: (name: string) => void;
  createRoom: () => void;
  joinRoom: (roomId: string) => void;
  makeMove: (index: number) => void;
  leaveRoom: () => void;
  requestRematch: () => void;
}

const SocketContext = createContext<SocketContextType | null>(null);

export const useSocket = () => {
  const context = useContext(SocketContext);
  if (!context) {
    throw new Error("useSocket must be used within SocketProvider");
  }
  return context;
};

interface SocketProviderProps {
  children: ReactNode;
}

export const SocketProvider = ({ children }: SocketProviderProps) => {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [connected, setConnected] = useState(false);
  const [room, setRoom] = useState<Room | null>(null);
  const [playerSymbol, setPlayerSymbol] = useState<Player | null>(null);
  const [playerName, setPlayerName] = useState("");

  useEffect(() => {
    const newSocket = io("http://localhost:3001");
    setSocket(newSocket);

    newSocket.on("connect", () => {
      setConnected(true);
      console.log("Connected to server");
    });

    newSocket.on("disconnect", () => {
      setConnected(false);
      console.log("Disconnected from server");
    });

    newSocket.on(
      SOCKET_EVENTS.ROOM_CREATED,
      ({ roomId, playerSymbol, room }) => {
        setRoom(room);
        setPlayerSymbol(playerSymbol);
        toast.success(`Room created: ${roomId}`);
      }
    );

    newSocket.on(
      SOCKET_EVENTS.PLAYER_JOINED,
      ({ roomId, playerSymbol, room }) => {
        setRoom(room);
        setPlayerSymbol(playerSymbol);
        toast.success(`Joined room: ${roomId}`);
      }
    );

    newSocket.on(SOCKET_EVENTS.GAME_START, ({ room }) => {
      setRoom(room);
      toast.success("Game started! Both players connected.");
    });

    newSocket.on(SOCKET_EVENTS.GAME_STATE_UPDATE, ({ room }) => {
      setRoom(room);
    });

    newSocket.on(SOCKET_EVENTS.GAME_OVER, ({ room }) => {
      setRoom(room);
      if (room.winner) {
        toast.success(`${room.winner} wins!`, { duration: 5000 });
      } else if (room.isDraw) {
        toast("It's a draw!", { duration: 5000 });
      }
    });

    newSocket.on(SOCKET_EVENTS.OPPONENT_WIN, ({ room }) => {
      setRoom(room);
      toast.success("You win! Opponent disconnected.", { duration: 5000 });
    });

    newSocket.on(SOCKET_EVENTS.PLAYER_DISCONNECTED, ({ message }) => {
      toast.error(message);
      setRoom(null);
      setPlayerSymbol(null);
    });

    newSocket.on(SOCKET_EVENTS.ERROR, ({ message }) => {
      toast.error(message);
    });

    return () => {
      newSocket.close();
    };
  }, []);

  const createRoom = () => {
    if (socket && playerName) {
      socket.emit(SOCKET_EVENTS.CREATE_ROOM, playerName);
    }
  };

  const joinRoom = (roomId: string) => {
    if (socket && playerName) {
      socket.emit(SOCKET_EVENTS.JOIN_ROOM, { roomId, playerName });
    }
  };

  const makeMove = (index: number) => {
    if (socket && room) {
      socket.emit(SOCKET_EVENTS.MAKE_MOVE, { roomId: room.roomId, index });
    }
  };

  const leaveRoom = () => {
    if (socket) {
      socket.emit(SOCKET_EVENTS.LEAVE_ROOM);
      setRoom(null);
      setPlayerSymbol(null);
    }
  };

  const requestRematch = () => {
    if (socket && room) {
      socket.emit(SOCKET_EVENTS.REQUEST_REMATCH, { roomId: room.roomId });
    }
  };

  return (
    <SocketContext.Provider
      value={{
        socket,
        connected,
        room,
        playerSymbol,
        playerName,
        setPlayerName,
        createRoom,
        joinRoom,
        makeMove,
        leaveRoom,
        requestRematch,
      }}
    >
      {children}
    </SocketContext.Provider>
  );
};
