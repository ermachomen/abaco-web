"use client";

import { usePathname } from "next/navigation";
import { TELEFONO, TELEFONO_CERTIFICADOS, TELEFONO_VEHICULOS, TELEFONO_PERITACIONES, telefonoDeRuta, type Telefono } from "../_data/telefonos";

const siteUrl = "https://www.ingenierial.es";

const contacto = (telefono: Telefono, contactType: string) => ({
  "@type": "ContactPoint",
  contactType,
  telephone: telefono.tel,
  email: "info@abacoingenieria.es",
  areaServed: "ES",
  availableLanguage: ["Spanish"],
});

const general = contacto(TELEFONO, "customer service");
const peritaciones = contacto(TELEFONO_PERITACIONES, "Peritaciones judiciales e informes periciales");
const vehiculos = { ...contacto(TELEFONO_VEHICULOS, "Homologación de vehículos y fichas técnicas"), email: undefined };
const certificados = contacto(TELEFONO_CERTIFICADOS, "Certificados de eficiencia energética");

const datos = (telefono: Telefono, contactos: object[]) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${siteUrl}/#organization`,
      name: "Abaco Ingeniería",
      alternateName: ["abacoingeniería", "Ábaco Ingeniería"],
      url: siteUrl,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/images/logo-abaco1.jpeg`,
        width: 1536,
        height: 1024,
      },
      image: `${siteUrl}/images/og-abaco.jpg`,
      telephone: telefono.tel,
      email: "info@abacoingenieria.es",
      priceRange: "€€",
      foundingDate: "1983",
      slogan: "Ingeniería de confianza. Décadas de experiencia a tu servicio.",
      knowsLanguage: ["es"],
      // En los certificados energéticos no se menciona a quien firma.
      ...(telefono !== TELEFONO_CERTIFICADOS && {
        founder: {
          "@type": "Person",
          name: "Manuel Marín Vicente",
          jobTitle: "Ingeniero Técnico Industrial",
          hasCredential: {
            "@type": "EducationalOccupationalCredential",
            credentialCategory: "Ingeniero Técnico Industrial colegiado",
          },
        },
      }),
      description:
        "Oficina técnica nacional con más de 40 años de trayectoria. Licencias de apertura, peritaciones judiciales, tasaciones técnicas, fichas técnicas reducidas y homologación de vehículos en toda España. Servicio 100% online con firma digital FNMT.",
      areaServed: { "@type": "Country", name: "España" },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "09:00",
          closes: "14:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"],
          opens: "16:00",
          closes: "19:00",
        },
      ],
      contactPoint: contactos,
      sameAs: [
        "https://www.instagram.com/abacoingenieria",
        `https://wa.me/${telefono.wa}`,
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Abaco Ingeniería",
      publisher: { "@id": `${siteUrl}/#organization` },
      inLanguage: "es-ES",
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${siteUrl}/?s={search_term_string}`,
        },
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "Service",
      "@id": `${siteUrl}/#licencia-actividad`,
      name: "Proyecto para Licencia de Actividad",
      provider: { "@id": `${siteUrl}/#organization` },
      serviceType: "Proyecto técnico y dirección técnica para licencia de actividad",
      areaServed: { "@type": "Country", name: "España" },
      description:
        "Redacción del proyecto técnico y dirección técnica para la licencia de actividad de locales, comercios e industrias en toda España.",
    },
    {
      "@type": "Service",
      "@id": `${siteUrl}/#peritaciones-judiciales`,
      name: "Peritaciones Judiciales",
      provider: { "@id": `${siteUrl}/#organization` },
      serviceType: "Informes periciales judiciales de ingeniería",
      areaServed: { "@type": "Country", name: "España" },
      description:
        "Peritaciones judiciales e informes periciales de ingeniería para procedimientos judiciales, aseguradoras y particulares en toda España.",
    },
  ],
});

/** Datos de la empresa para buscadores. En las páginas de peritaciones, vehículos y certificados solo consta su teléfono propio. */
export default function SiteJsonLd() {
  const telefono = telefonoDeRuta(usePathname());
  const contactos =
    telefono === TELEFONO_PERITACIONES ? [peritaciones]
    : telefono === TELEFONO_VEHICULOS ? [vehiculos]
    : telefono === TELEFONO_CERTIFICADOS ? [certificados]
    : [general, peritaciones, vehiculos, certificados];

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(datos(telefono, contactos)) }}
    />
  );
}
