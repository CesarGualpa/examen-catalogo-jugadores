import "./Footer.css";

function Footer() {
  const anioActual = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-contenido">
        <div>
          <strong>PlayerHub</strong>
          <p>Catálogo de jugadores desarrollado con React.</p>
        </div>

        <p>
          © {anioActual} César Alexxander — Examen académico
        </p>
      </div>
    </footer>
  );
}

export default Footer;