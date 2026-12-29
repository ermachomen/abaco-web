import type { Metadata, Viewport } from "next";
import Link from "next/link";
import "../portada.css";
import ContactoOscuro from "../components/ContactoOscuro";
import Escena3D from "../components/Escena3D";
import PortadaHeader from "../components/PortadaHeader";
import RecorridoNave from "../components/RecorridoNave";
import SiteFooter from "../components/SiteFooter";

const siteUrl = "https://www.ingenierial.es";
const path = "/proyecto-nave-industrial";
const titulo = "Proyecto de Nave Industrial e Instalaciones · Ingeniero";
const descripcion =
  "Proyecto de nave industrial: estructura, electricidad, contra incendios, climatización, licencia y legalización. Ingeniero colegiado desde 1983, presupuesto cerrado.";

export const viewport: Viewport = { themeColor: "#070d28" };

export const metadata: Metadata = {
  title: titulo,
  description: descripcion,
  alternates: { canonical: path, languages: { "es-ES": path } },
  openGraph: {
    type: "article",
    locale: "es_ES",
    url: `${siteUrl}${path}`,
    siteName: "Abaco Ingeniería",
    title: titulo,
    description: descripcion,
    images: [{ url: "/images/og-abaco.jpg", width: 1200, height: 630, alt: "Proyecto de nave industrial – Abaco Ingeniería" }],
  },
  twitter: { card: "summary_large_image", title: titulo, description: descripcion, images: ["/images/og-abaco.jpg"] },
};

const WA = "https://wa.me/34687465486?text=Hola%2C%20necesito%20informaci%C3%B3n%20sobre%20un%20proyecto%20de%20nave%20industrial.";

const PARTES = [
  ["Obra y estructura", "Implantación en la parcela, cimentación, solera, pórticos, cubierta y cerramientos, con el cálculo de la estructura según la luz, la altura y las cargas de la nave, incluidos los carriles del puente grúa cuando lo lleva."],
  ["Instalación eléctrica", "Acometida, cuadro general, líneas a cada máquina, alumbrado y tierras, con su proyecto y su puesta en servicio en Industria."],
  ["Protección contra incendios", "Estudio del riesgo según lo que se fabrica o se almacena, sectores de incendio, recorridos de evacuación, extintores, bocas de incendio, detección y rociadores cuando corresponde."],
  ["Ventilación y climatización", "Renovación de aire, extracción sobre las máquinas y climatización de la zona de trabajo y de las oficinas."],
  ["Aire comprimido, fontanería y gas", "Redes dimensionadas para los puestos de trabajo previstos y legalización de los equipos que la necesitan."],
  ["Licencia y puesta en marcha", "Proyecto de actividad, trámite con el ayuntamiento, dirección de obra, certificado final y registro de las instalaciones y de la industria."],
];

const CASOS = [
  ["Nave nueva", "Del encaje en la parcela al certificado final de obra, con un solo proyecto que coordina edificio e instalaciones."],
  ["Nave ya construida", "Levantamos planos del estado real, comprobamos qué se puede legalizar y preparamos el proyecto y los certificados que faltan."],
  ["Ampliación o reforma", "Más superficie, entreplantas, puente grúa, nueva maquinaria o aumento de potencia, sin perder la licencia que ya tienes."],
  ["Cambio de actividad", "Adaptamos la nave al uso nuevo: almacén, taller, fabricación, logística o venta al público."],
];

const PREGUNTAS = [
  ["¿Cuánto cuesta el proyecto de una nave industrial?", "Depende de la superficie, de la actividad y de las instalaciones. Con la ubicación, los metros y el uso previsto te damos un presupuesto cerrado para tu nave."],
  ["¿Qué necesitas para empezar?", "La dirección o la referencia catastral, los metros y la altura, la actividad que vas a desarrollar, la maquinaria principal y los planos, si los tienes. Puedes enviarlo todo por WhatsApp."],
  ["¿Se puede legalizar una nave ya construida?", "En muchos casos sí. Primero comprobamos la situación urbanística y el estado de la estructura y de las instalaciones, y te decimos qué hay que corregir antes de encargar el proyecto."],
  ["¿La licencia de obra y la de actividad son lo mismo?", "Son cosas distintas: una se refiere a construir o reformar la nave y la otra a trabajar en ella. El trámite concreto depende de cada ayuntamiento, así que lo consultamos antes de empezar y preparamos los dos expedientes a la vez."],
  ["¿Quién firma el proyecto?", "Manuel Marín Vicente, Ingeniero Técnico Industrial colegiado desde 1983, que también lleva la dirección de obra y los certificados finales."],
  ["¿Trabajáis en toda España?", "Sí. Los proyectos se firman y se presentan con firma digital, y visitamos la nave cuando hay que medir, inspeccionar o dirigir la obra."],
];

const ZONAS: [string, [string, string][]][] = [
  ["Proyecto e instalaciones", [
    ["Proyecto de nave en Almería", "/proyecto-nave-industrial-almeria"],
    ["Proyecto eléctrico de nave en Almería", "/proyecto-electrico-nave-industrial-almeria"],
    ["Contra incendios en Almería", "/legalizacion-contra-incendios-almeria"],
    ["Registro industrial en Almería", "/registro-industrial-almeria"],
  ]],
  ["Legalizar una nave", [
    ["Almería", "/legalizacion-nave-industrial-almeria"],
    ["El Ejido", "/legalizacion-nave-industrial-el-ejido"],
    ["Roquetas de Mar", "/legalizacion-nave-industrial-roquetas-de-mar"],
    ["Níjar", "/legalizacion-nave-industrial-nijar"],
    ["Vícar", "/legalizacion-nave-industrial-vicar"],
  ]],
  ["También", [
    ["Huércal de Almería", "/legalizacion-nave-industrial-huercal-de-almeria"],
    ["Huércal-Overa", "/legalizacion-nave-industrial-huercal-overa"],
    ["Albox", "/legalizacion-nave-industrial-albox"],
    ["Nave agrícola en Almería", "/legalizacion-nave-agricola-almeria"],
    ["Tasar una nave en Almería", "/tasacion-nave-industrial-almeria"],
  ]],
];

const datos = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Proyecto de nave industrial",
      serviceType: "Proyecto, dirección de obra y legalización de naves industriales",
      provider: { "@id": `${siteUrl}/#organization` },
      areaServed: { "@type": "Country", name: "España" },
      url: `${siteUrl}${path}`,
      description: descripcion,
    },
    {
      "@type": "FAQPage",
      mainEntity: PREGUNTAS.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Proyecto de nave industrial", item: `${siteUrl}${path}` },
      ],
    },
  ],
};

const Filas = ({ filas }: { filas: string[][] }) =>
  filas.map(([nombre, texto]) => (
    <div className="fila dos" key={nombre}>
      <h3>{nombre}</h3>
      <p>{texto}</p>
    </div>
  ));

export default function Page() {
  return (
    <>
      <main className="portada">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datos) }} />
        <PortadaHeader />

        <section className="cab">
          <div className="w">
            <h1>Proyecto de nave industrial</h1>
            <p>
              Proyectamos, dirigimos y legalizamos tu nave con todas sus instalaciones: estructura, electricidad, contra
              incendios, climatización y licencia de actividad. Un solo ingeniero responde de todo.
            </p>
            <div className="acc">
              <a className="btn p" href={WA} target="_blank" rel="noopener noreferrer">Consultar mi nave</a>
              <a className="btn s" href="tel:+34670607830">Llamar 670 607 830</a>
            </div>
          </div>
        </section>

        <RecorridoNave>
          <a className="btn p" href={WA} target="_blank" rel="noopener noreferrer">Consultar mi nave</a>
          <a className="btn s" href="#incluye">Qué incluye</a>
        </RecorridoNave>

        <section className="serv" id="incluye">
          <div className="w">
            <h2>Qué incluye el proyecto</h2>
            <Filas filas={PARTES} />
          </div>
        </section>

        <section className="serv" style={{ paddingTop: 0 }}>
          <div className="w">
            <h2>En qué punto está tu nave</h2>
            <Filas filas={CASOS} />
          </div>
        </section>

        <section className="preg">
          <div className="w">
            <h2>Preguntas frecuentes</h2>
            <dl>
              {PREGUNTAS.map(([p, r]) => (
                <div key={p}>
                  <dt>{p}</dt>
                  <dd>{r}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="zona">
          <div className="w">
            <h2>Naves por zona</h2>
            <dl>
              {ZONAS.map(([nombre, enlaces]) => (
                <div key={nombre}>
                  <dt>{nombre}</dt>
                  <dd>{enlaces.map(([texto, href]) => <Link key={href} href={href}>{texto}</Link>)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <ContactoOscuro />
        <Escena3D />
      </main>
      <SiteFooter oscuro />
    </>
  );
}
