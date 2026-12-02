import { useState, useEffect } from "react";
import { palabraExiste } from "../servicios/api";
import "../estilos/PantallaDeJuego.css";

export default function PantallaJuego({ onTerminar }) {
  const [palabras, setPalabras] = useState([]);
  const [puntaje, setPuntaje] = useState(0);
  const [tiempo, setTiempo] = useState(15);
  const [iniciado, setIniciado] = useState(false);
  const [texto, setTexto] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [validando, setValidando] = useState(false);

  useEffect(() => {
    if (!iniciado) return;

    if (tiempo === 0) {
      onTerminar(palabras, puntaje);
      return;
    }
    const id = setTimeout(() => setTiempo((t) => t - 1), 1000);
    return () => clearTimeout(id);
    
  }, [tiempo, iniciado]);

  async function enviarPalabra(e) {
    e.preventDefault();
    if (validando) return;

    const palabra = texto.toLowerCase();
    

    // Validaciones internas antes de consultar a api
    if (palabra === "") {
      setMensaje("Escribí una palabra");
      return;
    }
    if (palabra.includes(" ")) {
      setMensaje("La palabra no puede tener espacios");
      return;
    }
    if (ultima && palabra[0] !== ultima[ultima.length - 1]) {
      setMensaje(`Palabra inválida: tiene que empezar con "${ultima[ultima.length - 1]}"`);
      return;
    }
    if(palabra.length == 1 ){
        setMensaje("La palabra debe tener al menos 2 letras");
      return;
    }
    if (palabras.includes(palabra)) {
      setMensaje("Esta palabra ya fue utilizada");
      return;
    }

    //Pregunto por la palabra a la api
    setValidando(true);
    try {
      const existe = await palabraExiste(palabra);
      if (!existe) {
        setMensaje("Esa palabra no existe");
      } else {
        setPalabras([...palabras, palabra]);
        setPuntaje(puntaje + palabra.length);
        setTiempo(15);
        setIniciado(true);
        setTexto("");
        setMensaje("");
      }
    } catch {
      setMensaje("No se pudo conectar con la API");
    }
    setValidando(false);
  }
  const ultima = palabras[palabras.length - 1];
  const letraInicial = ultima ? ultima[ultima.length - 1] : null;

  return (
    <div className="juego">
      <h1 className="juego__titulo">Palabras Encadenadas</h1>

      <div className="juego__fila">
        <div className="juego__bloque">
          <h2>Letra</h2>
          <Corazon>{letraInicial ? letraInicial.toUpperCase() : ""}</Corazon>
        </div>

        <form className="juego__form" onSubmit={enviarPalabra}>
          <input
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            placeholder={palabras.length === 0 ? "Escribí tu primera palabra" : "Siguiente palabra"}
            autoFocus
          />
        </form>

        <div className="juego__bloque">
          <h2>Tiempo restante</h2>
          <Corazon>{tiempo}s</Corazon>
        </div>
      </div>

      {mensaje && <p className="juego__mensaje">{mensaje}</p>}

      <div className="juego__abajo">
        <div className="juego__cadena">
          {palabras.length === 0 ? (
            <span className="juego__vacio">Acá van a aparecer las palabras que vayas encadenando</span>
          ) : (
            palabras.join(" → ")
          )}
        </div>

        <div className="juego__bloque">
          <h2>Puntaje acumulado</h2>
          <div className="juego__puntaje">{puntaje}</div>
        </div>
      </div>
    </div>
  );
}

function Corazon({ children }) {
  return (
    <div className="corazon">
      <svg viewBox="0 0 32 29.6" aria-hidden="true">
        <path d="M23.6,0c-3.4,0-6.3,2.7-7.6,5.6C14.7,2.7,11.8,0,8.4,0C3.8,0,0,3.8,0,8.4c0,9.4,9.9,12.3,16,21.2c6.1-8.9,16-11.8,16-21.2C32,3.8,28.2,0,23.6,0z" />
      </svg>
      <span className="corazon__texto">{children}</span>
    </div>
  );
}