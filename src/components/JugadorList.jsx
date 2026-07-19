import { useEffect, useState } from "react";
import JugadorCard from "./JugadorCard";
import "./JugadorList.css";

const ENDPOINT = "https://jugadores.up.railway.app/players";

function JugadorList({ onCantidadCargada }) {
  const [jugadores, setJugadores] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [intento, setIntento] = useState(0);

  useEffect(() => {
    const controlador = new AbortController();

    async function cargarJugadores() {
      setCargando(true);
      setError("");
      onCantidadCargada(0);

      try {
        const respuesta = await fetch(ENDPOINT, {
          signal: controlador.signal
        });

        if (!respuesta.ok) {
          throw new Error(
            `La API respondió con el estado ${respuesta.status}.`
          );
        }

        const resultado = await respuesta.json();

        const listaRecibida = Array.isArray(resultado.data)
          ? resultado.data
          : [];

        setJugadores(listaRecibida);
        onCantidadCargada(listaRecibida.length);
      } catch (errorPeticion) {
        if (errorPeticion.name !== "AbortError") {
          setJugadores([]);
          onCantidadCargada(0);

          setError(
            "No fue posible cargar los jugadores. Revisa tu conexión e inténtalo nuevamente."
          );

          console.error(
            "Error al consultar la API:",
            errorPeticion
          );
        }
      } finally {
        if (!controlador.signal.aborted) {
          setCargando(false);
        }
      }
    }

    cargarJugadores();

    return () => {
      controlador.abort();
    };
  }, [intento, onCantidadCargada]);

  function reintentarCarga() {
    setIntento((intentoActual) => intentoActual + 1);
  }

  if (cargando) {
    return (
      <section
        className="estado-catalogo"
        aria-live="polite"
      >
        <div className="cargador" aria-hidden="true"></div>
        <h2>Cargando jugadores...</h2>
        <p>Estamos consultando la información de la API.</p>
      </section>
    );
  }

  if (error) {
    return (
      <section
        className="estado-catalogo estado-error"
        role="alert"
      >
        <span className="estado-icono" aria-hidden="true">
          !
        </span>

        <h2>No se pudo cargar el catálogo</h2>
        <p>{error}</p>

        <button type="button" onClick={reintentarCarga}>
          Reintentar
        </button>
      </section>
    );
  }

  if (jugadores.length === 0) {
    return (
      <section
        className="estado-catalogo"
        aria-live="polite"
      >
        <h2>No hay jugadores disponibles</h2>
        <p>La API respondió correctamente, pero no envió registros.</p>
      </section>
    );
  }

  return (
    <section
      className="jugadores-seccion"
      id="catalogo"
      aria-labelledby="titulo-catalogo"
    >
      <div className="jugadores-encabezado">
        <div>
          <span className="jugadores-etiqueta">Planteles internacionales</span>

          <h2 id="titulo-catalogo">Jugadores disponibles</h2>

          <p>
            Información obtenida dinámicamente desde la API de jugadores.
          </p>
        </div>

        <strong className="jugadores-total">
          {jugadores.length} registros
        </strong>
      </div>

      <div className="jugadores-grid">
        {jugadores.map((jugador) => (
          <JugadorCard
            key={jugador.id}
            jugador={jugador}
          />
        ))}
      </div>
    </section>
  );
}

export default JugadorList;