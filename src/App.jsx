//aca se decide que pantalla mostrar 
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import PantallaDeJuego from "./paginas/PantallaDeJuego";
import Leaderboard from "./paginas/Leaderboard";

export default function App() {

  return (
    <BrowserRouter> 
    <Routes>
      <Route path="/" element={<PantallaDeJuego/>} />
      <Route path="/leaderboard" element={<Leaderboard/>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
    </BrowserRouter>

  );
}