import type { Viewport } from "next";
import Image from "next/image";
import Link from "next/link";
import "./portada.css";
import ContactoOscuro from "./components/ContactoOscuro";
import Escena3D from "./components/Escena3D";
import PortadaEscenas, { type EnlacesPortada } from "./components/PortadaEscenas";
import PortadaHeader from "./components/PortadaHeader";
import SiteFooter from "./components/SiteFooter";

export const viewport: Viewport = { themeColor: "#070d28" };

const ENLACES: EnlacesPortada = {
  nave: "/proyecto-nave-industrial",
  licencias: "/licencia-de-actividad",
  peritaciones: "/informes-periciales",
  vehiculos: "/fichas-tecnicas",
  tasaciones: "/tasaciones",
  certificados: "/certificado-eficiencia-energetica",
};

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

        <PortadaEscenas titulo="Estudio de ingeniería" enlaces={ENLACES} />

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
