import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "../components/ContactForm";
import SiteFooter from "../components/SiteFooter";
import Logo from "../components/Logo";
import BotonWhatsApp from "../components/BotonWhatsApp";

const siteUrl = "https://www.ingenierial.es";
const path = "/licencia-bar-restaurante-almeria";

export const metadata: Metadata = {
  title: "Licencia de Apertura de Bar y Restaurante en Almería",
  description:
    "Licencia de apertura de bar, cafetería o restaurante en Almería: requisitos del local, calificación ambiental, plazos, precio del proyecto y trámite completo.",
  keywords: [
    "licencia apertura bar Almería",
    "licencia apertura restaurante Almería",
    "licencia hostelería Almería",
    "proyecto bar restaurante Almería",
    "salida de humos bar Almería",
    "declaración responsable hostelería Almería",
    "ingeniero hostelería Almería",
  ],
  alternates: {
    canonical: path,
    languages: { "es-ES": path },
  },
  openGraph: {
    type: "article",
    locale: "es_ES",
    url: `${siteUrl}${path}`,
    siteName: "Abaco Ingeniería",
    title: "Licencia de Apertura para Bar y Restaurante en Almería",
    description:
      "Requisitos, normativa y plazos para abrir un bar o restaurante en Almería.",
    images: [
      {
        url: "/images/og-abaco.jpg",
        width: 1200,
        height: 630,
        alt: "Licencia de apertura bar y restaurante Almería – Abaco Ingeniería",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Licencia de Apertura Bar y Restaurante en Almería",
    description: "Guía y tramitación con ingeniero colegiado.",
    images: ["/images/og-abaco.jpg"],
  },
};

const serviceLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Licencia de Apertura para Bar y Restaurante",
  provider: {
    "@type": "ProfessionalService",
    "@id": `${siteUrl}/#organization`,
    name: "Abaco Ingeniería",
    url: siteUrl,
    telephone: "+34670607830",
    email: "info@abacoingenieria.es",
    priceRange: "€€",
    image: `${siteUrl}/images/og-abaco.jpg`,
    logo: `${siteUrl}/images/logo-abaco1.jpeg`,
  },
  areaServed: [
    { "@type": "AdministrativeArea", name: "Almería" },
    { "@type": "AdministrativeArea", name: "Málaga" },
    { "@type": "AdministrativeArea", name: "Murcia" },
  ],
  url: `${siteUrl}${path}`,
  description:
    "Proyecto técnico y tramitación de licencia de apertura para bares, restaurantes, cafeterías y locales de hostelería en Almería.",
};

const faqs = [
  {
    q: "¿Qué licencia necesita un bar o restaurante en Almería?",
    a: "Necesita calificación ambiental, porque la ley andaluza incluye los restaurantes, cafeterías, pubs y bares en su Anexo I, y después la declaración responsable de inicio en el Ayuntamiento de Almería. Se tramita con un proyecto técnico de actividad firmado por ingeniero y un análisis ambiental. Si hay cocina, se justifica también la salida de humos y la ventilación.",
  },
  {
    q: "¿Es obligatoria la salida de humos en un bar con cocina?",
    a: "Sí. Cualquier local de hostelería con elaboración de alimentos calientes debe disponer de extracción independiente que vierta por encima de la cubierta del edificio (Ordenanza Municipal y CTE DB-HS). Es uno de los requisitos que más rechazos provoca; revisa la viabilidad antes de firmar el alquiler.",
  },
  {
    q: "¿Puedo poner terraza en mi bar?",
    a: "La terraza requiere autorización municipal independiente (ocupación de vía pública). Se tramita en paralelo a la licencia de actividad. En Almería capital la gestiona el Área de Urbanismo; en municipios menores depende del ayuntamiento.",
  },
  {
    q: "¿Cuánto tarda la licencia de un restaurante en Almería?",
    a: "El plazo lo marca la calificación ambiental: el Ayuntamiento tiene hasta tres meses para resolverla desde que la documentación está completa, y si no contesta no se entiende concedida. A eso se suman la redacción del proyecto y la obra del local. Con la calificación resuelta y el certificado final del técnico, se presenta la declaración responsable y se puede abrir.",
  },
  {
    q: "¿Qué normativa aplica a un local de hostelería?",
    a: "Código Técnico de la Edificación (CTE), Reglamento de Instalaciones Térmicas (RITE), Reglamento Electrotécnico de Baja Tensión (REBT), Ordenanza Municipal de Ruidos, normativa autonómica de espectáculos públicos (Ley 13/1999 de Andalucía) y normativa sanitaria.",
  },
  {
    q: "¿Cuánto cuesta el proyecto técnico de un bar?",
    a: "Depende de superficie, aforo, instalaciones y si hay cocina, terraza o música. Tras la visita al local te damos presupuesto cerrado, sin variaciones posteriores.",
  },
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const breadcrumbLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Inicio", item: siteUrl },
    {
      "@type": "ListItem",
      position: 2,
      name: "Licencia de Actividad",
      item: `${siteUrl}/licencia-de-actividad`,
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Bar y Restaurante en Almería",
      item: `${siteUrl}${path}`,
    },
  ],
};

export default function LicenciaBarRestauranteAlmeria() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />

      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <Logo className="h-11 w-auto" />
          </Link>
          <nav className="hidden items-center gap-6 md:flex">
            <Link href="/" className="text-sm font-medium text-slate-600 hover:text-slate-900">Inicio</Link>
            <Link href="/licencia-de-actividad" className="text-sm font-medium text-slate-600 hover:text-slate-900">Licencias</Link>
            <a href="#contacto" className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-500">Contactar</a>
          </nav>
        </div>
      </header>

      <nav aria-label="Migas de pan" className="mx-auto max-w-7xl px-6 pt-4 text-sm text-slate-500 lg:px-8">
        <ol className="flex flex-wrap items-center gap-2">
          <li><Link href="/" className="hover:text-slate-900">Inicio</Link></li>
          <li aria-hidden>›</li>
          <li><Link href="/licencia-de-actividad" className="hover:text-slate-900">Licencia de actividad</Link></li>
          <li aria-hidden>›</li>
          <li aria-current="page" className="text-slate-700">Bar y restaurante en Almería</li>
        </ol>
      </nav>

      <section className="bg-slate-900 text-white">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-sky-400">Hostelería · Almería</p>
          <h1 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            Licencia de Apertura para Bar y Restaurante en Almería
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-slate-300">
            Proyecto técnico y tramitación completa para abrir tu bar,
            restaurante, cafetería o local de hostelería en Almería. Visita al local, presupuesto cerrado y gestión ante el
            Ayuntamiento hasta la apertura.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#contacto" className="rounded-xl bg-sky-500 px-6 py-3 text-sm font-semibold text-white hover:bg-sky-400">Solicitar presupuesto</a>
            <a href="tel:+34670607830" className="rounded-xl border border-slate-600 px-6 py-3 text-sm font-semibold text-white hover:bg-slate-800">Llamar 670 607 830</a>
            <BotonWhatsApp asunto="Licencia de Apertura para Bar y Restaurante en Almería" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-20 lg:px-8">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Requisitos para abrir un bar o restaurante en Almería</h2>
        <div className="mt-6 space-y-4 text-slate-700 leading-relaxed">
          <p>
            La hostelería es una de las actividades más reguladas. Antes de
            firmar el contrato del local conviene comprobar que el inmueble es
            compatible con el uso previsto y reúne las condiciones técnicas
            mínimas. Estos son los puntos críticos en Almería:
          </p>
          <ul className="list-disc space-y-2 pl-6">
            <li><strong>Compatibilidad urbanística:</strong> el PGOU debe permitir uso comercial/hostelero en la planta del local.</li>
            <li><strong>Salida de humos:</strong> imprescindible si hay cocina. Debe llegar por encima de la cubierta y separarse de huecos de viviendas.</li>
            <li><strong>Aforo y accesibilidad:</strong> aseo adaptado, anchos mínimos de paso y salida directa a vía pública.</li>
            <li><strong>Aislamiento acústico:</strong> según la Ordenanza Municipal de Ruidos. Si hay música amplificada los requisitos se endurecen.</li>
            <li><strong>Instalaciones:</strong> electricidad (REBT), gas, climatización (RITE), protección contra incendios y sanitaria.</li>
          </ul>
        </div>
      </section>

      <section className="bg-slate-50">
        <div className="mx-auto max-w-5xl px-6 py-20 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Tipos de establecimiento</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {[
              ["Bares y cafeterías", "Sin cocina o con elaboración limitada. También pasan por calificación ambiental antes de la declaración responsable."],
              ["Restaurantes", "Con cocina completa. Salida de humos obligatoria, mayor exigencia de ventilación e instalaciones."],
              ["Pubs y locales con música", "Calificación ambiental, aislamiento acústico reforzado y limitador-registrador de sonido."],
              ["Food trucks y kioscos", "Permisos específicos de ocupación de vía pública y cumplimiento sanitario."],
            ].map(([t, d]) => (
              <div key={t} className="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="text-xl font-semibold">{t}</h3>
                <p className="mt-2 text-slate-600">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-20 lg:px-8">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Proceso de tramitación</h2>
        <ol className="mt-8 space-y-4 text-slate-700">
          <li><strong>1. Visita previa al local</strong> — comprobamos viabilidad, salida de humos y compatibilidad urbanística.</li>
          <li><strong>2. Presupuesto cerrado</strong> — sin sorpresas. Si el local no es viable, te lo decimos antes de redactar el proyecto.</li>
          <li><strong>3. Redacción del proyecto técnico</strong> — memoria, planos, cálculos y anexos.</li>
          <li><strong>4. Visado colegial</strong> cuando lo exija la actividad.</li>
          <li><strong>5. Presentación telemática</strong> en el Ayuntamiento de Almería (o municipio correspondiente).</li>
          <li><strong>6. Seguimiento</strong> hasta la apertura efectiva y respuesta a cualquier requerimiento municipal.</li>
        </ol>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-20 lg:px-8">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">La calificación ambiental marca el calendario de tu bar</h2>
        <div className="mt-6 space-y-4 text-slate-700 leading-relaxed">
          <p>
            La Ley 7/2007 de Andalucía (GICA) somete a{" "}
            <Link href="/calificacion-ambiental-almeria" className="text-sky-700 underline hover:no-underline">calificación ambiental</Link>{" "}
            los restaurantes, cafeterías, pubs y bares, y también las freidurías, asadores, hamburgueserías y comidas para llevar.
            Se presenta un análisis ambiental con el proyecto técnico: ruido, humos, olores, vertidos y residuos.
          </p>
          <p>
            Se resuelve antes de que puedas abrir. En Almería capital, la ordenanza la integra en la licencia de obras, así que
            se pide al principio y no al final. Conviene negociar en el alquiler unos meses de carencia. El local se pone en marcha cuando el técnico certifica que se ha ejecutado
            según el proyecto y las condiciones que haya fijado el Ayuntamiento.
          </p>
        </div>
        <h3 className="mt-10 text-xl font-semibold">Si te traspasan un bar que ya funciona</h3>
        <div className="mt-4 space-y-4 text-slate-700 leading-relaxed">
          <p>
            Pide la licencia o la declaración responsable anterior y compárala con lo que hay: superficie, cocina, música y aforo.
            Si todo coincide, suele bastar el{" "}
            <Link href="/cambio-titularidad-licencia-actividad-almeria" className="text-sky-700 underline hover:no-underline">cambio de titularidad</Link>.
            Si el dueño anterior añadió cocina o música sin tramitarlo, el problema lo heredas tú. Lo revisamos antes de que firmes el traspaso.
          </p>
        </div>
        <h3 className="mt-10 text-xl font-semibold">Cuánto cuesta el proyecto</h3>
        <ul className="mt-4 space-y-2 text-slate-700">
          <li>· Bar o cafetería sin cocina: entre 900 y 1.400 €.</li>
          <li>· Restaurante con cocina: entre 1.400 y 2.200 €.</li>
          <li>· Pub o local con música: entre 2.000 y 3.200 €.</li>
        </ul>
        <p className="mt-4 text-slate-700 leading-relaxed">
          Son honorarios orientativos del proyecto, sin tasas municipales ni obra. Aquí tienes la{" "}
          <Link href="/precio-licencia-actividad-almeria" className="text-sky-700 underline hover:no-underline">tabla de precios completa</Link>.
        </p>
        <h3 className="mt-10 text-xl font-semibold">Dónde tramitamos licencias de bar en la provincia</h3>
        <ul className="mt-4 grid gap-2 text-slate-700 md:grid-cols-2">
          {[
            ["roquetas-de-mar", "Roquetas de Mar y Aguadulce"],
            ["el-ejido", "El Ejido y Almerimar"],
            ["mojacar", "Mojácar"],
            ["vera", "Vera y Vera Playa"],
            ["nijar", "Níjar y Cabo de Gata"],
            ["huercal-overa", "Huércal-Overa"],
            ["adra", "Adra"],
            ["vicar", "Vícar"],
          ].map(([s, n]) => (
            <li key={s}>·{" "}<Link href={`/licencia-actividad-${s}`} className="text-sky-700 underline hover:no-underline">Licencia de apertura en {n}</Link></li>
          ))}
        </ul>
      </section>

      <section className="bg-slate-50">
        <div className="mx-auto max-w-5xl px-6 py-20 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Preguntas frecuentes</h2>
          <div className="mt-8 space-y-6">
            {faqs.map((f) => (
              <div key={f.q} className="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="text-lg font-semibold">{f.q}</h3>
                <p className="mt-2 text-slate-600">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-16 lg:px-8">
        <h2 className="text-2xl font-bold">Servicios relacionados</h2>
        <ul className="mt-4 space-y-2 text-slate-700">
          <li>·{" "}<Link href="/licencia-de-actividad" className="text-sky-700 underline hover:no-underline">Licencia de actividad y apertura en Almería</Link></li>
          <li>·{" "}<Link href="/precio-licencia-actividad-almeria" className="text-sky-700 underline hover:no-underline">Cuánto cuesta una licencia de actividad en Almería</Link></li>
          <li>·{" "}<Link href="/peritaciones-judiciales" className="text-sky-700 underline hover:no-underline">Peritaciones judiciales</Link></li>
        </ul>
      </section>

      <section id="contacto" className="bg-slate-900 text-white">
        <div className="mx-auto max-w-4xl px-6 py-20 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Solicita presupuesto para tu bar o restaurante</h2>
          <p className="mt-4 text-slate-300">Cuéntanos el local, ubicación y tipo de actividad. Respondemos en menos de 24 h.</p>
          <div className="mt-8">
            <ContactForm />
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
