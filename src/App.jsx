import { useState } from "react";

import Navbar from "./components/Navbar";
import Header from "./components/Header";
import JugadorList from "./components/JugadorList";
import Footer from "./components/Footer";

function App() {
  const [totalJugadores, setTotalJugadores] = useState(0);

  return (
    <>
      <Navbar totalJugadores={totalJugadores} />

      <Header />

      <main className="contenido-principal">
        <JugadorList onCantidadCargada={setTotalJugadores} />
      </main>

      <Footer />
    </>
  );
}

export default App;