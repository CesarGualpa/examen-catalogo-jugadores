import "./Navbar.css";

function Navbar({ totalJugadores }) {
  return (
    <nav className="navbar">
      <div className="navbar-contenido">
        <a className="navbar-marca" href="#inicio">
          PlayerHub
        </a>

        <div className="navbar-derecha">
          <a className="navbar-enlace" href="#catalogo">
            Catálogo
          </a>

          <div
            className="navbar-contador"
            aria-label={`${totalJugadores} jugadores cargados`}
          >
            <span>Jugadores</span>
            <strong>{totalJugadores}</strong>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;