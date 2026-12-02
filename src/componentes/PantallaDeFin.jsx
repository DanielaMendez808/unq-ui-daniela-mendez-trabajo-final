import { useState } from "react";
import { guardarPuntaje } from "../servicios/storage";
import { Link } from "react-router-dom";
import "../estilos/PantallaDeFin.css";

export default function PantallaFinal({ resultado, onReiniciar }) {
  const [nombre, setNombre] = useState("");
  const [guardado, setGuardado] = useState(false);
  const [mensaje, setMensaje] = useState("");

  const { palabras = [], puntaje = 0 } = resultado ?? {};

  // Quiero guardar la mejor palabra, que en este caso seria la mas larga.
  const mejorPalabra = palabras.reduce(
    (mejor, actual) => (actual.length > mejor.length ? actual : mejor),
    ""
  );

  function guardar() {
    if (nombre.trim() === "") {
      setMensaje("Escribí tu nombre para guardar el puntaje");
      return;
    }

    guardarPuntaje({
      nombre: nombre.trim(),
      puntaje,
      cantidadPalabras: palabras.length,
      mejorPalabra,
      fecha: new Date().toLocaleDateString("es-AR"),
    });

    setGuardado(true);
    setMensaje("Puntaje guardado! (˶˃ ᵕ ˂˶) .ᐟ.ᐟ");
  }

  function manejarVolverAJugar() {
    setNombre("");
    setGuardado(false);
    setMensaje("");
    onReiniciar?.();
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
          <button
            type="button"
            className="btn-guardar"
            onClick={guardar}
            disabled={guardado}
          >
            Guardar Puntaje
          </button>
        </div>

        <button
          type="button"
          className="btn-jugar"
          onClick={manejarVolverAJugar}
        >
          Jugar de nuevo
        </button>

        <button type="button" className="btn-leaderboard">
          <Link to="/leaderboard">Ver Leaderboard</Link>
        </button>
      </div>

      {mensaje && <p className="final__mensaje">{mensaje}</p>}
    </div>
  );
}