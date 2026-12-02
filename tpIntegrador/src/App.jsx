//aca se decide que pantalla mostrar 
import { useState } from "react";
import PantallaDeJuego from "./componentes/PantallaDeJuego";
import PantallaDeFin from "./componentes/PantallaDeFin";
import Leaderboard from "./componentes/Leaderboard";

export default function App() {
  const [pantalla, setPantalla] = useState("juego");
  const [resultado, setResultado] = useState({ palabras: [], puntaje: 0 });

  function terminarPartida(palabras, puntaje) {
    setResultado({ palabras, puntaje });
    setPantalla("final");
  }

  return (
    <>
      {pantalla === "juego" && <PantallaDeJuego onTerminar={terminarPartida} />}
      {pantalla === "final" && (
        <PantallaDeFin
          resultado={resultado}
          onJugarDeNuevo={() => setPantalla("juego")}
          onVerLeaderboard={() => setPantalla("leaderboard")}
        />
      )}
      {pantalla === "leaderboard" && (
        <Leaderboard onVolver={() => setPantalla("juego")} />
      )}
    </>
  );
}