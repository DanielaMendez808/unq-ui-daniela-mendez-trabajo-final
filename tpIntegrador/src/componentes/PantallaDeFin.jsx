export default function PantallaDeFin({ resultado, onJugarDeNuevo, onVerLeaderboard }) {
  return (
    <div>
      <h1>Partida finalizada</h1>
      <p>Palabras encadenadas: {resultado.palabras.length}</p>
      <p>Puntaje total: {resultado.puntaje}</p>
      <button onClick={onJugarDeNuevo}>Jugar de nuevo</button>
      <button onClick={onVerLeaderboard}>Ver leaderboard</button>
    </div>
  );
} 