import type { Metadata } from "next";
import Link from "next/link";
import Hero3D from "../components/Hero3D";
import PortadaHeader from "../components/PortadaHeader";
import ContactForm from "../components/ContactForm";
import SiteFooter from "../components/SiteFooter";
import BotonWhatsApp from "../components/BotonWhatsApp";
import { TELEFONO_PERITACIONES } from "../_data/telefonos";

const siteUrl = "https://www.ingenierial.es";
const path = "/informes-periciales";
const titulo = "Informes Periciales de Ingeniería · Perito Ingeniero";
const descripcion =
  "Informes periciales de ingeniería para juicios, seguros y reclamaciones: accidentes, incendios, instalaciones, obras y maquinaria. Ingeniero colegiado desde 1983.";

export const metadata: Metadata = {
  title: { absolute: titulo },
  description: descripcion,
  alternates: { canonical: path, languages: { "es-ES": path } },
  openGraph: {
    type: "article",
    locale: "es_ES",
    url: `${siteUrl}${path}`,
    siteName: "Abaco Ingeniería",
    title: titulo,
    description: descripcion,
    images: [{ url: "/images/og-abaco.jpg", width: 1200, height: 630, alt: "Informes periciales – Abaco Ingeniería" }],
  },
  twitter: { card: "summary_large_image", title: titulo, description: descripcion, images: ["/images/og-abaco.jpg"] },
};

const ASUNTOS = [
  ["Accidentes con máquinas", "Qué falló, si el equipo cumplía su normativa y si estaba bien mantenido y protegido."],
  ["Incendios y averías", "Dónde empezó, por qué se extendió y cuánto cuesta reponer lo dañado."],
  ["Instalaciones mal ejecutadas", "Electricidad, climatización, fontanería o contra incendios: qué se contrató, qué hay y qué cuesta corregirlo."],
  ["Obras, humedades y defectos", "Origen del daño, solución técnica y presupuesto de la reparación."],
  ["Desacuerdo con el seguro", "Revisamos el informe de la aseguradora y valoramos el siniestro con mediciones propias."],
  ["Vehículos y maquinaria", "Averías repetidas, reparaciones defectuosas, daños y valor real."],
];

const PASOS = [
  ["Primera llamada", "Nos cuentas qué ha pasado y qué fecha tienes. Te decimos si es materia de ingeniería y si llegamos al plazo."],
  ["Estudio previo", "Leemos la documentación para saber qué puede sostener el informe. Te confirmamos el importe antes de empezar y se descuenta si encargas el informe."],
  ["Inspección", "Medimos, fotografiamos y comprobamos en el sitio. Hasta entonces, conviene no reparar ni retirar nada."],
  ["Informe y defensa", "Precio cerrado, conclusiones claras y anexos. Si hay juicio, lo explicamos ante el tribunal."],
];

const FAQS = [
  ["¿Cuánto cuesta un informe pericial?", "Primero se hace un estudio de la documentación, con un importe que te confirmamos antes de empezar. Con ese estudio cerramos el precio del informe y descontamos lo ya pagado. La asistencia a juicio y los desplazamientos se presupuestan aparte."],
  ["¿Cuánto se tarda?", "Lo habitual son entre 15 y 30 días desde la inspección. Si hay una fecha del juzgado, dínosla lo primero."],
  ["¿Sirve para negociar sin ir a juicio?", "Sí. Un informe con causas, mediciones y costes suele bastar para que la otra parte o la aseguradora se sienten a hablar."],
  ["¿Podéis rebatir el informe de la otra parte?", "Sí. Revisamos el método, los datos y las conclusiones, y lo recogemos en un contrainforme o en las preguntas que tu abogado hará al otro perito."],
  ["¿Quién firma?", "Manuel Marín Vicente, ingeniero técnico industrial colegiado desde 1983. Quien inspecciona es quien firma y quien declara."],
  ["¿Trabajáis en toda España?", "Sí. La inspección se hace donde esté el inmueble, la máquina o el vehículo, y el desplazamiento se incluye en el presupuesto."],
];

const datos = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Informes periciales de ingeniería",
      serviceType: "Informe pericial",
      provider: { "@id": `${siteUrl}/#organization` },
      areaServed: { "@type": "Country", name: "España" },
      url: `${siteUrl}${path}`,
      description: descripcion,
    },
    { "@type": "FAQPage", mainEntity: FAQS.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })) },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Informes periciales", item: `${siteUrl}${path}` },
      ],
    },
  ],
};

export default function Page() {
  return (
    <main className="osc">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datos) }} />
      <PortadaHeader telefono={TELEFONO_PERITACIONES} />
      <nav aria-label="Migas de pan" className="mx-auto max-w-7xl px-6 pt-4 text-sm text-slate-500 lg:px-8">
        <ol className="flex flex-wrap items-center gap-2">
          <li><Link href="/" className="hover:text-slate-900">Inicio</Link></li>
          <li aria-hidden>›</li>
          <li aria-current="page" className="text-slate-700">Informes periciales</li>
        </ol>
      </nav>

      <section className="bg-slate-900 text-white">
        <Hero3D modelo="siniestro">
          <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">Informes periciales de ingeniería</h1>
          <p className="mt-6 max-w-2xl text-lg text-slate-300">
            Para un juicio, un seguro o una reclamación. Averiguamos qué ha pasado, lo demostramos con mediciones y lo
            defendemos ante el juez.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <BotonWhatsApp asunto="Informe pericial" telefono={TELEFONO_PERITACIONES} />
            <a href={`tel:${TELEFONO_PERITACIONES.tel}`} className="rounded-xl border border-slate-600 px-6 py-3 text-sm font-semibold text-white hover:bg-slate-800">
              Llamar {TELEFONO_PERITACIONES.texto}
            </a>
          </div>
        </Hero3D>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-20 lg:px-8">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Qué peritamos</h2>
        <dl className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {ASUNTOS.map(([t, d]) => (
            <div key={t}>
              <dt className="font-semibold text-slate-900">{t}</dt>
              <dd className="mt-2 text-slate-600 leading-relaxed">{d}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="bg-slate-50">
        <div className="mx-auto max-w-5xl px-6 py-20 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Cómo trabajamos</h2>
          <ol className="mt-8 space-y-6">
            {PASOS.map(([t, d], i) => (
              <li key={t}>
                <h3 className="font-semibold text-slate-900">{i + 1}. {t}</h3>
                <p className="mt-1 text-slate-700 leading-relaxed">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-20 lg:px-8">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Preguntas frecuentes</h2>
        <div className="mt-8 space-y-6">
          {FAQS.map(([q, a]) => (
            <div key={q}>
              <h3 className="text-lg font-semibold">{q}</h3>
              <p className="mt-2 text-slate-600">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="contacto" className="bg-slate-900 text-white">
        <div className="mx-auto max-w-4xl px-6 py-20 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Cuéntanos el caso</h2>
          <p className="mt-4 text-slate-300">Dinos qué ha pasado y si hay fecha del juzgado. Respondemos en menos de 24 h.</p>
          <div className="mt-8"><ContactForm /></div>
        </div>
      </section>

      <SiteFooter telefono={TELEFONO_PERITACIONES} nacional />
    </main>
  );
}
