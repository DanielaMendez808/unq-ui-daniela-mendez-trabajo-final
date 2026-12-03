import { obtenerLeaderboard } from "../servicios/storage";
import { Link} from "react-router-dom";
import "../estilos/Leaderboard.css";

export default function Leaderboard() {
  const lista = obtenerLeaderboard();

  return (
    <div className="leaderboard">
      <h1 className="leaderboard__titulo">Leaderboard</h1>
      <h2 className="leaderboard__sub">Top 10</h2>

      {lista.length === 0 ? (
        <p>Todavía no hay puntajes guardados.</p>
      ) : (
        <div className="leaderboard__tabla-wrap">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Nombre</th>
                <th>Puntaje</th>
                <th>Palabras</th>
                <th>Mejor palabra</th>
                <th>Fecha</th>
              </tr>
            </thead>
            <tbody>
              {lista.map((p, i) => (
                <tr key={i}>
                  <td>{i + 1}</td>
                  <td>{p.nombre}</td>
                  <td>{p.puntaje}</td>
                  <td>{p.cantidadPalabras}</td>
                  <td>{p.mejorPalabra}</td>
                  <td>{p.fecha}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Link to="/" className="leaderboard__volver">Volver a Jugar</Link>
    </div>
  );
}