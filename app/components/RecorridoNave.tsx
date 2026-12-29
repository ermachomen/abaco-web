const PARADAS = [
  ["Estructura", "#93a9ff"],
  ["Maquinaria", "#ffc83d"],
  ["Instalaciones", "#33d9eb"],
  ["Seguridad", "#ff5b61"],
];

/** Recorrido 3D por una nave: queda fijo en pantalla y el deslizamiento lleva la cámara de parada en parada. Lo dibuja app/_3d/interior.js, que arranca <Escena3D />. */
export default function RecorridoNave({ children }: { children: React.ReactNode }) {
  return (
    <div className="rec" id="nave">
      <section className="nv" aria-label="Recorrido por una nave industrial">
        <canvas id="nave3d" aria-hidden="true" />
        <div className="pie">
          <div className="cab2">
            <div className="tx" id="txn">
              <h2>Una nave industrial, por dentro</h2>
              <p>Estructura, maquinaria, instalaciones y seguridad: todo lo que lleva una nave antes de empezar a trabajar.</p>
            </div>
            <div className="acc">{children}</div>
          </div>
          <div className="bar">
            <ol id="pasosn">
              {PARADAS.map(([nombre, color]) => (
                <li key={nombre}>
                  <button type="button" style={{ "--c": color } as React.CSSProperties}>
                    <span>{nombre}</span>
                    <i />
                  </button>
                </li>
              ))}
            </ol>
            <a className="salta" id="saltan" href="#finnave">Saltar<span> recorrido</span></a>
          </div>
        </div>
      </section>
      <span className="fin" id="finnave" tabIndex={-1} />
    </div>
  );
}
