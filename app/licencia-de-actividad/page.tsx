import type { Metadata } from "next";
import Hero3D from "../components/Hero3D";
import Link from "next/link";
import PortadaHeader from "../components/PortadaHeader";
import ContactForm from "../components/ContactForm";
import SiteFooter from "../components/SiteFooter";
import BotonWhatsApp from "../components/BotonWhatsApp";

const siteUrl = "https://www.ingenierial.es";

export const metadata: Metadata = {
  title: "Licencias de Actividad y Apertura en Toda España · Proyecto",
  description:
    "Proyecto técnico y tramitación completa de licencias de actividad y apertura en toda España: locales, comercios, hostelería, talleres e industrias. Ingeniero técnico colegiado, ámbito nacional, gestión 100% online.",
  keywords: [
    "licencia de actividad España",
    "licencia de apertura España",
    "proyecto licencia de apertura",
    "proyecto técnico de actividad",
    "tramitación licencia actividad",
    "ingeniero licencia apertura",
    "declaración responsable apertura",
    "cambio de titularidad licencia",
    "licencia hostelería",
    "licencia bar restaurante",
    "licencia comercio",
    "licencia oficina",
    "licencia nave industrial",
  ],
  alternates: {
    canonical: "/licencia-de-actividad",
    languages: { "es-ES": "/licencia-de-actividad" },
  },
  openGraph: {
    type: "article",
    locale: "es_ES",
    url: `${siteUrl}/licencia-de-actividad`,
    siteName: "Abaco Ingeniería",
    title: "Licencias de Actividad y Apertura · Toda España",
    description:
      "Proyecto técnico y tramitación completa de licencias de actividad y apertura en toda España.",
    images: [
      {
        url: "/images/og-abaco.jpg",
        width: 1200,
        height: 630,
        alt: "Licencias de actividad y apertura – Abaco Ingeniería",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Licencias de Actividad y Apertura · Toda España",
    description:
      "Proyecto técnico y tramitación con ingeniero colegiado.",
    images: ["/images/og-abaco.jpg"],
  },
};

const serviceLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Proyecto para Licencia de Actividad",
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
  areaServed: { "@type": "Country", name: "España" },
  url: `${siteUrl}/licencia-de-actividad`,
  description:
    "Redacción del proyecto técnico y tramitación administrativa completa de la licencia de actividad para locales, comercios, talleres e industrias en toda España.",
};

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "¿Qué es la licencia de actividad o licencia de apertura?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Es la autorización municipal obligatoria para abrir un local comercial, industrial o de servicios. Acredita que el establecimiento cumple la normativa urbanística, sectorial, de seguridad contra incendios, accesibilidad y ruidos. Requiere un proyecto técnico firmado por ingeniero colegiado.",
      },
    },
    {
      "@type": "Question",
      name: "¿Cuánto tarda obtener la licencia de actividad?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "En actividades inocuas tramitadas por declaración responsable el local puede abrir en pocos días desde la presentación. Para actividades calificadas el plazo municipal oscila entre 2 y 6 meses. El proyecto técnico lo entregamos habitualmente en 7-15 días desde el envío de la documentación.",
      },
    },
    {
      "@type": "Question",
      name: "¿Es lo mismo licencia de actividad, licencia de apertura y proyecto de actividad?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Licencia de actividad y licencia de apertura son dos nombres para la misma autorización municipal. El proyecto de actividad (o proyecto de apertura) es el documento técnico firmado por ingeniero colegiado que se presenta para obtenerla: memoria, planos y justificación del cumplimiento normativo. Nosotros redactamos el proyecto y tramitamos la licencia completa.",
      },
    },
    {
      "@type": "Question",
      name: "¿Qué diferencia hay entre licencia de actividad y declaración responsable?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "La declaración responsable permite iniciar la actividad de forma inmediata tras presentar el proyecto y los documentos, asumiendo bajo responsabilidad que cumplen la normativa. La licencia de actividad tradicional exige resolución expresa del ayuntamiento antes de abrir. Cada tipo de actividad tiene asignado un régimen concreto.",
      },
    },
    {
      "@type": "Question",
      name: "¿Qué incluye vuestro servicio de licencia de apertura?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Visita técnica al local, redacción del proyecto y anexos, visado colegial si procede, cálculo de instalaciones, presentación telemática en el ayuntamiento, contestación a requerimientos y seguimiento hasta la obtención de la licencia o la apertura efectiva.",
      },
    },
    {
      "@type": "Question",
      name: "¿Trabajáis con cambios de titularidad y ampliaciones?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sí. Tramitamos cambios de titular, ampliaciones de superficie, modificaciones de actividad y regularizaciones de locales que operan sin licencia, incluyendo legalización técnica del estado actual.",
      },
    },
    {
      "@type": "Question",
      name: "¿Cuánto cuesta el proyecto de licencia de actividad?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Depende del tipo de actividad, superficie e instalación. Para un comercio pequeño parte de 600-900 €. Para hostelería con cocina, 1.400-2.200 €. Para naves industriales, 1.500-2.500 €. Tras revisar tu caso damos presupuesto cerrado sin compromiso.",
      },
    },
  ],
};

const breadcrumbLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Inicio", item: siteUrl },
    {
      "@type": "ListItem",
      position: 2,
      name: "Licencias de Actividad",
      item: `${siteUrl}/licencia-de-actividad`,
    },
  ],
};

export default function LicenciaActividadPage() {
  return (
    <main className="osc">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />

      <PortadaHeader />

      <nav aria-label="Migas de pan" className="mx-auto max-w-7xl px-6 pt-4 text-sm text-slate-500 lg:px-8">
        <ol className="flex flex-wrap items-center gap-2">
          <li><Link href="/" className="hover:text-slate-900">Inicio</Link></li>
          <li aria-hidden>›</li>
          <li aria-current="page" className="text-slate-700">Licencias de Actividad</li>
        </ol>
      </nav>

      <section className="bg-slate-900 text-white">
        <Hero3D>
          <p className="text-sm font-semibold uppercase tracking-wider text-sky-400">Servicio nacional · 100% online</p>
          <h1 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            Licencias de Actividad y Apertura en toda España
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-slate-300">
            Redactamos el proyecto técnico y tramitamos la licencia de
            actividad y apertura de tu local, comercio, bar, taller, oficina o
            nave industrial en cualquier capital de España. Ingeniero técnico
            colegiado, firma digital FNMT y seguimiento ante el ayuntamiento
            hasta la resolución.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#contacto" className="rounded-xl bg-sky-500 px-6 py-3 text-sm font-semibold text-white hover:bg-sky-400">Solicitar presupuesto</a>
            <a href="tel:+34670607830" className="rounded-xl border border-slate-600 px-6 py-3 text-sm font-semibold text-white hover:bg-slate-800">Llamar 670 607 830</a>
            <BotonWhatsApp asunto="Licencias de Actividad y Apertura en toda España" />
          </div>
        </Hero3D>
      </section>

      <section className="mx-auto max-w-5xl px-6 pt-20 lg:px-8">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">¿Qué es la licencia de actividad?</h2>
        <div className="mt-6 space-y-4 text-slate-700 leading-relaxed">
          <p>
            La <strong>licencia de actividad</strong> —también llamada <strong>licencia de apertura</strong>— es
            la autorización municipal que cualquier ayuntamiento exige para
            poner en marcha un local comercial, industrial o de servicios. Su
            obtención es obligatoria y acredita que el establecimiento cumple con la
            normativa urbanística, sectorial, de <strong>seguridad contra incendios</strong>,
            accesibilidad, <strong>protección frente al ruido</strong>, salubridad y
            compatibilidad con el uso del suelo.
          </p>
          <p>
            En la mayoría de ayuntamientos conviven dos regímenes:{" "}
            <em>declaración responsable</em> —para actividades inocuas o de bajo
            impacto— y <em>licencia previa</em> —para actividades calificadas,
            con incidencia ambiental o riesgo relevante—. Determinar el régimen
            aplicable es el primer paso y condiciona todos los plazos
            posteriores. Nos encargamos de analizarlo, redactar el proyecto y
            presentarlo telemáticamente en tu nombre en cualquier ayuntamiento
            de España.
          </p>
        </div>

        <div className="mt-10 rounded-2xl border border-sky-100 bg-sky-50 p-6">
          <h3 className="text-xl font-semibold text-slate-900">
            ¿Licencia de actividad, licencia de apertura o proyecto de actividad?
          </h3>
          <p className="mt-3 text-slate-700 leading-relaxed">
            Son tres nombres que suelen confundirse pero forman parte del mismo
            trámite. <strong>Licencia de actividad</strong> y{" "}
            <strong>licencia de apertura</strong> son la misma autorización
            municipal: la primera pone el foco en la actividad que se ejerce y
            la segunda en la apertura del local, pero los ayuntamientos las usan
            indistintamente. El{" "}
            <Link href="/proyecto-de-actividad" className="text-brand-navy underline hover:no-underline">
              <strong>proyecto técnico para la licencia de apertura</strong>
            </Link>{" "}
            (también llamado <em>proyecto de actividad</em>,{" "}
            <em>proyecto de apertura</em> o <em>memoria técnica</em>) es el documento firmado por ingeniero colegiado que se
            presenta para conseguirla. Nosotros nos encargamos de las dos cosas:
            redactamos el proyecto y tramitamos la licencia hasta la resolución.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">¿Qué incluye el servicio?</h2>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {[
            { t: "Visita técnica", d: "Evaluamos el local, su actividad y requisitos normativos aplicables." },
            { t: "Proyecto técnico", d: "Redacción y visado del proyecto firmado por ingeniero colegiado." },
            { t: "Tramitación integral", d: "Presentación en el ayuntamiento y seguimiento hasta la licencia." },
          ].map(({ t, d }) => (
            <article key={t} className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <h3 className="text-xl font-semibold">{t}</h3>
              <p className="mt-3 text-slate-600">{d}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-slate-50">
        <div className="mx-auto max-w-5xl px-6 py-20 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Tipos de actividad que tramitamos</h2>
          <ul className="mt-8 grid gap-3 text-slate-700 md:grid-cols-2">
            <li>· Locales comerciales y tiendas</li>
            <li>· Hostelería (bares, restaurantes, cafeterías)</li>
            <li>· Talleres mecánicos y de reparación</li>
            <li>· Oficinas y clínicas</li>
            <li>· Naves industriales y almacenes</li>
            <li>· Cambios de titularidad y ampliaciones</li>
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Guías y servicios relacionados</h2>
        <ul className="mt-4 grid gap-2 text-slate-700 md:grid-cols-2">
          <li>· <Link href="/proyecto-de-actividad" className="text-brand-navy underline hover:no-underline">Proyecto técnico para la licencia de apertura</Link></li>
          <li>· <Link href="/guia-licencia-actividad" className="text-brand-navy underline hover:no-underline">Guía de la licencia de actividad</Link></li>
          <li>· <Link href="/proyecto-nave-industrial" className="text-brand-navy underline hover:no-underline">Proyecto de nave industrial</Link></li>
          <li>· <Link href="/informes-periciales" className="text-brand-navy underline hover:no-underline">Peritaciones judiciales</Link></li>
          <li>· <Link href="/tasaciones" className="text-brand-navy underline hover:no-underline">Tasaciones técnicas</Link></li>
          <li>· <Link href="/certificado-eficiencia-energetica" className="text-brand-navy underline hover:no-underline">Certificado de eficiencia energética</Link></li>
          <li>· <Link href="/fichas-tecnicas" className="text-brand-navy underline hover:no-underline">Homologación de vehículos</Link></li>
        </ul>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-20 lg:px-8">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Preguntas frecuentes</h2>
        <div className="mt-8 space-y-6">
          {faqLd.mainEntity.map((q) => (
            <div key={q.name}>
              <h3 className="text-lg font-semibold">{q.name}</h3>
              <p className="mt-2 text-slate-600">{q.acceptedAnswer.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="contacto" className="bg-slate-900 text-white">
        <div className="mx-auto max-w-4xl px-6 py-20 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Pide presupuesto sin compromiso</h2>
          <p className="mt-4 text-slate-300">Cuéntanos tu actividad y ubicación. Te respondemos en menos de 24 h.</p>
          <div className="mt-8">
            <ContactForm />
          </div>
        </div>
      </section>

      <SiteFooter nacional />
    </main>
  );
}
