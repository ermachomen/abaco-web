import type { Metadata } from "next";
import Link from "next/link";
import PortadaHeader from "./PortadaHeader";
import Hero3D from "./Hero3D";
import ContactForm from "./ContactForm";
import SiteFooter from "./SiteFooter";
import BotonWhatsApp from "./BotonWhatsApp";
import { TELEFONO_CERTIFICADOS } from "../_data/telefonos";

/** Precio de partida, sin IVA y con IVA (21 %). */
export const PRECIO = "desde 50 € + IVA (60,50 € con IVA)";

const siteUrl = "https://www.ingenierial.es";

export type PaginaCertificado = {
  path: string;
  titulo: string;
  descripcion: string;
  h1: string;
  entrada: string;
  intro: string[];
  bloques: [string, string][];
  faqs: [string, string][];
  /** Apartados propios de la página: título y párrafos. */
  apartados: [string, string[]][];
  zona: { "@type": string; name: string }[];
  /** Otras páginas: en las de zona, solo de la misma zona. */
  relacionados?: [string, string][];
};

export function metadatosCertificado(p: PaginaCertificado): Metadata {
  return {
    title: { absolute: p.titulo },
    description: p.descripcion,
    alternates: { canonical: p.path, languages: { "es-ES": p.path } },
    openGraph: {
      type: "article",
      locale: "es_ES",
      url: `${siteUrl}${p.path}`,
      siteName: "Abaco Ingeniería",
      title: p.titulo,
      description: p.descripcion,
      images: [{ url: "/images/og-abaco.jpg", width: 1200, height: 630, alt: `${p.h1} – Abaco Ingeniería` }],
    },
    twitter: { card: "summary_large_image", title: p.titulo, description: p.descripcion, images: ["/images/og-abaco.jpg"] },
  };
}

const PASOS = [
  ["Nos das los datos", "Dirección o referencia catastral, metros y uso del inmueble. Con eso te damos un precio cerrado, desde 50 € + IVA."],
  ["Visita", "Medimos y tomamos datos de fachadas, cubierta, ventanas, climatización, agua caliente y, si procede, iluminación."],
  ["Cálculo y certificado", "Obtenemos la letra con un programa reconocido y añadimos las mejoras que más convienen a tu inmueble."],
  ["Registro y etiqueta", "Presentamos el certificado en la comunidad autónoma y te entregamos la etiqueta para el anuncio, la notaría o el contrato."],
];

export default function CertificadoEnergetico({ p }: { p: PaginaCertificado }) {
  const url = `${siteUrl}${p.path}`;
  const datos = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: p.h1,
        serviceType: "Certificado de eficiencia energética de edificios",
        provider: { "@id": `${siteUrl}/#organization` },
        areaServed: p.zona,
        offers: {
          "@type": "Offer",
          url,
          priceSpecification: { "@type": "UnitPriceSpecification", minPrice: 50, priceCurrency: "EUR", valueAddedTaxIncluded: false },
        },
        url,
        description: p.descripcion,
      },
      {
        "@type": "FAQPage",
        mainEntity: p.faqs.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: siteUrl },
          { "@type": "ListItem", position: 2, name: p.h1, item: url },
        ],
      },
    ],
  };

  return (
    <main className="osc">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datos) }} />
      <PortadaHeader telefono={TELEFONO_CERTIFICADOS} />

      <nav aria-label="Migas de pan" className="mx-auto max-w-7xl px-6 pt-4 text-sm text-slate-500 lg:px-8">
        <ol className="flex flex-wrap items-center gap-2">
          <li><Link href="/" className="hover:text-slate-900">Inicio</Link></li>
          <li aria-hidden>›</li>
          <li aria-current="page" className="text-slate-700">{p.h1}</li>
        </ol>
      </nav>

      <section className="bg-slate-900 text-white">
        <Hero3D modelo="certificado">
          <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">{p.h1}</h1>
          <p className="mt-6 max-w-2xl text-lg text-slate-300">{p.entrada}</p>
          <p className="mt-6 text-2xl font-semibold text-white">Desde 50 € + IVA <span className="text-base font-normal text-slate-300">(60,50 € con IVA)</span></p>
          <div className="mt-8 flex flex-wrap gap-4">
            <BotonWhatsApp asunto={p.h1} telefono={TELEFONO_CERTIFICADOS} />
            <a href={`tel:${TELEFONO_CERTIFICADOS.tel}`} className="rounded-xl border border-slate-600 px-6 py-3 text-sm font-semibold text-white hover:bg-slate-800">
              Llamar {TELEFONO_CERTIFICADOS.texto}
            </a>
          </div>
        </Hero3D>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-20 lg:px-8">
        <div className="space-y-4 text-slate-700 leading-relaxed">
          {p.intro.map((t) => <p key={t}>{t}</p>)}
        </div>
      </section>

      <section className="bg-slate-50">
        <div className="mx-auto max-w-5xl px-6 py-20 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Cuándo hace falta</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {p.bloques.map(([t, d]) => (
              <article key={t} className="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="text-xl font-semibold">{t}</h3>
                <p className="mt-3 text-slate-600">{d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-20 lg:px-8">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Cómo lo hacemos</h2>
        <ol className="mt-8 space-y-6">
          {PASOS.map(([t, d], i) => (
            <li key={t}>
              <h3 className="font-semibold text-slate-900">{i + 1}. {t}</h3>
              <p className="mt-1 text-slate-700 leading-relaxed">{d}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-5xl space-y-14 px-6 pb-20 lg:px-8">
        {p.apartados.map(([t, parrafos]) => (
          <div key={t}>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{t}</h2>
            <div className="mt-6 space-y-4 text-slate-700 leading-relaxed">
              {parrafos.map((x) => <p key={x}>{x}</p>)}
            </div>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-20 lg:px-8">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Preguntas frecuentes</h2>
        <div className="mt-8 space-y-6">
          {p.faqs.map(([q, a]) => (
            <div key={q}>
              <h3 className="text-lg font-semibold">{q}</h3>
              <p className="mt-2 text-slate-600">{a}</p>
            </div>
          ))}
        </div>
        <p className="mt-10 text-sm text-slate-600">
          Fuente: Real Decreto 390/2021, de 1 de junio, artículos 3, 6, 13, 15 y 17 (texto consolidado del BOE).
        </p>
      </section>

      {p.relacionados && (
        <section className="mx-auto max-w-5xl px-6 pb-16 lg:px-8">
          <h2 className="text-2xl font-bold">Servicios relacionados</h2>
          <ul className="mt-4 grid gap-2 text-slate-700 md:grid-cols-2">
            {p.relacionados.map(([nombre, href]) => (
              <li key={href}>·{" "}<Link href={href} className="text-sky-700 underline hover:no-underline">{nombre}</Link></li>
            ))}
          </ul>
        </section>
      )}

      <section id="contacto" className="bg-slate-900 text-white">
        <div className="mx-auto max-w-4xl px-6 py-20 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Pide precio para tu certificado</h2>
          <p className="mt-4 text-slate-300">Dinos la dirección, los metros y si es para vender o alquilar. Respondemos en menos de 24 h.</p>
          <div className="mt-8"><ContactForm /></div>
        </div>
      </section>

      <SiteFooter telefono={TELEFONO_CERTIFICADOS} nacional={p.zona[0]["@type"] === "Country"} />
    </main>
  );
}
