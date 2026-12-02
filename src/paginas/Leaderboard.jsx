import { obtenerLeaderboard } from "../servicios/storage";
import { Link} from "react-router-dom";

export default function Leaderboard() {
  const lista = obtenerLeaderboard();

  return (
    <div>
      <h1>Leaderboard</h1>

      {lista.length === 0 ? (
        <p>Todavía no hay puntajes guardados.</p>
      ) : (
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
      )}

      <button className="btn-leaderboard" >
          <Link to="/">Volver a Jugar</Link>
        </button>
    </div>
  );
}