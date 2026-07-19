import { useState } from "react";
import "./JugadorCard.css";

function obtenerIniciales(nombre) {
  if (!nombre) {
    return "JG";
  }

  const palabras = nombre.trim().split(" ");

  const primeraInicial = palabras[0]?.charAt(0) || "";
  const segundaInicial =
    palabras.length > 1
      ? palabras[palabras.length - 1].charAt(0)
      : "";

  return `${primeraInicial}${segundaInicial}`.toUpperCase();
}

function formatearFecha(fecha) {
  if (!fecha) {
    return "No disponible";
  }

  const partes = fecha.split("-");

  if (partes.length !== 3) {
    return fecha;
  }

  const [anio, mes, dia] = partes;

  return `${dia}/${mes}/${anio}`;
}

function JugadorCard({ jugador }) {
  const [imagenFallida, setImagenFallida] = useState(false);

  const nombre = jugador.name?.trim() || "Jugador sin nombre";

  const urlFoto =
    typeof jugador.photoUrl === "string"
      ? jugador.photoUrl.trim()
      : "";

  const imagenGenerica =
    urlFoto === "" || urlFoto.includes("generic.svg");

  const mostrarRespaldo = imagenGenerica || imagenFallida;

  const seleccion =
    jugador.nationalTeam?.trim() || "Selección no disponible";

  const club =
    jugador.currentClub?.trim() || "Club no disponible";

  const posicion =
    jugador.position?.trim() || "Posición no disponible";

  return (
    <article className="jugador-card">
      <div className="jugador-imagen-contenedor">
        {mostrarRespaldo ? (
          <div
            className="jugador-imagen-respaldo"
            aria-label={`Imagen de respaldo para ${nombre}`}
          >
            <span>{obtenerIniciales(nombre)}</span>
          </div>
        ) : (
          <img
            className="jugador-imagen"
            src={urlFoto}
            alt={`Fotografía de ${nombre}`}
            loading="lazy"
            onError={() => setImagenFallida(true)}
          />
        )}

        <span className="jugador-numero">
          #{jugador.number ?? "—"}
        </span>
      </div>

      <div className="jugador-contenido">
        <div className="jugador-identidad">
          <span className="jugador-seleccion">{seleccion}</span>
          <h3>{nombre}</h3>
          <p>{club}</p>
        </div>

        <div className="jugador-datos">
          <div className="jugador-dato">
            <span>Posición</span>
            <strong>{posicion}</strong>
          </div>

          <div className="jugador-dato">
            <span>Edad</span>
            <strong>
              {jugador.age ?? "No disponible"}
              {jugador.age != null ? " años" : ""}
            </strong>
          </div>

          <div className="jugador-dato jugador-dato-completo">
            <span>Fecha de nacimiento</span>
            <strong>{formatearFecha(jugador.birthDate)}</strong>
          </div>
        </div>
      </div>
    </article>
  );
}

export default JugadorCard;