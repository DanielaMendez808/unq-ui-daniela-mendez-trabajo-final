//aca es donde guardo los puntajes para el leaderboard 

const CLAVE = "leaderboard";

export function obtenerLeaderboard() {
  return JSON.parse(localStorage.getItem(CLAVE)) || [];
}

export function guardarPuntaje(registro) {
  const lista = obtenerLeaderboard();
  lista.push(registro);
  lista.sort((a, b) => b.puntaje - a.puntaje); // mayor puntaje primero
  const top10 = lista.slice(0, 10);            
  localStorage.setItem(CLAVE, JSON.stringify(top10));
}