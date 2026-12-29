import type { Metadata, Viewport } from "next";
import Link from "next/link";
import "../portada.css";
import ContactoOscuro from "../components/ContactoOscuro";
import Escena3D from "../components/Escena3D";
import PortadaEscenas, { type EnlacesPortada } from "../components/PortadaEscenas";
import PortadaHeader from "../components/PortadaHeader";
import SiteFooter from "../components/SiteFooter";

export const viewport: Viewport = { themeColor: "#070d28" };

const siteUrl = "https://www.ingenierial.es";
const path = "/ingenieria-industrial-almeria";

export const metadata: Metadata = {
  title: "Ingeniería industrial en Almería · Proyectos y legalizaciones",
  description: "Ingeniería industrial en Almería: proyectos de actividad, legalización de instalaciones y naves, licencias, peritaciones y tasaciones. Ingeniero colegiado desde 1983. Tel. 670 607 830.",
  keywords: ["ingeniería industrial almería","ingeniero industrial almería","ingeniero técnico industrial almería","servicios de ingeniería industrial almería","consultoría industrial almería","ingeniería en almería capital","ingeniero que firme proyecto almería","proyecto de nave industrial almería"],
  alternates: { canonical: path, languages: { "es-ES": path } },
  openGraph: {
    type: "article",
    locale: "es_ES",
    url: "https://www.ingenierial.es/ingenieria-industrial-almeria",
    siteName: "Abaco Ingeniería",
    title: "Ingeniería industrial en Almería: proyectos, legalizaciones y licencias",
    description: "Ingeniería industrial en Almería: proyectos de actividad, legalización de instalaciones y naves, licencias, peritaciones y tasaciones. Ingeniero colegiado desde 1983. Tel. 670 607 830.",
    images: [{ url: "/images/og-abaco.jpg", width: 1200, height: 630, alt: "Ingeniería industrial en Almería: proyectos, legalizaciones y licencias – Abaco Ingeniería" }],
  },
  twitter: { card: "summary_large_image", title: "Ingeniería industrial en Almería: proyectos, legalizaciones y licencias", description: "Proyectos, legalizaciones y licencias en Almería con ingeniero colegiado desde 1983.", images: ["/images/og-abaco.jpg"] },
};

const serviceLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Ingeniería industrial en Almería: proyectos, legalizaciones y licencias",
  provider: {
    "@type": "ProfessionalService",
    "@id": "https://www.ingenierial.es/#organization",
    name: "Abaco Ingeniería",
    url: siteUrl,
    telephone: "+34670607830",
    email: "info@abacoingenieria.es",
    priceRange: "€€",
    image: "https://www.ingenierial.es/images/og-abaco.jpg",
    logo: "https://www.ingenierial.es/images/logo-abaco1.jpeg",
  },
  areaServed: [
    { "@type": "City", name: "Almería" },
    { "@type": "AdministrativeArea", name: "Provincia de Almería" },
    { "@type": "Country", name: "España" },
  ],
  url: "https://www.ingenierial.es/ingenieria-industrial-almeria",
  description: "Ingeniería industrial en Almería: proyectos de actividad, legalización de instalaciones y naves, licencias, peritaciones y tasaciones. Ingeniero colegiado desde 1983. Tel. 670 607 830.",
};

const faqs = [
  {
    "q": "¿Qué es una oficina técnica de ingeniería y en qué se diferencia de otras opciones?",
    "a": "Una oficina técnica de ingeniería es una empresa de ingenieros que redactan, calculan y firman proyectos y documentación técnica. En Ábaco lo hace un ingeniero técnico industrial colegiado desde 1983, con más de cuarenta años ejerciendo en Almería."
  },
  {
    "q": "¿Trabajáis de forma online o presencial en Almería?",
    "a": "Las dos. Trabajamos 100% online con firma digital FNMT, con plena validez legal, y nos desplazamos cuando hay que ver el local o la nave. Vamos a Almería capital y a toda la provincia."
  },
  {
    "q": "¿Podéis firmar mi proyecto como ingeniero colegiado?",
    "a": "Sí. Nuestro ingeniero técnico industrial está colegiado desde 1983 y se responsabiliza técnicamente del proyecto que firma, ya sea un proyecto de actividad, una legalización de instalaciones o el proyecto de una nave. Si solo necesitas un técnico competente que firme un trabajo concreto, cuéntanos qué tienes y te decimos cómo lo enfocamos."
  },
  {
    "q": "¿Qué servicios de ingeniería industrial ofrecéis en Almería?",
    "a": "Proyectos de actividad y licencias de apertura, legalización de instalaciones eléctricas de baja y alta tensión, climatización y protección contra incendios, registro industrial, proyectos de naves industriales y agrícolas, energía solar y autoconsumo, homologación de vehículos y fichas técnicas, y peritaciones y tasaciones. Funcionamos como oficina técnica única para todos los proyectos de tu empresa."
  },
  {
    "q": "¿Hacéis proyectos de naves industriales y agrícolas en la provincia?",
    "a": "Sí. Proyectamos y legalizamos naves industriales, agrícolas y agroindustriales en El Ejido, Roquetas de Mar, Níjar, Vícar, Huércal-Overa y toda la provincia, incluidas sus instalaciones y su protección contra incendios. Tras un primer estudio te damos un precio orientativo y, si nos encargas el trabajo, un presupuesto cerrado."
  },
  {
    "q": "¿Cómo pido presupuesto y cuánto cuesta?",
    "a": "Cuéntanos tu caso por teléfono en el 670 60 78 30 o a través de la web y hacemos un estudio previo. Con esa información te damos un presupuesto cerrado, sin sorpresas: sabrás lo que cuesta antes de empezar. Cada proyecto es distinto, por eso preferimos ver el tuyo en lugar de darte una tarifa genérica."
  }
];

const faqLd = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };

const breadcrumbLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Inicio", item: siteUrl },
    { "@type": "ListItem", position: 2, name: "Ingeniería industrial en Almería: proyectos, legalizaciones y licencias", item: "https://www.ingenierial.es/ingenieria-industrial-almeria" },
  ],
};

const bloques = [
  {
    "titulo": "Proyectos y trámites de ingeniería en Almería",
    "cuerpo": "Si tienes en Almería una actividad, una nave o una instalación que legalizar, necesitas lo mismo: profesionales que conviertan tu idea o tu obligación legal en un proyecto solvente y firmado. Eso es Ábaco. Redactamos memorias, planos, cálculos y documentación técnica para actividades, industrias e instalaciones, y llevamos la dirección técnica en toda la provincia. Un único interlocutor, del estudio inicial a la puesta en marcha."
  },
  {
    "titulo": "Un ingeniero colegiado que firma tu proyecto",
    "cuerpo": "Muchos clientes llegan buscando simplemente un ingeniero que firme su proyecto de actividad o su legalización. Aquí lo hace un ingeniero técnico industrial colegiado desde 1983, que se responsabiliza técnicamente del trabajo. Estés en Almería o en cualquier punto de España, podemos gestionarlo en remoto con firma digital FNMT: nos envías la documentación, resolvemos dudas por teléfono o correo y firmamos. Rigor, disponibilidad y una firma con respaldo real."
  },
  {
    "titulo": "Servicios de ingeniería industrial en Almería",
    "cuerpo": "Como oficina técnica integral cubrimos todo el ciclo de tu actividad: proyectos de actividad y licencias de apertura; legalización de instalaciones eléctricas de baja y alta tensión, climatización RITE y protección contra incendios; registro industrial; proyectos de naves industriales y agrícolas; energía solar y autoconsumo; homologación de vehículos y fichas técnicas reducidas; y peritaciones judiciales, tasaciones y valoraciones. Un mismo equipo para todos los trámites técnicos de tu empresa en Almería."
  },
  {
    "titulo": "Consultoría e ingeniería de proyectos",
    "cuerpo": "Además de los proyectos, ofrecemos consultoría industrial y asesoría técnica para empresas de Almería que necesitan una mirada de ingeniería antes de invertir: viabilidad de una nueva línea o nave, adecuación de instalaciones a normativa, eficiencia energética o resolución de requerimientos de la Administración. Ponemos la ingeniería de proyectos al servicio de tu decisión, con informes claros y recomendaciones aplicables, no con teoría. Consúltanos tu caso sin compromiso."
  },
  {
    "titulo": "Naves e instalaciones en la provincia de Almería",
    "cuerpo": "El tejido industrial almeriense es marcadamente agroindustrial: almacenes de manipulado, cámaras frigoríficas y naves de confección en El Ejido, Roquetas de Mar, Níjar, Vícar o Huércal-Overa. Proyectamos y legalizamos naves industriales y agrícolas, con su protección contra incendios, sus instalaciones eléctricas y su registro industrial, y damos un precio orientativo antes de encargar. Sea una nave nueva o la regularización de una existente, redactamos el proyecto y llevamos la dirección técnica."
  }
];

const ENLACES: EnlacesPortada = {
  nave: "/proyecto-nave-industrial-almeria",
  licencias: "/licencia-actividad-almeria",
  peritaciones: "/peritaciones-almeria",
  vehiculos: "/homologacion-vehiculos-almeria",
  tasaciones: "/tasaciones-almeria",
  certificados: "/certificado-eficiencia-energetica-almeria",
};

const SERVICIOS: { titulo: string; texto: string; enlaces: [string, string][] }[] = [
  {
    titulo: "Naves industriales",
    texto: "Proyecto, dirección de obra y legalización de naves en los polígonos y en el campo de Almería.",
    enlaces: [["Proyecto de nave industrial", ENLACES.nave], ["Legalizar nave industrial", "/legalizacion-nave-industrial-almeria"], ["Proyecto eléctrico de nave", "/proyecto-electrico-nave-industrial-almeria"]],
  },
  {
    titulo: "Agroindustria",
    texto: "Almacenes de manipulado, cámaras de frío y riego. Un mismo ingeniero cubre la obra y las instalaciones.",
    enlaces: [["Proyecto de almacén hortofrutícola", "/proyecto-almacen-hortofruticola-almeria"], ["Legalización de cámaras frigoríficas", "/legalizacion-camara-frigorifica-almeria"], ["Fotovoltaica y bombeo solar para riego", "/fotovoltaica-riego-agricola-almeria"], ["Legalización de nave y almacén agrícola", "/legalizacion-nave-agricola-almeria"]],
  },
  {
    titulo: "Licencias de apertura",
    texto: "Proyecto de actividad, dirección técnica de la obra y certificado final para locales y negocios.",
    enlaces: [["Licencia de actividad en Almería", ENLACES.licencias]],
  },
  {
    titulo: "Instalaciones",
    texto: "Electricidad, climatización, protección contra incendios y registro industrial.",
    enlaces: [["Legalización de instalaciones y registro industrial", "/legalizacion-instalaciones-almeria"]],
  },
  {
    titulo: "Peritaciones y tasaciones",
    texto: "Informes para juzgados, aseguradoras, herencias, divorcios y Hacienda, con inspección en persona.",
    enlaces: [["Peritaciones judiciales en Almería", ENLACES.peritaciones], ["Tasaciones técnicas en Almería", ENLACES.tasaciones]],
  },
  {
    titulo: "Vehículos y certificados",
    texto: "Homologaciones y fichas técnicas, y certificado energético para vender o alquilar.",
    enlaces: [["Homologación de vehículos en Almería", ENLACES.vehiculos], ["Certificado energético en Almería", ENLACES.certificados]],
  },
];

export default function Page() {
  return (
    <>
      <main className="portada">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />

        <PortadaHeader />

        <PortadaEscenas titulo="Ingeniería industrial en Almería" largo enlaces={ENLACES} />

        <section className="serv" id="servicios">
          <div className="w">
            <h2>Proyectos, legalizaciones y licencias en Almería</h2>
            {SERVICIOS.map((s) => (
              <div className="fila" key={s.titulo}>
                <h3>{s.titulo}</h3>
                <p>{s.texto}</p>
                <ul>{s.enlaces.map(([nombre, href]) => <li key={href}><Link href={href}>{nombre}</Link></li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        <section className="lect">
          <div className="w">
            <h2>Una oficina técnica para toda la provincia</h2>
            <div>
              <p>{"Ábaco Ingeniería (marca abacoingeniería®) es una oficina técnica de ingeniería que ayuda a empresas, autónomos y particulares a poner en marcha y legalizar su actividad. Redactamos, calculamos y firmamos proyectos. Damos servicio a todo el tejido productivo almeriense, desde la agroindustria del Poniente y el Levante hasta el comercio y la hostelería de la capital, los talleres y las naves de los polígonos. Si necesitas en Almería capital o provincia a alguien que lleve tu proyecto de principio a fin, con criterio técnico y trato cercano, este es tu sitio."}</p>
              <p>{"Detrás de cada trabajo hay un ingeniero técnico industrial colegiado desde 1983, con más de cuarenta años de experiencia firmando proyectos. Trabajamos 100% online con firma digital FNMT, con plena validez legal en cualquier comunidad; y cuando el caso lo exige, nos desplazamos a Almería capital y provincia para visitar tu local, tu nave o tu instalación. Antes de empezar hacemos un estudio previo y te damos un presupuesto cerrado, sin sorpresas ni sobrecostes."}</p>
            </div>
          </div>
        </section>

        <section className="serv" style={{ paddingTop: 0 }}>
          <div className="w">
            <h2>Qué hacemos</h2>
            {bloques.map((b) => (
              <div className="fila dos" key={b.titulo}>
                <h3>{b.titulo}</h3>
                <p>{b.cuerpo}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="preg">
          <div className="w">
            <h2>Preguntas frecuentes</h2>
            <dl>
              {faqs.map((f) => (
                <div key={f.q}>
                  <dt>{f.q}</dt>
                  <dd>{f.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <ContactoOscuro titulo="Cuéntanos tu proyecto en Almería" />
        <Escena3D portada />
      </main>
      <SiteFooter />
    </>
  );
}
