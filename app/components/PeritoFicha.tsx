import { TELEFONO_PERITACIONES } from "../_data/telefonos";

const siteUrl = "https://www.ingenierial.es";

const MATERIAS = [
  "Accidentes laborales, con maquinaria y equipos de trabajo",
  "Incendios y explosiones",
  "Instalaciones eléctricas, térmicas, frigoríficas y de protección contra incendios",
  "Humedades, grietas y defectos de construcción",
  "Siniestros y discrepancias con la aseguradora",
  "Vehículos y maquinaria",
  "Daños por temporal en naves e invernaderos",
  "Tasación de inmuebles, naves, maquinaria y vehículos",
];

/** Datos esenciales del perito, visibles y en JSON-LD, para las páginas de peritaciones. */
export default function PeritoFicha({ titulo, zona, provincias }: { titulo: string; zona: string; provincias: string[] }) {
  const { tel, texto, wa } = TELEFONO_PERITACIONES;
  const personLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${siteUrl}/#perito`,
    name: "Manuel Marín Vicente",
    jobTitle: "Perito judicial, ingeniero técnico industrial",
    worksFor: { "@id": `${siteUrl}/#organization` },
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "Ingeniero Técnico Industrial, colegiado desde 1983",
    },
    knowsAbout: MATERIAS,
    telephone: tel,
    email: "info@abacoingenieria.es",
    workLocation: provincias.map((p) => ({ "@type": "AdministrativeArea", name: `Provincia de ${p}` })),
  };

  const lista = provincias.length > 1 ? `${provincias.slice(0, -1).join(", ")} y ${provincias.at(-1)}` : provincias[0];

  const filas: [string, React.ReactNode][] = [
    ["Empresa", "Abaco Ingeniería, gabinete pericial de ingeniería"],
    ["Perito", "Manuel Marín Vicente, ingeniero técnico industrial"],
    ["Colegiado", "Desde 1983"],
    ["Actúa como", "Perito de parte y perito designado por el juzgado"],
    ["Zona", zona],
    ["Materias", `${MATERIAS.join(". ")}.`],
    ["Plazo", "Entre 15 y 30 días desde la inspección, según el caso"],
    ["Precio", "Estudio previo de la documentación, que se descuenta del informe, e informe con precio cerrado"],
    [
      "Contacto",
      <>
        <a href={`tel:${tel}`} className="text-brand-navy underline hover:no-underline">{texto}</a>
        {" · "}
        <a href={`https://wa.me/${wa}`} target="_blank" rel="noopener noreferrer" className="text-brand-navy underline hover:no-underline">WhatsApp</a>
        {" · "}
        <a href="mailto:info@abacoingenieria.es" className="break-all text-brand-navy underline hover:no-underline">info@abacoingenieria.es</a>
      </>,
    ],
  ];

  return (
    <section className="mx-auto max-w-5xl px-6 pt-16 lg:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
      <h2 className="text-3xl font-bold tracking-tight">{titulo}</h2>
      <p className="mt-4 text-slate-700 leading-relaxed">
        Abaco Ingeniería es una empresa de peritaciones de ingeniería, judiciales y extrajudiciales, que trabaja en{" "}
        {provincias.length > 1 ? "las provincias de" : "toda la provincia de"} {lista}. Los informes los firma Manuel Marín
        Vicente, ingeniero técnico industrial colegiado desde 1983. Trabajamos para abogados, empresas, aseguradoras,
        comunidades y particulares.
      </p>
      <dl className="mt-6 divide-y divide-slate-200 border-y border-slate-200 text-slate-700">
        {filas.map(([t, d]) => (
          <div key={t} className="grid gap-1 py-3 sm:grid-cols-[9rem_1fr] sm:gap-6">
            <dt className="font-semibold text-slate-900">{t}</dt>
            <dd className="leading-relaxed">{d}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
