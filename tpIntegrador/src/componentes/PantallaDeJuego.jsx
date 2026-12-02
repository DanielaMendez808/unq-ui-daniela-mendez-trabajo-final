export default function PantallaDeJuego({ onTerminar }) {
  return (
    <div>
      <h1>Pantalla de juego</h1>
      <button onClick={() => onTerminar(["hola", "ala"], 7)}>
        Simular fin de partida
      </button>
    </div>
  );
}