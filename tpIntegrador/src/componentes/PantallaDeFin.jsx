import { useState } from "react";
import { guardarPuntaje } from "../servicios/storage";
import "../estilos/PantallaDeFin.css";

export default function PantallaFinal({ resultado, onJugarDeNuevo, onVerLeaderboard }) {
  const [nombre, setNombre] = useState("");
  const [guardado, setGuardado] = useState(false);
  const [mensaje, setMensaje] = useState("");

  const { palabras, puntaje } = resultado;

  // Quiero guardar la mejor palabra, que en este caso seria la mas larga.
  const mejorPalabra = palabras.reduce(
    (mejor, actual) => (actual.length > mejor.length ? actual : mejor),
    ""
  );

  function guardar() {
    if (nombre === "") {
      setMensaje("Escribí tu nombre para guardar el puntaje");
      return;
    }

    guardarPuntaje({
      nombre,
      puntaje,
      cantidadPalabras: palabras.length,
      mejorPalabra,
      fecha: new Date().toLocaleDateString("es-AR"),
    });

    setGuardado(true);
    setMensaje("Puntaje guardado! (˶˃ ᵕ ˂˶) .ᐟ.ᐟ");
  }

  return (
    <div className="final">
      <h1 className="final__titulo">Partida Finalizada</h1>

      <p className="final__dato">Palabras Encadenadas: {palabras.length}</p>
      <p className="final__dato final__dato--grande">Puntaje Total: {puntaje}</p>
      {mejorPalabra && (
        <p className="final__mejor">Tu mejor palabra: {mejorPalabra}</p>
      )}

      <div className="final__acciones">
        <div className="final__nombre">
          <input
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder="Tu nombre"
            maxLength={20}
            disabled={guardado}
          />
          <button className="btn-guardar" onClick={guardar} disabled={guardado}>
            Guardar Puntaje
          </button>
        </div>

        <button className="btn-jugar" onClick={onJugarDeNuevo}>
          Jugar de nuevo
        </button>

        <button className="btn-leaderboard" onClick={onVerLeaderboard}>
          Ver Leaderboard →
        </button>
      </div>

      {mensaje && <p className="final__mensaje">{mensaje}</p>}
    </div>
  );
}