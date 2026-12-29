/** Otros servicios de ingeniería por municipio de Almería (además de la licencia de actividad). */
type Textos = { peritaciones: string; vehiculos: string; tasaciones: string; instalaciones: string };
type Enlace = { href: string; label: string };

const TEXTOS: Record<string, Textos> = {
  "el-ejido": {
    peritaciones: "Informes periciales en El Ejido por daños de temporal en invernaderos, incendios en almacenes y naves, accidentes con maquinaria y siniestros que el seguro paga de menos.",
    vehiculos: "Reformas de furgonetas de trabajo, enganches, camper y coches importados: proyecto y documentación para la ITV, sin que tengas que salir de El Ejido para entregarla.",
    tasaciones: "Invernaderos, fincas, almacenes de manipulado, viviendas del centro y apartamentos de Almerimar, para herencias, divorcios, Hacienda o juzgado.",
    instalaciones: "Legalización de naves en La Redonda y Tres Algibes, boletines, placas solares y protección contra incendios.",
  },
  "roquetas-de-mar": {
    peritaciones: "Informes periciales en Roquetas de Mar y Aguadulce por humedades y defectos en viviendas y comunidades, incendios en locales, averías de instalaciones y desacuerdos con el seguro.",
    vehiculos: "Homologación de camper, enganches, reformas y coches importados. Vemos el vehículo en Roquetas, Aguadulce o El Parador y preparamos los papeles de la ITV.",
    tasaciones: "Viviendas y apartamentos de la Urbanización, Aguadulce y Las Marinas, locales de hostelería, naves e invernaderos, para herencias, divorcios y juicios.",
    instalaciones: "Instalaciones eléctricas, climatización y contra incendios de hoteles, locales y naves, con proyecto y registro.",
  },
  nijar: {
    peritaciones: "Informes periciales en Níjar, Campohermoso y San Isidro por daños en invernaderos, incendios en almacenes, accidentes de trabajo y averías de maquinaria.",
    vehiculos: "Reformas de 4x4 y furgonetas, camper para el Cabo de Gata, enganches y vehículos importados: proyecto y documentación para la ITV.",
    tasaciones: "Invernaderos, fincas rústicas, cortijos, viviendas de la costa y naves de Campohermoso, para herencias, repartos, Hacienda o juzgado.",
    instalaciones: "Naves agrícolas, almacenes, bombeo solar y suministros eléctricos de fincas, con proyecto y legalización.",
  },
  vicar: {
    peritaciones: "Informes periciales en Vícar por incendios y daños en naves de La Gangosa, invernaderos dañados por el viento, accidentes con maquinaria y reclamaciones al seguro.",
    vehiculos: "Vehículos de trabajo reformados, enganches, camper y coches importados: preparamos el proyecto y los certificados que pide la ITV.",
    tasaciones: "Naves industriales, invernaderos, viviendas de La Gangosa y La Puebla de Vícar, y maquinaria, para herencias, divorcios o reparto entre socios.",
    instalaciones: "Legalización de naves, instalaciones eléctricas y protección contra incendios en los polígonos de Vícar.",
  },
  adra: {
    peritaciones: "Informes periciales en Adra por daños en invernaderos y almacenes, incendios, humedades en viviendas y averías de instalaciones o equipos.",
    vehiculos: "Reformas, enganches, camper y coches importados: vemos el vehículo en Adra y preparamos la documentación para la ITV.",
    tasaciones: "Invernaderos, fincas, viviendas del casco urbano, La Alquería o Puente del Río, y locales, para herencias, divorcios y Hacienda.",
    instalaciones: "Proyectos eléctricos, naves agrícolas, placas solares y protección contra incendios.",
  },
  berja: {
    peritaciones: "Informes periciales en Berja y la Alpujarra por daños en invernaderos, grietas y humedades en viviendas, incendios y desacuerdos con el seguro.",
    vehiculos: "Homologación de 4x4, enganches, camper y coches importados, con el proyecto y los certificados para la ITV.",
    tasaciones: "Fincas, invernaderos, casas de pueblo, cortijos y locales, para herencias, extinción de condominio y Hacienda.",
    instalaciones: "Naves y almacenes agrícolas, instalaciones eléctricas, bombeo y placas solares.",
  },
  "huercal-overa": {
    peritaciones: "Informes periciales en Huércal-Overa para juicio o acuerdo: incendios en naves, accidentes laborales, daños en viviendas y averías de maquinaria.",
    vehiculos: "Coches importados, reformas, enganches y camper de Huércal-Overa y el Levante: proyecto, ficha técnica reducida y documentación para la ITV.",
    tasaciones: "Viviendas, cortijos, fincas, naves y maquinaria, para herencias, divorcios, Hacienda y juzgado.",
    instalaciones: "Legalización de naves, boletines, contra incendios y placas solares en Huércal-Overa y su comarca.",
  },
  "huercal-de-almeria": {
    peritaciones: "Informes periciales en Huércal de Almería por incendios y daños en naves de los polígonos, accidentes de trabajo, humedades en viviendas y reclamaciones al seguro.",
    vehiculos: "Reformas de furgonetas y flotas, enganches, camper y coches importados: vemos el vehículo y preparamos los papeles de la ITV.",
    tasaciones: "Naves, locales, viviendas unifamiliares, maquinaria y flotas, para herencias, divorcios, compraventas y juicios.",
    instalaciones: "Naves de La Cepa, San Silvestre, San Rafael o Alfa: legalización, electricidad y protección contra incendios.",
  },
  vera: {
    peritaciones: "Informes periciales en Vera y Vera Playa por humedades y defectos en apartamentos y comunidades, incendios, averías de instalaciones y desacuerdos con el seguro.",
    vehiculos: "Coches con matrícula extranjera, camper, enganches y reformas: ficha técnica reducida, proyecto y documentación para la ITV.",
    tasaciones: "Apartamentos de Vera Playa, viviendas, locales y fincas, también cuando el dueño o los herederos viven fuera de España.",
    instalaciones: "Climatización, electricidad y contra incendios de locales y hoteles, y legalización de naves.",
  },
  "cuevas-del-almanzora": {
    peritaciones: "Informes periciales en Cuevas del Almanzora, Palomares y Villaricos por daños en explotaciones agrícolas, incendios, humedades y averías de equipos.",
    vehiculos: "Homologación de reformas, enganches, camper y coches importados, con el proyecto y los certificados para la ITV.",
    tasaciones: "Fincas agrícolas, almacenes, cortijos y viviendas de la costa, para herencias, repartos y Hacienda.",
    instalaciones: "Almacenes hortofrutícolas, bombeo solar, naves e instalaciones eléctricas.",
  },
  albox: {
    peritaciones: "Informes periciales en Albox y el Almanzora por incendios en naves y comercios, daños en viviendas, accidentes y averías de maquinaria.",
    vehiculos: "Coches importados y con matrícula extranjera, reformas, enganches y camper: ficha técnica reducida y documentación para la ITV.",
    tasaciones: "Cortijos, viviendas, naves y locales del valle del Almanzora, para herencias, divorcios y Hacienda.",
    instalaciones: "Legalización de naves, instalaciones eléctricas, placas solares y contra incendios.",
  },
};

export function serviciosMunicipio(slug: string, nombre: string): { titulo: string; texto: string; enlaces: Enlace[] }[] {
  const t: Textos = TEXTOS[slug] ?? {
    peritaciones: `Informes periciales en ${nombre} por incendios, accidentes, humedades, averías de instalaciones y desacuerdos con el seguro, para juicio o para negociar.`,
    vehiculos: `Homologación de reformas, enganches, camper y coches importados de ${nombre}, con el proyecto y la documentación para la ITV.`,
    tasaciones: `Viviendas, fincas, naves, locales y vehículos de ${nombre}, para herencias, divorcios, Hacienda o juzgado.`,
    instalaciones: `Naves, instalaciones eléctricas, placas solares y protección contra incendios en ${nombre}, con proyecto y legalización.`,
  };
  return [
    {
      titulo: `Perito en ${nombre}`,
      texto: t.peritaciones,
      enlaces: [
        { href: "/peritaciones-almeria", label: "Peritaciones judiciales" },
        { href: "/perito-incendios-almeria", label: "Perito de incendios" },
        { href: "/perito-seguros-almeria", label: "Perito de seguros" },
      ],
    },
    {
      titulo: `Homologar un vehículo en ${nombre}`,
      texto: t.vehiculos,
      enlaces: [
        { href: "/homologacion-vehiculos-almeria", label: "Homologación de vehículos" },
        { href: "/homologacion-enganche-remolque-almeria", label: "Homologar enganche o bola" },
        { href: "/ficha-tecnica-reducida", label: "Ficha técnica reducida" },
      ],
    },
    {
      titulo: `Tasador en ${nombre}`,
      texto: t.tasaciones,
      enlaces: [
        slug === "el-ejido" || slug === "nijar"
          ? { href: `/tasaciones-${slug}`, label: `Tasaciones en ${nombre}` }
          : { href: "/tasaciones-almeria", label: "Tasaciones periciales" },
        { href: "/tasacion-herencia-divorcio-almeria", label: "Tasación para herencia o divorcio" },
        { href: "/tasacion-vehiculos-almeria", label: "Tasación de vehículos" },
        { href: "/precio-tasacion-almeria", label: "Precio de una tasación" },
        { href: "/certificado-eficiencia-energetica-almeria", label: "Certificado energético" },
      ],
    },
    {
      titulo: `Naves e instalaciones en ${nombre}`,
      texto: t.instalaciones,
      enlaces: [
        { href: "/legalizacion-nave-industrial-almeria", label: "Legalizar una nave" },
        { href: "/legalizacion-placas-solares-almeria", label: "Legalizar placas solares" },
        { href: "/boletin-electrico-almeria", label: "Boletín eléctrico" },
      ],
    },
  ];
}

/** Trámite por tipo de negocio. Literal comprobado: Ley 7/2007 (GICA), arts. 41-45 y Anexo I; Ley 12/2012, arts. 2-4 y anexo. */
export const TRAMITE_POR_NEGOCIO: { negocio: string; tramite: string; enlace: Enlace }[] = [
  { negocio: "Bar, cafetería o restaurante", tramite: "Calificación ambiental, que el Ayuntamiento resuelve antes de que puedas abrir.", enlace: { href: "/licencia-bar-restaurante-almeria", label: "Licencia de bar" } },
  { negocio: "Tienda, peluquería o academia de idiomas", tramite: "Hasta 750 m² de exposición y venta, sin licencia previa: declaración responsable o comunicación previa.", enlace: { href: "/licencia-apertura-local-comercial-almeria", label: "Licencia de local comercial" } },
  { negocio: "Taller de vehículos", tramite: "Calificación ambiental si supera 250 m² construidos; si no, mediante declaración responsable ambiental.", enlace: { href: "/licencia-apertura-taller-almeria", label: "Licencia de taller" } },
  { negocio: "Gimnasio", tramite: "Calificación ambiental con 150 personas o más, o por encima de 500 m² construidos; si no, declaración responsable ambiental.", enlace: { href: "/licencia-apertura-gimnasio-almeria", label: "Licencia de gimnasio" } },
  { negocio: "Discoteca o sala de fiestas", tramite: "Calificación ambiental, con mayor exigencia de aislamiento acústico y evacuación.", enlace: { href: "/licencia-discoteca-pub-almeria", label: "Licencia de discoteca y pub" } },
];
