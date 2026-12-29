import type { Viewport } from "next";
import Image from "next/image";
import Link from "next/link";
import "./portada.css";
import ContactoOscuro from "./components/ContactoOscuro";
import Escena3D from "./components/Escena3D";
import PortadaHeader from "./components/PortadaHeader";
import RecorridoNave from "./components/RecorridoNave";
import SiteFooter from "./components/SiteFooter";

export const viewport: Viewport = { themeColor: "#070d28" };

const WA = "https://wa.me/34687465486";

// Edificios pulsables de la ciudad, en el orden en que los coloca app/_3d/portada.js
const EDIFICIOS = [
  ["#nave", "n", "Naves e instalaciones"],
  ["#explora", "0", "Licencias de apertura"],
  ["#explora", "1", "Peritaciones"],
  ["#explora", "3", "Tasaciones"],
  ["#explora", "2", "Vehículos"],
  ["#explora", "3", ""],
  ["/certificado-eficiencia-energetica", "c", "Certificados energéticos"],
  ["/informes-periciales", "1", ""],
];

const TITULARES = ["Para abrir tu negocio", "Para demostrar lo que pasó", "Para poner tu vehículo en regla", "Para saber cuánto vale"];

const DETALLES = [
  "Licencias de apertura y proyectos de actividad para bares, tiendas, talleres, clínicas y oficinas.",
  "Informes periciales de daños, accidentes, incendios y averías, con ratificación en el juzgado.",
  "Fichas técnicas, coches importados, camper, enganches y reformas, listos para la ITV.",
  "Tasaciones de viviendas, locales, naves y maquinaria para herencias, divorcios, Hacienda y juicios.",
];

const SERVICIOS: { titulo: string; href: string; texto: string; enlace: string }[] = [
  {
    titulo: "Naves e instalaciones",
    href: "/proyecto-nave-industrial",
    texto: "Proyecto, dirección de obra y legalización de naves industriales, talleres y grandes áreas comerciales: electricidad, contra incendios, climatización, fontanería y gas.",
    enlace: "Ver naves e instalaciones",
  },
  {
    titulo: "Licencias de apertura",
    href: "/licencia-de-actividad",
    texto: "Proyecto técnico, declaración responsable, cambios de uso y de titularidad, y dirección técnica de la obra hasta el certificado final.",
    enlace: "Ver licencias de apertura",
  },
  {
    titulo: "Peritaciones judiciales",
    href: "/informes-periciales",
    texto: "Informe pericial, reconstrucción de accidentes, defensa ante el juez y contrainforme frente a la aseguradora o la otra parte.",
    enlace: "Ver peritaciones",
  },
  {
    titulo: "Homologación de vehículos",
    href: "/fichas-tecnicas",
    texto: "Importados, reformas, camper, enganches e históricos. Ficha técnica reducida por 40 € + IVA, en 1 día laborable.",
    enlace: "Ver vehículos",
  },
  {
    titulo: "Tasaciones",
    href: "/tasaciones",
    texto: "Inmuebles, fincas, naves, maquinaria y vehículos, con informe firmado para notaría, Hacienda o juzgado.",
    enlace: "Ver tasaciones",
  },
  {
    titulo: "Certificados energéticos",
    href: "/certificado-eficiencia-energetica",
    texto: "Certificado de eficiencia energética para vender, alquilar o reformar viviendas, locales y edificios, con visita, registro y etiqueta.",
    enlace: "Ver certificados energéticos",
  },
  {
    titulo: "Consultoría técnica",
    href: "#contacto",
    texto: "Mediciones, topografía, gestión de suelo industrial y control de contratistas para que la obra respete el proyecto aprobado.",
    enlace: "Consúltanos tu caso",
  },
];

const PASOS = [
  ["Análisis", "Vemos tu caso, la documentación y lo que pide la norma."],
  ["Propuesta", "Definimos la solución y te damos un presupuesto cerrado."],
  ["Desarrollo", "Redactamos el proyecto y coordinamos las instalaciones."],
  ["Entrega", "Te damos la documentación firmada por el ingeniero responsable."],
];

const CIFRAS = [
  ["+40", "años de experiencia"],
  ["+1.000", "proyectos realizados"],
  ["+200", "licencias de hostelería"],
];

const TESTIMONIOS = [
  ["Legalizaron la nave y las instalaciones eléctricas en nuestra ampliación. Trato cercano y todo dentro del plazo acordado.", "María S.", "Industria"],
  ["Resolvieron la licencia de mi restaurante en tiempo récord. Explicaciones claras desde el primer día y presupuesto cerrado sin sorpresas.", "Laura G.", "Hostelería"],
  ["Informe pericial impecable y defensa técnica en sala. Profesionalidad absoluta y rigor en cada detalle del análisis.", "Javier M.", "Abogado"],
];

const on = (i: number) => (i ? undefined : "on");

export default function Home() {
  return (
    <>
      <main className="portada">
        <PortadaHeader />

        <div className="iw">
          <section className="ini" id="inicio" aria-label="Presentación">
            <canvas id="ciudad" aria-hidden="true" />
            {EDIFICIOS.map(([href, t, nombre], i) => (
              <a key={i} className="zn" href={href} data-t={t} draggable={false} {...(nombre ? {} : { tabIndex: -1, "aria-hidden": true })}>
                <span>{nombre}</span>
              </a>
            ))}
            <div className="pie">
              <div className="w">
                <h1>Estudio de ingeniería</h1>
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
          <Link className="btn s" href="/proyecto-nave-industrial">Proyecto de nave</Link>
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
                <a className="btn s" id="ver" href="/licencia-de-actividad">Ver licencias</a>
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

        <section className="serv" id="servicios">
          <div className="w">
            <h2>Todo lo que firma un ingeniero</h2>
            {SERVICIOS.map((s) => (
              <div className="fila" key={s.titulo}>
                <h3><Link href={s.href}>{s.titulo}</Link></h3>
                <p>{s.texto}</p>
                <ul><li><Link href={s.href}>{s.enlace}</Link></li></ul>
              </div>
            ))}
          </div>
        </section>

        <section className="met" id="metodo">
          <div className="w">
            <div className="intro" style={{ gridColumn: "1 / -1" }}>
              <h2>De la primera llamada a los papeles en regla</h2>
            </div>
            <div className="cuerpo">
              <ol id="pasos">
                {PASOS.map(([titulo, texto], i) => (
                  <li key={titulo} className={on(i)}>
                    <h3>{titulo}</h3>
                    <p>{texto}</p>
                  </li>
                ))}
              </ol>
              <div className="lienzo"><canvas id="proceso" aria-hidden="true" /></div>
            </div>
          </div>
        </section>

        <section className="firma" id="firma">
          <div className="w">
            <Image src="/images/manuel.png" alt="Manuel Marín Vicente, Ingeniero Técnico Industrial" width={560} height={600} />
            <div>
              <h2>Tu proyecto lo firma quien lo estudia</h2>
              <p>
                Al frente de abacoingeniería® está Manuel Marín Vicente, Ingeniero Técnico Industrial colegiado desde 1983.
                Él mismo revisa cada caso, responde directamente del trabajo y te atiende de principio a fin, junto con un
                equipo de técnicos especializados.
              </p>
              <p>
                Más de 40 años de proyectos, licencias, peritaciones, tasaciones y homologaciones para particulares, empresas
                y administraciones en toda España, con firma digital.
              </p>
              <p className="n">Manuel Marín Vicente<span>Ingeniero Técnico Industrial, colegiado desde 1983</span></p>
            </div>
          </div>
        </section>

        <section className="opin" aria-label="Clientes">
          <div className="w">
            <dl>
              {CIFRAS.map(([cifra, texto]) => (
                <div key={texto}>
                  <dt>{texto}</dt>
                  <dd>{cifra}</dd>
                </div>
              ))}
            </dl>
            <h2>Lo que dicen de nuestro trabajo</h2>
            <div className="citas">
              {TESTIMONIOS.map(([cita, autor, sector]) => (
                <figure key={autor}>
                  <blockquote>«{cita}»</blockquote>
                  <figcaption>{autor}<span>{sector}</span></figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <ContactoOscuro />
        <Escena3D portada />
      </main>
      <SiteFooter nacional />
    </>
  );
}
