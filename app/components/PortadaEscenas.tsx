import Link from "next/link";
import "../portada.css";
import RecorridoNave from "./RecorridoNave";

const WA = "https://wa.me/34687465486";

export type EnlacesPortada = Record<"nave" | "licencias" | "peritaciones" | "vehiculos" | "tasaciones" | "certificados", string>;

// Edificios pulsables de la ciudad, en el orden en que los coloca app/_3d/portada.js
const EDIFICIOS = [
  ["#nave", "n", "Naves e instalaciones"],
  ["#explora", "0", "Licencias de apertura"],
  ["#explora", "1", "Peritaciones"],
  ["#explora", "3", "Tasaciones"],
  ["#explora", "2", "Vehículos"],
  ["#explora", "3", ""],
  ["certificados", "c", "Certificados energéticos"],
  ["peritaciones", "1", ""],
];

const TITULARES = ["Para abrir tu negocio", "Para demostrar lo que pasó", "Para poner tu vehículo en regla", "Para saber cuánto vale"];

const DETALLES = [
  "Licencias de apertura y proyectos de actividad para bares, tiendas, talleres, clínicas y oficinas.",
  "Informes periciales de daños, accidentes, incendios y averías, con ratificación en el juzgado.",
  "Fichas técnicas, coches importados, camper, enganches y reformas, listos para la ITV.",
  "Tasaciones de viviendas, locales, naves y maquinaria para herencias, divorcios, Hacienda y juicios.",
];

const on = (i: number) => (i ? undefined : "on");

/** Ciudad, recorrido por la nave y servicios en 3D. Va dentro de <main className="portada"> y lo dibuja <Escena3D portada />. */
export default function PortadaEscenas({ titulo, largo = false, enlaces }: { titulo: string; largo?: boolean; enlaces: EnlacesPortada }) {
  return (
    <>
      <div className="iw">
        <section className="ini" id="inicio" aria-label="Presentación">
          <canvas id="ciudad" aria-hidden="true" />
          {EDIFICIOS.map(([href, t, nombre], i) => (
            <a key={i} className="zn" href={enlaces[href as keyof EnlacesPortada] ?? href} data-t={t} draggable={false} {...(nombre ? {} : { tabIndex: -1, "aria-hidden": true })}>
              <span>{nombre}</span>
            </a>
          ))}
          <div className="pie">
            <div className="w">
              <h1 className={largo ? "largo" : undefined}>{titulo}</h1>
              <div className="acc">
                <a className="btn p" href={WA} target="_blank" rel="noopener noreferrer">Escribir por WhatsApp</a>
                <a className="btn s" id="botser" href="#servicios">Ver servicios</a>
              </div>
            </div>
          </div>
        </section>
      </div>

      <RecorridoNave>
        <a
          className="btn p"
          href={`${WA}?text=Hola%2C%20necesito%20informaci%C3%B3n%20sobre%20un%20proyecto%20de%20nave%20industrial.`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Consultar mi nave
        </a>
        <Link className="btn s" href={enlaces.nave}>Proyecto de nave</Link>
      </RecorridoNave>

      <section className="hero" id="explora" aria-label="Servicios principales">
        <div className="w esc">
          <canvas id="modelo" aria-hidden="true" />
          <div className="txt">
            <h2>
              <span className="pila" id="h1v">
                {TITULARES.map((t, i) => <span key={t} className={on(i)}>{t}</span>)}
              </span>
            </h2>
            <div className="pila det" id="det">
              {DETALLES.map((t, i) => <p key={t} className={on(i)}>{t}</p>)}
            </div>
            <div className="acc">
              <a className="btn p" id="wa" href={WA} target="_blank" rel="noopener noreferrer">Escribir por WhatsApp</a>
              <a className="btn s" id="ver" href={enlaces.licencias} data-enlaces={[enlaces.licencias, enlaces.peritaciones, enlaces.vehiculos, enlaces.tasaciones].join(" ")}>Ver licencias</a>
            </div>
          </div>
          <div className="capas">
            <div className="grupo" id="capas" role="group" aria-label="Capas del modelo" />
          </div>
        </div>
        <div className="w tabs" role="tablist" aria-label="Elige qué necesitas" id="tabs">
          {["Licencias", "Peritaciones", "Vehículos", "Tasaciones"].map((t, i) => (
            <button key={t} type="button" role="tab" aria-selected={!i} tabIndex={i ? -1 : 0}>{t}</button>
          ))}
        </div>
      </section>
    </>
  );
}
