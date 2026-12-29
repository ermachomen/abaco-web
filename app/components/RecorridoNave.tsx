const PARADAS = [
  ["Vista general", "#93a9ff"],
  ["Estructura", "#93a9ff"],
  ["Climatización", "#33d9eb"],
  ["Maquinaria", "#ffc83d"],
  ["Electricidad", "#ffc83d"],
  ["Aire comprimido", "#b88cff"],
  ["Contra incendios", "#ff5b61"],
  ["Evacuación", "#4deb8c"],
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
              <p>Todo lo que lleva una nave antes de empezar a trabajar: estructura, instalaciones, maquinaria y seguridad.</p>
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
