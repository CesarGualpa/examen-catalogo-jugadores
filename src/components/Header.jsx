import "./Header.css";

function Header() {
  return (
    <header className="header" id="inicio">
      <div className="header-contenido">
        <span className="header-etiqueta">React + REST API</span>

        <h1>Catálogo internacional de jugadores</h1>

        <p>
          Consulta futbolistas de diferentes selecciones, sus clubes,
          posiciones, números de camiseta y datos personales.
        </p>

        <a className="header-accion" href="#catalogo">
          Explorar jugadores
        </a>
      </div>
    </header>
  );
}

export default Header;