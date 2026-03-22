"use client"; // Para que funcionen los clics y sonidos

export default function Pagina() {
  return (
    <main className="contenedor-principal">
      <div className="tarjeta">
        <h1>Izuku midoria</h1>
        <p>Cuando la historia de un heroe es mayor a la de un villano.</p>
        <button 
          className="boton-accion"
          onClick={() => {
            const audio = new Audio('/smash.mp3');
            audio.play();
          }}
        >
          Smash!
        </button>
      </div>

      {/* Caja 1 - Fuerza */}
      <div className="caja-info fuerza">
        <h2>Fuerza</h2>
        <p>Potencia bruta.</p>
        <div className="barra-fondo">
          <div className="barra-relleno"></div>
        </div>
      </div>

      {/* Caja 2 - Velocidad */}
      <div className="caja-info velocidad">
        <h2>Velocidad</h2>
        <p>Reflejos rápidos.</p>
        <div className="barra-fondo">
          <div className="barra-relleno"></div>
        </div>
      </div>

      {/* Caja 3 - Poder del Amor */}
      <div className="caja-info amor">
        <h2>Sigilo</h2>
        <p>Cuanto más te escondes, más fuerte eres.</p>
        <div className="barra-fondo">
          <div className="barra-relleno"></div>
        </div>
      </div>

      {/* Caja 4 - One For All */}
      <div className="caja-info ofa">
        <h2>One For All</h2>
        <p>Heredero del poder.</p>
        <div className="barra-fondo">
          <div className="barra-relleno"></div>
        </div>
      </div>
    </main>
  );
}