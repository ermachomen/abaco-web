import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "../components/ContactForm";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import PeritoFicha from "../components/PeritoFicha";
import { TELEFONO_PERITACIONES } from "../_data/telefonos";
import { CITIES } from "../_data/cities";

const siteUrl = "https://www.ingenierial.es";
const path = "/peritaciones-judiciales";
const titulo = "Peritaciones Judiciales en Almería, Granada y Málaga · Perito";
const descripcion =
  "Empresa de peritaciones con servicio en Almería, Granada y Málaga: perito judicial ingeniero, informes periciales y ratificación en juicio. Colegiado 1983.";

const waHref = `https://wa.me/34687465486?text=${encodeURIComponent(
  "Hola, necesito un informe pericial. Os cuento el caso:",
)}`;

export const metadata: Metadata = {
  title: { absolute: titulo },
  description: descripcion,
  keywords: [
    "peritaciones judiciales",
    "perito judicial",
    "perito judicial Almería",
    "perito judicial Granada",
    "perito judicial Málaga",
    "informe pericial para juicio",
    "perito ingeniero",
    "perito de parte",
    "contraperitaje",
    "ratificación de informe pericial",
  ],
  alternates: { canonical: path, languages: { "es-ES": path } },
  openGraph: {
    type: "article",
    locale: "es_ES",
    url: `${siteUrl}${path}`,
    siteName: "Abaco Ingeniería",
    title: titulo,
    description: descripcion,
    images: [{ url: "/images/og-abaco.jpg", width: 1200, height: 630, alt: "Peritaciones judiciales – Abaco Ingeniería" }],
  },
  twitter: { card: "summary_large_image", title: titulo, description: descripcion, images: ["/images/og-abaco.jpg"] },
};

const serviceLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Peritaciones judiciales",
  serviceType: "Informes periciales de ingeniería",
  provider: {
    "@type": "ProfessionalService",
    "@id": `${siteUrl}/#organization`,
    name: "Abaco Ingeniería",
    url: siteUrl,
    telephone: "+34687465486",
    email: "info@abacoingenieria.es",
    image: `${siteUrl}/images/og-abaco.jpg`,
  },
  areaServed: [
    { "@type": "AdministrativeArea", name: "Provincia de Almería" },
    { "@type": "AdministrativeArea", name: "Provincia de Granada" },
    { "@type": "AdministrativeArea", name: "Provincia de Málaga" },
    { "@type": "Country", name: "España" },
  ],
  audience: { "@type": "Audience", audienceType: "Abogados, empresas, aseguradoras y particulares" },
  url: `${siteUrl}${path}`,
  description: descripcion,
};

const provincias = [
  {
    nombre: "Almería",
    href: "/peritaciones-almeria",
    partidos: ["Almería", "Berja", "El Ejido", "Huércal-Overa", "Purchena", "Roquetas de Mar", "Vélez-Rubio", "Vera"],
    texto: "Naves, almacenes hortofrutícolas, invernaderos, instalaciones y obra en la costa.",
  },
  {
    nombre: "Granada",
    href: "/peritaciones-granada",
    partidos: ["Almuñécar", "Baza", "Granada", "Guadix", "Huéscar", "Loja", "Motril", "Órgiva", "Santa Fe"],
    texto: "Hostelería, instalaciones de edificios, industria del área metropolitana y cultivos de la costa.",
  },
  {
    nombre: "Málaga",
    href: "/peritaciones-malaga",
    partidos: ["Antequera", "Archidona", "Coín", "Estepona", "Fuengirola", "Málaga", "Marbella", "Ronda", "Torremolinos", "Torrox", "Vélez-Málaga"],
    texto: "Hoteles, comunidades de propietarios, viviendas de la Costa del Sol, logística y talleres.",
  },
];

const clientes = [
  ["Abogados", "Leemos el expediente contigo, te decimos qué puede sostener el informe y qué no, y lo preparamos pensando en las preguntas de la otra parte."],
  ["Empresas", "Accidentes, averías, instalaciones mal ejecutadas o discrepancias con un proveedor. Un informe claro ayuda también a negociar antes de ir a juicio."],
  ["Particulares y comunidades", "Daños en la vivienda, obras con defectos o un seguro que paga menos de lo que toca. Te explicamos el informe sin tecnicismos."],
  ["Juzgados y aseguradoras", "Aceptamos designaciones judiciales y emitimos contraperitajes en siniestros en los que las partes no se ponen de acuerdo."],
];

const areas = [
  ["Accidentes y seguridad de equipos", "Causa técnica de accidentes con máquinas, elevadores, instalaciones o equipos de trabajo, y si el equipo cumplía lo que se le exigía."],
  ["Incendios y siniestros", "Origen y causa, propagación, estado de las protecciones y valoración de los daños."],
  ["Instalaciones", "Electricidad, climatización, fontanería, frío y protección contra incendios: si están bien ejecutadas, si cumplen su reglamento y cuánto cuesta corregirlas."],
  ["Obras, humedades y defectos", "Defectos de ejecución, filtraciones y vicios ocultos relacionados con las instalaciones y el uso del inmueble."],
  ["Maquinaria y vehículos", "Averías, defectos de fabricación o reparación, valor real y daños."],
  ["Valoraciones económicas", "Trabajos ejecutados frente a trabajos cobrados, coste de reparación de los daños y tasación de naves, locales y maquinaria."],
];

const pasos = [
  ["Nos cuentas el caso", "Por teléfono, WhatsApp o formulario. Te decimos si es materia de ingeniería y si llegamos a tu plazo."],
  ["Estudio de la documentación", "Leemos el expediente y nos ponemos en antecedentes. Este estudio tiene un coste, que te confirmamos antes de empezar y que se descuenta del informe si nos lo encargas."],
  ["Inspección", "Vemos el lugar, la máquina o la instalación, medimos y fotografiamos. Cuanto antes se haga, menos pruebas se pierden."],
  ["Informe pericial", "Con precio cerrado: antecedentes, comprobaciones, análisis, conclusiones y anexos. Firmado por ingeniero colegiado."],
  ["Ratificación en juicio", "Explicamos el informe en la vista y contestamos a las preguntas de las partes y del tribunal. Se presupuesta aparte."],
];

const documentos = [
  "Demanda, contestación o reclamación previa, si las hay.",
  "Contratos, presupuestos, facturas y justificantes de pago.",
  "Proyectos, planos, certificados y manuales.",
  "Partes de accidente, actas de inspección e informes anteriores.",
  "Póliza y comunicaciones con la aseguradora.",
  "Fotografías y vídeos con su fecha.",
  "Las fechas límite del procedimiento y el contacto de tu abogado.",
];

const faqs = [
  {
    q: "¿Cuánto cuesta una peritación judicial?",
    a: "Depende de la documentación, de las comprobaciones y de si hay que ir a juicio. Por eso lo hacemos en dos pasos: primero un estudio de la documentación, con un importe que te confirmamos antes de empezar, y después el informe con precio cerrado. Si nos encargas el informe, el estudio se descuenta. La ratificación y los desplazamientos se presupuestan aparte.",
  },
  {
    q: "¿Cuánto tarda un informe pericial?",
    a: "Lo habitual es entre 15 y 30 días desde la inspección, según la complejidad. Si tienes una fecha del juzgado, dínosla lo primero: te diremos si llegamos antes de que nos encargues nada.",
  },
  {
    q: "¿Qué diferencia hay entre un perito de parte y uno designado por el juzgado?",
    a: "Al perito de parte lo eliges y lo contratas tú, y su dictamen se presenta con la demanda o la contestación. Al perito judicial lo designa el tribunal, a partir de las listas que envían los colegios profesionales. Los dos tienen la misma obligación de actuar con objetividad, y el tribunal valora ambos dictámenes según las reglas de la sana crítica.",
  },
  {
    q: "¿Puedo presentar el informe después de la demanda?",
    a: "En el procedimiento civil la regla es aportarlo con la demanda o la contestación. Si no es posible, se anuncia en ese escrito y se aporta en cuanto se tenga: como muy tarde, cinco días antes de la audiencia previa en el juicio ordinario, o en treinta días desde la demanda o la contestación en el juicio verbal. El tribunal puede prorrogar ese plazo si hay causa justificada. Tu abogado te confirmará qué plazo corre en tu caso.",
  },
  {
    q: "¿Vais al juicio a defender el informe?",
    a: "Sí. En la vista el perito puede exponer y explicar el dictamen, responder a preguntas y objeciones sobre el método, las premisas y las conclusiones, y criticar el informe del perito contrario. Lo preparamos antes con tu abogado.",
  },
  {
    q: "La otra parte ha presentado un informe pericial. ¿Qué puedo hacer?",
    a: "Podemos revisarlo y decirte si el método y los datos sostienen sus conclusiones. Si encontramos errores, lo recogemos en un informe propio o preparamos con tu abogado las preguntas para el perito contrario.",
  },
  {
    q: "¿Me aseguráis que el informe me dará la razón?",
    a: "No, y desconfía de quien lo haga. Todo perito declara, bajo juramento o promesa, que actúa con objetividad y que tiene en cuenta tanto lo que favorece como lo que perjudica a cada parte. Lo que sí hacemos es decirte, tras el estudio de la documentación, qué puede sostener el informe, para que decidas antes de seguir.",
  },
  {
    q: "¿Qué pasa si mi asunto no es de ingeniería?",
    a: "Te lo decimos en la primera llamada. La ley exige que el perito tenga el título oficial que corresponde a la materia, así que no aceptamos, por ejemplo, encargos médicos ni caligráficos.",
  },
  {
    q: "¿Trabajáis fuera de Almería, Granada y Málaga?",
    a: "Estudiamos cada caso. La inspección exige ir al sitio, y eso cuenta en el plazo y en el precio. La declaración en el juicio puede hacerse a veces por videoconferencia, si el tribunal lo acuerda.",
  },
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

const breadcrumbLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Inicio", item: siteUrl },
    { "@type": "ListItem", position: 2, name: "Peritaciones judiciales", item: `${siteUrl}${path}` },
  ],
};

const relacionados = [
  ["/perito-judicial-almeria", "Perito judicial en Almería"],
  ["/perito-ingeniero-industrial-almeria", "Perito ingeniero industrial"],
  ["/perito-accidentes-almeria", "Perito de accidentes"],
  ["/perito-incendios-almeria", "Perito de incendios"],
  ["/perito-seguros-almeria", "Perito de seguros y contraperitaje"],
  ["/perito-humedades-vicios-ocultos-almeria", "Perito de humedades y vicios ocultos"],
  ["/perito-vehiculos-almeria", "Perito de vehículos"],
  ["/tasaciones", "Tasaciones periciales"],
];

const enlace = "text-brand-navy underline hover:no-underline";

export default function PeritacionesJudicialesPage() {
  const otras = CITIES.filter((c) => !["almeria", "granada", "malaga"].includes(c.slug));
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <SiteHeader telefono={TELEFONO_PERITACIONES} />
      <main className="bg-white text-slate-900">
        <nav aria-label="Migas de pan" className="mx-auto max-w-7xl px-6 py-4 text-sm text-slate-500 lg:px-8">
          <ol className="flex flex-wrap items-center gap-2">
            <li><Link href="/" className="hover:text-slate-900">Inicio</Link></li>
            <li aria-hidden>›</li>
            <li aria-current="page" className="text-slate-700">Peritaciones judiciales</li>
          </ol>
        </nav>

        <section className="bg-slate-900 text-white">
          <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-24">
            <h1 className="max-w-4xl text-4xl font-bold leading-tight sm:text-5xl">
              Peritaciones judiciales en Almería, Granada y Málaga
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Informes periciales de ingeniería para juicio, reclamaciones y negociaciones. Los firma un ingeniero técnico
              industrial colegiado desde 1983, que inspecciona el caso, redacta el dictamen y lo defiende en la vista.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="tel:+34687465486" className="rounded-xl bg-sky-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-400">
                Llamar 687 465 486
              </a>
              <a href={waHref} target="_blank" rel="noopener noreferrer" className="rounded-xl bg-green-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-500">
                Contar el caso por WhatsApp
              </a>
              <a href="#contacto" className="rounded-xl border border-slate-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
                Formulario
              </a>
            </div>
            <p className="mt-6 text-sm text-slate-300">¿Tienes una fecha del juzgado? Dínosla lo primero.</p>
          </div>
        </section>

        <PeritoFicha titulo="Empresa de peritaciones con servicio en Almería, Granada y Málaga" zona="Provincias de Almería, Granada y Málaga" provincias={["Almería", "Granada", "Málaga"]} />

        <section className="mx-auto max-w-5xl px-6 py-16 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight">Un perito ingeniero para tu procedimiento</h2>
          <div className="mt-6 space-y-4 text-slate-700 leading-relaxed">
            <p>
              Una peritación judicial es el estudio técnico que explica al tribunal lo que un juez no tiene por qué saber:
              por qué falló una máquina, dónde empezó un incendio, si una instalación está bien hecha o cuánto cuesta
              repararla. El resultado es un informe pericial, también llamado dictamen, que puede inclinar un juicio o
              evitarlo.
            </p>
            <p>
              Un buen informe no es el más largo. Es el que parte de comprobaciones propias, enseña de dónde sale cada
              conclusión y aguanta las preguntas de la otra parte. Así trabajamos en Abaco Ingeniería: la misma persona que
              inspecciona es la que firma y la que se sienta ante el tribunal.
            </p>
          </div>
          <dl className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {clientes.map(([t, d]) => (
              <div key={t}>
                <dt className="font-semibold text-slate-900">{t}</dt>
                <dd className="mt-2 text-slate-600 leading-relaxed">{d}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="bg-slate-50">
          <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
            <h2 className="text-3xl font-bold tracking-tight">Dónde peritamos</h2>
            <p className="mt-4 max-w-3xl text-slate-700 leading-relaxed">
              Nos desplazamos a inspeccionar y a ratificar el informe en los partidos judiciales de las tres provincias.
            </p>
            <div className="mt-8 grid gap-6 lg:grid-cols-3">
              {provincias.map((p) => (
                <article key={p.nombre} className="rounded-2xl border border-slate-200 bg-white p-6">
                  <h3 className="text-xl font-semibold">
                    <Link href={p.href} className={enlace}>Peritaciones judiciales en {p.nombre}</Link>
                  </h3>
                  <p className="mt-3 text-slate-600 leading-relaxed">{p.texto}</p>
                  <p className="mt-4 text-sm text-slate-700">
                    <strong>Partidos judiciales:</strong> {p.partidos.join(", ")}.
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-6 py-16 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight">Qué asuntos peritamos</h2>
          <dl className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {areas.map(([t, d]) => (
              <div key={t}>
                <dt className="font-semibold text-slate-900">{t}</dt>
                <dd className="mt-2 text-slate-600 leading-relaxed">{d}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="bg-slate-50">
          <div className="mx-auto max-w-5xl px-6 py-16 lg:px-8">
            <h2 className="text-3xl font-bold tracking-tight">Cómo se hace una peritación judicial</h2>
            <ol className="mt-8 space-y-6">
              {pasos.map(([t, d], i) => (
                <li key={t}>
                  <h3 className="font-semibold text-slate-900">{i + 1}. {t}</h3>
                  <p className="mt-1 text-slate-700 leading-relaxed">{d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-6 py-16 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight">Lo que dice la ley sobre el informe pericial</h2>
          <p className="mt-4 text-slate-700 leading-relaxed">
            Resumen de la Ley de Enjuiciamiento Civil, que regula la prueba pericial en los procedimientos civiles. En lo
            laboral, lo penal o lo contencioso hay reglas propias: consúltalas con tu abogado.
          </p>

          <h3 className="mt-10 text-xl font-semibold">Perito de parte o perito designado</h3>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse text-left text-sm text-slate-700">
              <thead>
                <tr className="border-b border-slate-300 text-slate-900">
                  <th scope="col" className="py-3 pr-4 font-semibold"><span className="sr-only">Aspecto</span></th>
                  <th scope="col" className="py-3 pr-4 font-semibold">Perito de parte</th>
                  <th scope="col" className="py-3 font-semibold">Perito designado por el tribunal</th>
                </tr>
              </thead>
              <tbody className="align-top">
                {[
                  ["Quién lo elige", "Tú o tu abogado.", "El tribunal, salvo que las partes acuerden uno, con la lista del colegio profesional: la primera designación por sorteo y las demás por orden."],
                  ["Cuándo", "El informe se aporta con la demanda o la contestación.", "Por regla general, se pide en la demanda o en la contestación."],
                  ["Quién lo paga", "Quien lo contrata.", "Quien lo pide, sin perjuicio de lo que se decida sobre las costas. El perito puede solicitar una provisión de fondos."],
                  ["Cómo se cuestiona", "Puede ser tachado, por ejemplo por parentesco o interés en el asunto.", "Puede ser recusado."],
                ].map(([a, b, c]) => (
                  <tr key={a} className="border-b border-slate-200">
                    <th scope="row" className="py-3 pr-4 font-semibold text-slate-900">{a}</th>
                    <td className="py-3 pr-4">{b}</td>
                    <td className="py-3">{c}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 className="mt-10 text-xl font-semibold">Plazos que conviene tener presentes</h3>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-700">
            <li>El informe de parte va con la demanda o con la contestación. Por eso hay que encargarlo antes de presentarlas.</li>
            <li>Si no da tiempo, se anuncia en ese escrito y se aporta después: como muy tarde, cinco días antes de la audiencia previa en el juicio ordinario, o en treinta días desde la demanda o la contestación en el verbal. Ese plazo se puede prorrogar con causa justificada.</li>
            <li>El perito designado puede pedir provisión de fondos en los tres días siguientes a su nombramiento. La parte que propuso la prueba tiene cinco días para ingresar la cantidad que se fije; si no lo hace, el perito queda eximido de emitir el dictamen.</li>
          </ul>

          <h3 className="mt-10 text-xl font-semibold">Qué se le exige al perito</h3>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-700">
            <li>Tener el título oficial que corresponde a la materia y ser experto en ella.</li>
            <li>Declarar, bajo juramento o promesa, que actúa con la mayor objetividad posible.</li>
            <li>En la vista, si las partes lo piden y el tribunal lo admite, explicar el dictamen, responder a las objeciones y valorar el del perito contrario.</li>
          </ul>
          <p className="mt-8 text-sm text-slate-600">
            Fuente: Ley 1/2000, de 7 de enero, de Enjuiciamiento Civil, artículos 335 a 348 (texto consolidado del BOE). Partidos
            judiciales: Directorios Judiciales de la Junta de Andalucía, consultados en diciembre de 2026. Esta información es
            orientativa y no sustituye a tu abogado.
          </p>
        </section>

        <section className="bg-slate-50">
          <div className="mx-auto max-w-5xl px-6 py-16 lg:px-8">
            <h2 className="text-3xl font-bold tracking-tight">Qué documentación preparar</h2>
            <p className="mt-4 text-slate-700 leading-relaxed">
              No hace falta que lo tengas todo. Con lo que haya te decimos qué falta y si merece la pena seguir. Y una
              recomendación: <strong>no tires, repares ni muevas nada</strong> hasta que lo hayamos visto o fotografiado bien.
            </p>
            <ul className="mt-6 list-disc space-y-2 pl-5 text-slate-700">
              {documentos.map((d) => <li key={d}>{d}</li>)}
            </ul>
          </div>
        </section>

        <section className="mx-auto max-w-4xl px-6 py-16 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight">Preguntas frecuentes</h2>
          <div className="mt-8 divide-y divide-slate-200">
            {faqs.map((f) => (
              <div key={f.q} className="py-6">
                <h3 className="font-semibold text-slate-900">{f.q}</h3>
                <p className="mt-2 text-slate-700 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="contacto" className="scroll-mt-20 bg-slate-900 text-white">
          <div className="mx-auto max-w-4xl px-6 py-16 lg:px-8">
            <h2 className="text-3xl font-bold tracking-tight">Cuéntanos el caso</h2>
            <p className="mt-4 text-slate-300">
              Dinos qué ha pasado, en qué provincia y si hay fecha del juzgado. Respondemos en menos de 24 h.
            </p>
            <div className="mt-8"><ContactForm /></div>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-6 py-16 lg:px-8">
          <h2 className="text-2xl font-bold">Más sobre peritajes</h2>
          <ul className="mt-6 grid gap-2 md:grid-cols-2">
            {relacionados.map(([href, label]) => (
              <li key={href}><Link href={href} className={enlace}>{label}</Link></li>
            ))}
          </ul>
          <h3 className="mt-10 font-semibold">Otras provincias</h3>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {otras.map((c) => (
              <li key={c.slug}><Link href={`/peritaciones-${c.slug}`} className={enlace}>Perito en {c.nombre}</Link></li>
            ))}
          </ul>
        </section>
      </main>
      <SiteFooter telefono={TELEFONO_PERITACIONES} />
    </>
  );
}
