import type { Metadata } from "next";
import Link from "next/link";
import FichaForm from "../components/FichaForm";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import { TELEFONO_VEHICULOS } from "../_data/telefonos";

const siteUrl = "https://www.ingenierial.es";
const path = "/ficha-tecnica-reducida";
const titulo = "Ficha Técnica Reducida Online · 40 € + IVA en 1 Día";
const descripcion =
  "Ficha técnica reducida online para matricular un coche importado sin COC: 40 € + IVA, en 1 día laborable, firmada por ingeniero colegiado. Pídela por WhatsApp.";

const waHref = `https://wa.me/${TELEFONO_VEHICULOS.wa}?text=${encodeURIComponent(
  "Hola, necesito una ficha técnica reducida. Os envío fotos de la documentación del vehículo.",
)}`;

export const metadata: Metadata = {
  title: { absolute: titulo },
  description: descripcion,
  keywords: [
    "ficha técnica reducida",
    "ficha reducida",
    "ficha reducida online",
    "ficha reducida coche",
    "ficha reducida coche importado",
    "ficha reducida particularizada",
    "ficha reducida para ITV",
    "ficha técnica coche importado",
    "ficha reducida precio",
    "comprar ficha reducida",
  ],
  alternates: { canonical: path, languages: { "es-ES": path } },
  openGraph: {
    type: "article",
    locale: "es_ES",
    url: `${siteUrl}${path}`,
    siteName: "Abaco Ingeniería",
    title: titulo,
    description: descripcion,
    images: [{ url: "/images/og-abaco.jpg", width: 1200, height: 630, alt: "Ficha técnica reducida online – Abaco Ingeniería" }],
  },
  twitter: { card: "summary_large_image", title: titulo, description: descripcion, images: ["/images/og-abaco.jpg"] },
};

const serviceLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Ficha técnica reducida online",
  serviceType: "Ficha técnica reducida de vehículos",
  provider: {
    "@type": "ProfessionalService",
    "@id": `${siteUrl}/#organization`,
    name: "Abaco Ingeniería",
    url: siteUrl,
    telephone: "+34620070349",
    image: `${siteUrl}/images/og-abaco.jpg`,
  },
  areaServed: { "@type": "Country", name: "España" },
  url: `${siteUrl}${path}`,
  description: descripcion,
  offers: {
    "@type": "Offer",
    priceCurrency: "EUR",
    price: "40.00",
    priceSpecification: {
      "@type": "PriceSpecification",
      priceCurrency: "EUR",
      price: "40.00",
      valueAddedTaxIncluded: false,
    },
  },
};

const pasos = [
  ["Envíanos las fotos", "Por WhatsApp: documentación del país de origen, placa del fabricante, número de bastidor y el vehículo por fuera."],
  ["Lo revisa el ingeniero", "Comprobamos que tu vehículo se puede matricular con ficha reducida. Si necesita otro trámite, te lo decimos antes de empezar."],
  ["Recibes la ficha", "Te la enviamos en PDF con firma digital en 1 día laborable desde que tenemos la documentación completa."],
  ["Pides cita en la ITV", "La presentas en la inspección previa a la matriculación junto con los papeles originales del vehículo."],
];

const documentos = [
  "Permiso de circulación del país de origen, por las dos caras.",
  "Ficha técnica o documento de inspección del país de origen.",
  "Placa del fabricante, donde se lea la contraseña de homologación.",
  "Número de bastidor grabado en el vehículo.",
  "Fotos del vehículo: frontal, trasera y laterales.",
  "Medida de los neumáticos que lleva montados.",
];

const faqs = [
  {
    q: "¿Qué es una ficha técnica reducida?",
    a: "Es el documento que resume las características técnicas de un vehículo concreto: marca, tipo, bastidor, masas, dimensiones, plazas, motor y contraseña de homologación. El Real Decreto 750/2010 la pide en la inspección técnica previa a la matriculación. También se llama ficha reducida o ficha reducida particularizada.",
  },
  {
    q: "¿Cuánto cuesta la ficha técnica reducida?",
    a: "40 € + IVA (48,40 € en total) para un coche con homologación europea. Si tu vehículo es de otro tipo, como una moto, una autocaravana o un remolque, o no tiene homologación europea, te decimos el precio antes de empezar.",
  },
  {
    q: "¿Cuánto tarda?",
    a: "1 día laborable desde que tenemos la documentación completa y legible. Lo que más retrasa una ficha es que falte la foto de la placa del fabricante o que no se lea la contraseña de homologación.",
  },
  {
    q: "Tengo el COC, ¿necesito la ficha reducida?",
    a: "No. Si el vehículo tiene homologación europea y conservas su certificado de conformidad (COC), el Real Decreto 750/2010 lo acepta como sustitutivo de la ficha reducida. La ficha es la alternativa cuando no tienes el COC.",
  },
  {
    q: "¿Sirve para un coche de Estados Unidos o de Japón?",
    a: "Normalmente no basta. Un coche fabricado para esos mercados no suele tener homologación europea y necesita una homologación individual, que es un trámite distinto y más largo. Mándanos las fotos y te decimos qué vía le corresponde.",
  },
  {
    q: "¿Y si el coche lleva reformas?",
    a: "La ficha reducida describe el vehículo según su homologación. Si lleva bola de remolque, suspensión, llantas u otros cambios que no son de origen, puede hacer falta además legalizar la reforma. Dínoslo al enviar las fotos y lo revisamos.",
  },
  {
    q: "¿Tengo que desplazarme?",
    a: "Trabajamos por WhatsApp en toda España. El ingeniero revisa la documentación y las fotos y, si en tu caso hace falta ver el vehículo, te lo decimos antes de empezar.",
  },
  {
    q: "¿Trabajáis con compraventas y gestorías?",
    a: "Sí. Si importas o tramitas vehículos de forma habitual, llámanos y acordamos cómo enviar la documentación y las condiciones para varias fichas al mes.",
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
    { "@type": "ListItem", position: 2, name: "Vehículos", item: `${siteUrl}/fichas-tecnicas` },
    { "@type": "ListItem", position: 3, name: "Ficha técnica reducida", item: `${siteUrl}${path}` },
  ],
};

const relacionados = [
  ["/homologacion-coche-importado", "Homologación de coche importado"],
  ["/homologacion-coche-usa", "Homologación de coche americano (USA)"],
  ["/pasar-itv-coche-extranjero", "Pasar la ITV con un coche extranjero"],
  ["/homologacion-reforma-vehiculo", "Homologación de reformas de vehículos"],
  ["/homologacion-vehiculo-historico", "Homologación de vehículo histórico"],
  ["/ficha-tecnica-reducida-almeria", "Ficha técnica reducida en Almería"],
  ["/ficha-tecnica-reducida-malaga", "Ficha técnica reducida en Málaga"],
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <SiteHeader telefono={TELEFONO_VEHICULOS} />
      <main className="bg-white text-slate-900">
        <nav aria-label="Migas de pan" className="mx-auto max-w-7xl px-6 py-4 text-sm text-slate-500 lg:px-8">
          <ol className="flex flex-wrap items-center gap-2">
            <li><Link href="/" className="hover:text-slate-900">Inicio</Link></li>
            <li aria-hidden>›</li>
            <li><Link href="/fichas-tecnicas" className="hover:text-slate-900">Vehículos</Link></li>
            <li aria-hidden>›</li>
            <li aria-current="page" className="text-slate-700">Ficha técnica reducida</li>
          </ol>
        </nav>

        <section className="bg-slate-900 text-white">
          <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 lg:grid-cols-[1.6fr_1fr] lg:items-center lg:px-8 lg:py-20">
            <div>
              <h1 className="text-4xl font-bold leading-tight sm:text-5xl">Ficha técnica reducida online</h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
                Para matricular en España un coche importado con homologación europea que no tiene certificado de
                conformidad (COC). Firmada por ingeniero técnico industrial colegiado desde 1983.
              </p>
              <p className="mt-5 text-xl font-bold lg:hidden">40 € + IVA, en 1 día laborable</p>
              <div className="mt-6 flex flex-wrap gap-4 lg:mt-8">
                <a href={waHref} target="_blank" rel="noopener noreferrer" className="rounded-xl bg-green-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-500">
                  Enviar fotos por WhatsApp
                </a>
                <a href="#formulario" className="rounded-xl border border-slate-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
                  Rellenar los datos
                </a>
              </div>
            </div>
            <dl className="rounded-2xl border border-slate-700 bg-slate-800 p-6">
              <dt className="text-sm text-slate-300">Precio</dt>
              <dd className="text-4xl font-bold">40 € <span className="text-lg font-medium text-slate-300">+ IVA</span></dd>
              <dd className="mt-1 text-sm text-slate-300">48,40 € IVA incluido, coche con homologación europea</dd>
              <dt className="mt-5 text-sm text-slate-300">Entrega</dt>
              <dd className="text-2xl font-bold">1 día laborable</dd>
              <dd className="mt-1 text-sm text-slate-300">Desde que tenemos la documentación completa</dd>
            </dl>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-6 py-16 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight">Cómo pedir tu ficha reducida</h2>
          <ol className="mt-8 grid gap-8 sm:grid-cols-2">
            {pasos.map(([t, d], i) => (
              <li key={t}>
                <h3 className="font-semibold text-slate-900">{i + 1}. {t}</h3>
                <p className="mt-2 text-slate-600 leading-relaxed">{d}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="bg-slate-50">
          <div className="mx-auto grid max-w-5xl gap-12 px-6 py-16 lg:grid-cols-2 lg:px-8">
            <div>
              <h2 className="text-2xl font-bold tracking-tight">Qué documentación necesitamos</h2>
              <ul className="mt-5 list-disc space-y-2 pl-5 text-slate-700">
                {documentos.map((d) => <li key={d}>{d}</li>)}
              </ul>
            </div>
            <div>
              <h2 className="text-2xl font-bold tracking-tight">¿Es lo que necesita tu coche?</h2>
              <dl className="mt-5 space-y-4 text-slate-700">
                <div>
                  <dt className="font-semibold text-slate-900">Homologación europea y sin COC</dt>
                  <dd>Ficha técnica reducida: es tu caso.</dd>
                </div>
                <div>
                  <dt className="font-semibold text-slate-900">Homologación europea y con COC</dt>
                  <dd>La ITV acepta el COC en lugar de la ficha. No la necesitas.</dd>
                </div>
                <div>
                  <dt className="font-semibold text-slate-900">Sin homologación europea</dt>
                  <dd>
                    Necesita <Link href="/homologacion-coche-importado" className="text-brand-navy underline hover:no-underline">homologación individual</Link>. Es
                    lo habitual en <Link href="/homologacion-coche-usa" className="text-brand-navy underline hover:no-underline">coches de Estados Unidos</Link>.
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-slate-900">Con cambios que no son de origen</dt>
                  <dd>
                    Puede hacer falta <Link href="/homologacion-reforma-vehiculo" className="text-brand-navy underline hover:no-underline">legalizar la reforma</Link>.
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        <section id="formulario" className="mx-auto max-w-4xl scroll-mt-20 px-6 py-16 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight">Pide tu ficha técnica reducida</h2>
          <p className="mt-3 text-slate-600">
            Con tu nombre y el modelo nos vale para empezar. Si prefieres hablarlo, llama
            al <a href="tel:+34620070349" className="font-semibold text-brand-navy underline hover:no-underline">620 070 349</a>.
          </p>
          <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <FichaForm tramite="Ficha técnica reducida" />
          </div>
        </section>

        <section className="bg-slate-50">
          <div className="mx-auto max-w-4xl px-6 py-16 lg:px-8">
            <h2 className="text-3xl font-bold tracking-tight">Preguntas frecuentes</h2>
            <div className="mt-8 divide-y divide-slate-200">
              {faqs.map((f) => (
                <div key={f.q} className="py-6">
                  <h3 className="font-semibold text-slate-900">{f.q}</h3>
                  <p className="mt-2 text-slate-700 leading-relaxed">{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-6 py-16 lg:px-8">
          <h2 className="text-2xl font-bold">Otros trámites de vehículos</h2>
          <ul className="mt-6 grid gap-2 text-slate-700 md:grid-cols-2">
            {relacionados.map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="text-brand-navy underline hover:no-underline">{label}</Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <SiteFooter telefono={TELEFONO_VEHICULOS} />
    </>
  );
}
