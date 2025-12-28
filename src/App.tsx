import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { SocketProvider } from "./context/SocketContext";
import Home from "./pages/Home";
import RoomSelect from "./pages/RoomSelect";
import WaitingRoom from "./pages/WaitingRoom";
import Game from "./pages/Game";

function App() {
  return (
    <SocketProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/room-select" element={<RoomSelect />} />
          <Route path="/waiting-room" element={<WaitingRoom />} />
          <Route path="/game" element={<Game />} />
        </Routes>
      </Router>
      <Toaster
        position="top-center"
        toastOptions={{
          duration: 3000,
          style: {
            background: "#1f2937",
            color: "#fff",
            border: "1px solid #374151",
          },
          success: {
            iconTheme: {
              primary: "#10b981",
              secondary: "#fff",
            },
          },
          error: {
            iconTheme: {
              primary: "#ef4444",
              secondary: "#fff",
            },
          },
        }}
      />
    </SocketProvider>
  );
}

export default App;
