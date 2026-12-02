//aca es donde guardo los puntajes para el leaderboard 

export function obtenerLeaderboard() {
  return JSON.parse(localStorage.getItem("leaderboard")) || [];
}

export function guardarPuntaje(nombre, puntaje) {
  const lista = obtenerLeaderboard();
  lista.push({ nombre, puntaje });
  lista.sort((a, b) => b.puntaje - a.puntaje);
  localStorage.setItem("leaderboard", JSON.stringify(lista));
}