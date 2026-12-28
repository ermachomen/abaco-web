// Datos de las 10 capitales de provincia donde Abaco Ingeniería tiene
// landings dedicadas. Una capital aparece en varios servicios; el contexto
// local cambia según el servicio para no generar contenido duplicado.

export type Servicio = "licencia-actividad" | "peritaciones" | "tasaciones";

export interface CityData {
  slug: string;              // "madrid"
  nombre: string;            // "Madrid"
  preposicion: "en" | "en";  // "en Madrid"
  comunidad: string;         // "Comunidad de Madrid"
  provincia: string;         // "Madrid"
  ayuntamientoLink?: string; // URL sede electrónica del ayuntamiento (opcional)
  comunidadLink?: string;    // URL portal autonómico
}

/** Las 10 capitales que cubrimos */
export const CITIES: CityData[] = [
  {
    slug: "madrid",
    nombre: "Madrid",
    preposicion: "en",
    comunidad: "Comunidad de Madrid",
    provincia: "Madrid",
    ayuntamientoLink: "https://sede.madrid.es",
    comunidadLink: "https://www.comunidad.madrid",
  },
  {
    slug: "sevilla",
    nombre: "Sevilla",
    preposicion: "en",
    comunidad: "Andalucía",
    provincia: "Sevilla",
    ayuntamientoLink: "https://sede.sevilla.org",
    comunidadLink: "https://www.juntadeandalucia.es",
  },
  {
    slug: "malaga",
    nombre: "Málaga",
    preposicion: "en",
    comunidad: "Andalucía",
    provincia: "Málaga",
    ayuntamientoLink: "https://sede.malaga.eu",
    comunidadLink: "https://www.juntadeandalucia.es",
  },
  {
    slug: "granada",
    nombre: "Granada",
    preposicion: "en",
    comunidad: "Andalucía",
    provincia: "Granada",
    ayuntamientoLink: "https://sede.granada.org",
    comunidadLink: "https://www.juntadeandalucia.es",
  },
  {
    slug: "cordoba",
    nombre: "Córdoba",
    preposicion: "en",
    comunidad: "Andalucía",
    provincia: "Córdoba",
    ayuntamientoLink: "https://sede.cordoba.es",
    comunidadLink: "https://www.juntadeandalucia.es",
  },
  {
    slug: "cadiz",
    nombre: "Cádiz",
    preposicion: "en",
    comunidad: "Andalucía",
    provincia: "Cádiz",
    ayuntamientoLink: "https://sede.cadiz.es",
    comunidadLink: "https://www.juntadeandalucia.es",
  },
  {
    slug: "huelva",
    nombre: "Huelva",
    preposicion: "en",
    comunidad: "Andalucía",
    provincia: "Huelva",
    ayuntamientoLink: "https://sede.huelva.es",
    comunidadLink: "https://www.juntadeandalucia.es",
  },
  {
    slug: "jaen",
    nombre: "Jaén",
    preposicion: "en",
    comunidad: "Andalucía",
    provincia: "Jaén",
    ayuntamientoLink: "https://sede.aytojaen.es",
    comunidadLink: "https://www.juntadeandalucia.es",
  },
  {
    slug: "murcia",
    nombre: "Murcia",
    preposicion: "en",
    comunidad: "Región de Murcia",
    provincia: "Murcia",
    ayuntamientoLink: "https://sede.murcia.es",
    comunidadLink: "https://www.carm.es",
  },
  {
    slug: "almeria",
    nombre: "Almería",
    preposicion: "en",
    comunidad: "Andalucía",
    provincia: "Almería",
    ayuntamientoLink: "https://sede.almeriaciudad.es",
    comunidadLink: "https://www.juntadeandalucia.es",
  },
];

export const SERVICIOS = {
  "licencia-actividad": {
    nombre: "Licencias de Actividad",
    // Usado en title y H1: cubre el clúster de sinónimos con más búsqueda
    nombreSeo: "Licencia de Actividad y Apertura",
    nombreCorto: "Licencia de actividad",
    descripcionCorta: "Proyecto de actividad y tramitación de licencias de apertura, declaraciones responsables y cambios de titularidad para locales, comercios, hostelería e industrias.",
    hubPath: "/licencia-de-actividad",
    pathPrefix: "/licencia-actividad-",
  },
  peritaciones: {
    nombre: "Peritaciones Judiciales",
    nombreSeo: "Perito Ingeniero y Peritaciones Judiciales",
    nombreCorto: "Peritaciones",
    descripcionCorta: "Informes periciales de ingeniería para juzgados, abogados y aseguradoras: incendios, accidentes, instalaciones, maquinaria y patologías constructivas.",
    hubPath: "/peritaciones-judiciales",
    pathPrefix: "/peritaciones-",
  },
  tasaciones: {
    nombre: "Tasaciones Técnicas",
    nombreSeo: "Tasaciones Periciales y Valoraciones",
    nombreCorto: "Tasaciones",
    descripcionCorta: "Valoraciones y tasaciones periciales de inmuebles, naves, maquinaria y vehículos para herencias, divorcios, Hacienda y procedimientos judiciales.",
    hubPath: "/tasaciones",
    pathPrefix: "/tasaciones-",
  },
} as const;

/**
 * Especialidades por servicio. Se renderizan en cada landing de ciudad para
 * dar cuerpo real a la página (el problema antes era que Google usaba el pie
 * de página como snippet por falta de contenido) y para declarar la
 * disciplina concreta, evitando encajar en consultas de otras especialidades.
 * El enlace solo se muestra en Almería, donde existen las páginas hijas.
 */
export const ESPECIALIDADES: Record<
  Servicio,
  { titulo: string; items: { titulo: string; cuerpo: string; href?: string }[] }
> = {
  "licencia-actividad": {
    titulo: "Trámites de licencia que resolvemos",
    items: [
      { titulo: "Proyecto técnico de actividad", cuerpo: "Redacción del proyecto que exige el ayuntamiento cuando la actividad es calificada: distribución, aforo, accesibilidad, instalaciones, protección contra incendios y justificación ambiental.", href: "/proyecto-de-actividad-almeria" },
      { titulo: "Declaración responsable", cuerpo: "Para actividades inocuas o de menor incidencia, la vía más ágil: documentación técnica y certificado que permiten iniciar la actividad desde su presentación, asumiendo el titular la responsabilidad del cumplimiento.", href: "/declaracion-responsable-actividad-almeria" },
      { titulo: "Cambio de titularidad", cuerpo: "Si traspasas o adquieres un negocio que ya tiene licencia, el cambio de titularidad es el trámite correcto, siempre que la actividad y el local no se modifiquen. Comprobamos antes que la licencia existente es válida.", href: "/cambio-titularidad-licencia-actividad-almeria" },
      { titulo: "Bares, restaurantes y hostelería", cuerpo: "Cocina y salida de humos, aforo, aseos, accesibilidad, insonorización y veladores. Es el sector con más requerimientos municipales, y donde revisar el local antes de firmar el alquiler ahorra disgustos.", href: "/licencia-bar-restaurante-almeria" },
      { titulo: "Peluquería, estética, tienda, gimnasio, academia u oficina", cuerpo: "Qué se pide para cada tipo de negocio y qué revisar en el local antes de firmar el alquiler.", href: "/licencia-apertura-negocios-almeria" },
      { titulo: "Clínicas, consultas y centros sanitarios", cuerpo: "Licencia municipal del local y coordinación con la autorización sanitaria de la Junta de Andalucía.", href: "/licencia-apertura-clinica-almeria" },
      { titulo: "Talleres mecánicos, chapa y pintura", cuerpo: "Licencia del taller, residuos, ventilación e instalación eléctrica de fuerza.", href: "/licencia-apertura-taller-almeria" },
      { titulo: "Discotecas, pubs y ocio nocturno", cuerpo: "Actividad recreativa con exigencias muy superiores: aislamiento acústico, limitador-registrador, evacuación dimensionada al aforo y horarios. Nada que ver con tramitar un bar sin música.", href: "/licencia-discoteca-pub-almeria" },
      { titulo: "Comercio, talleres, clínicas y oficinas", cuerpo: "Tiendas, supermercados, talleres mecánicos, centros de estética, clínicas, gimnasios y oficinas. Cada uso arrastra su normativa sectorial además de la licencia, y conviene identificarla desde el principio." },
    ],
  },
  peritaciones: {
    titulo: "Qué peritamos",
    items: [
      { titulo: "Incendios y explosiones", cuerpo: "Determinación de causa y origen en incendios de local, nave e instalación, con especial peso de los de origen eléctrico. El informe identifica el foco, descarta hipótesis y sirve para reclamar a la aseguradora o depurar responsabilidad.", href: "/perito-incendios-almeria" },
      { titulo: "Accidentes laborales y de maquinaria", cuerpo: "Reconstrucción técnica de atrapamientos, contactos eléctricos, caídas por fallo de un medio auxiliar y accidentes con equipos de trabajo. Analizamos protecciones, marcado, mantenimiento y formación para establecer la causa.", href: "/perito-accidentes-almeria" },
      { titulo: "Instalaciones y cumplimiento reglamentario", cuerpo: "Peritaje de instalaciones eléctricas, térmicas, frigoríficas y de protección contra incendios: si lo ejecutado cumple la reglamentación que le era aplicable y si la documentación de legalización y mantenimiento existe y es correcta." },
      { titulo: "Humedades, grietas y vicios ocultos", cuerpo: "Patologías constructivas en vivienda, comunidad de propietarios y obra nueva: origen de la humedad o la fisura, responsabilidad del promotor, constructor o mantenedor, y valoración del coste de reparación.", href: "/perito-humedades-vicios-ocultos-almeria" },
      { titulo: "Siniestros y contraperitaje de seguros", cuerpo: "Cuando la aseguradora rechaza el siniestro o lo valora a la baja, actuamos como perito de parte del asegurado y participamos en el procedimiento de designación de tercer perito previsto en la Ley de Contrato de Seguro.", href: "/perito-seguros-almeria" },
      { titulo: "Maquinaria, vehículos y daños industriales", cuerpo: "Averías y fallos de maquinaria, defectos de fabricación o montaje, daños en equipos productivos y reformas de vehículos. Cuantificamos el daño y determinamos si hubo defecto, mal uso o falta de mantenimiento.", href: "/perito-ingeniero-industrial-almeria" },
    ],
  },
  tasaciones: {
    titulo: "Qué valoramos",
    items: [
      { titulo: "Herencias, divorcios y extinción de condominio", cuerpo: "Valoración de inmuebles y bienes para repartir con criterio técnico, con un informe que las partes y el notario puedan aceptar o que sostenga tu posición si el reparto acaba en el juzgado.", href: "/tasacion-herencia-divorcio-almeria" },
      { titulo: "Tasación pericial contradictoria", cuerpo: "Cuando Hacienda o la administración autonómica notifica una comprobación de valores y no estás de acuerdo, la tasación pericial contradictoria es la vía para oponer una valoración técnica propia.", href: "/tasacion-pericial-contradictoria-almeria" },
      { titulo: "Naves, locales y terrenos", cuerpo: "Valoración de nave industrial, local comercial, solar y finca atendiendo al estado de conservación, las instalaciones, la situación urbanística y el mercado real de la zona, no a una media estadística.", href: "/tasacion-nave-industrial-almeria" },
      { titulo: "Invernaderos y fincas rústicas", cuerpo: "Estructura, cubierta, riego y enarenado del invernadero, cultivos y construcciones de la finca, y valoración de daños por temporal o granizo para reclamar a la aseguradora.", href: "/tasacion-agricola-almeria" },
      { titulo: "Maquinaria industrial y agrícola", cuerpo: "Líneas de producción, equipos, tractores y maquinaria autopropulsada, unidad por unidad: identificación, horas o kilómetros, estado y valor, para inventario, compraventa, aportación a sociedad o seguro.", href: "/tasacion-maquinaria-industrial-almeria" },
      { titulo: "Vehículos, flotas y clásicos", cuerpo: "Valor venal y valor de mercado real, discrepancia con la aseguradora en siniestro total, reparto en herencia y valoración de vehículos históricos, que no siguen una tabla de depreciación estándar.", href: "/tasacion-vehiculos-almeria" },
      { titulo: "Valoraciones para procedimiento judicial", cuerpo: "Informes redactados para ser aportados como prueba y defendidos en sala, con la metodología explicitada y los comparables documentados, de forma que resistan la contradicción de la otra parte." },
    ],
  },
};

/**
 * Enlaces locales adicionales por ciudad y servicio (silo local).
 * Se muestran en la landing de esa ciudad para reforzar el linkado interno
 * hacia las páginas long-tail ya existentes.
 */
export const CITY_EXTRA_LINKS: Partial<Record<Servicio, Record<string, { label: string; href: string }[]>>> = {
  peritaciones: {
    almeria: [
      { label: "Peritaciones judiciales: cómo trabajamos y qué dice la ley", href: "/peritaciones-judiciales" },
      { label: "Perito judicial en Almería", href: "/perito-judicial-almeria" },
      { label: "Peritaciones judiciales en Granada", href: "/peritaciones-granada" },
      { label: "Peritaciones judiciales en Málaga", href: "/peritaciones-malaga" },
    ],
    granada: [
      {
        "label": "Peritaciones judiciales: cómo trabajamos y qué dice la ley",
        "href": "/peritaciones-judiciales"
      },
      {
        "label": "Perito judicial en Almería",
        "href": "/perito-judicial-almeria"
      },
      {
        "label": "Peritaciones judiciales en Málaga",
        "href": "/peritaciones-malaga"
      },
      {
        "label": "Tasaciones periciales en Granada",
        "href": "/tasaciones-granada"
      }
    ],
    malaga: [
      {
        "label": "Peritaciones judiciales: cómo trabajamos y qué dice la ley",
        "href": "/peritaciones-judiciales"
      },
      {
        "label": "Peritaciones judiciales en Granada",
        "href": "/peritaciones-granada"
      },
      {
        "label": "Perito judicial en Almería",
        "href": "/perito-judicial-almeria"
      },
      {
        "label": "Tasaciones periciales en Málaga",
        "href": "/tasaciones-malaga"
      }
    ],
  },
  tasaciones: {
    almeria: [
      { label: "Tasación inmobiliaria en Almería: viviendas, pisos y locales", href: "/tasacion-inmobiliaria-almeria" },
      { label: "Tasación de vehículos en Almería", href: "/tasacion-vehiculos-almeria" },
      { label: "Tasación de maquinaria industrial", href: "/tasacion-maquinaria-industrial-almeria" },
      { label: "Tasación de invernaderos, fincas rústicas y maquinaria agrícola", href: "/tasacion-agricola-almeria" },
      { label: "Tasación de nave industrial, local y terreno", href: "/tasacion-nave-industrial-almeria" },
      { label: "Tasaciones en El Ejido", href: "/tasaciones-el-ejido" },
      { label: "Tasaciones en Níjar", href: "/tasaciones-nijar" },
      { label: "Perito de daños en invernaderos", href: "/perito-danos-invernadero-almeria" },
      { label: "Tasación para herencias y divorcios", href: "/tasacion-herencia-divorcio-almeria" },
      { label: "Tasación pericial contradictoria", href: "/tasacion-pericial-contradictoria-almeria" },
      { label: "Cuánto cuesta una tasación en Almería", href: "/precio-tasacion-almeria" },
    ],
    granada: [
      { label: "Perito judicial en Granada: informes periciales", href: "/peritaciones-granada" },
      { label: "Licencia de apertura en Granada", href: "/licencia-actividad-granada" },
      { label: "Homologación de vehículos en Granada", href: "/homologacion-vehiculos-granada" },
      { label: "Tasaciones en Almería", href: "/tasaciones-almeria" },
    ],
    malaga: [
      { label: "Perito judicial en Málaga: informes periciales", href: "/peritaciones-malaga" },
      { label: "Licencia de apertura en Málaga y Costa del Sol", href: "/licencia-actividad-malaga" },
      { label: "Homologación de vehículos en Málaga", href: "/homologacion-vehiculos-malaga" },
      { label: "Ficha técnica reducida en Málaga", href: "/ficha-tecnica-reducida-malaga" },
    ],
  },
  "licencia-actividad": {
    almeria: [
      { label: "Licencia de bar y restaurante en Almería", href: "/licencia-bar-restaurante-almeria" },
      { label: "Licencia de apertura por tipo de negocio en Almería", href: "/licencia-apertura-negocios-almeria" },
      { label: "Licencia de apertura de clínica en Almería", href: "/licencia-apertura-clinica-almeria" },
      { label: "Licencia de apertura de taller en Almería", href: "/licencia-apertura-taller-almeria" },
      { label: "Licencia de apertura de local comercial o tienda en Almería", href: "/licencia-apertura-local-comercial-almeria" },
      { label: "Licencia de apertura de gimnasio en Almería", href: "/licencia-apertura-gimnasio-almeria" },
      { label: "Licencia de apertura de peluquería o centro de estética", href: "/licencia-apertura-peluqueria-almeria" },
      { label: "Licencia de apertura de academia en Almería", href: "/licencia-apertura-academia-almeria" },
      { label: "Licencia de apertura de oficina o despacho en Almería", href: "/licencia-apertura-oficina-almeria" },
      { label: "Calificación ambiental en Almería", href: "/calificacion-ambiental-almeria" },
      { label: "Licencia de discoteca y pub en Almería", href: "/licencia-discoteca-pub-almeria" },
      { label: "Declaración responsable de actividad en Almería", href: "/declaracion-responsable-actividad-almeria" },
      { label: "Proyecto de actividad en Almería", href: "/proyecto-de-actividad-almeria" },
      { label: "Cambio de titularidad de la licencia en Almería", href: "/cambio-titularidad-licencia-actividad-almeria" },
      { label: "Cuánto cuesta una licencia de actividad en Almería", href: "/precio-licencia-actividad-almeria" },
      { label: "Licencia de actividad en Huércal de Almería", href: "/licencia-actividad-huercal-de-almeria" },
      { label: "Licencia de actividad en Níjar", href: "/licencia-actividad-nijar" },
      { label: "Licencia de actividad en Roquetas de Mar", href: "/licencia-actividad-roquetas-de-mar" },
      { label: "Licencia de actividad en El Ejido", href: "/licencia-actividad-el-ejido" },
      { label: "Licencia de actividad en Vícar", href: "/licencia-actividad-vicar" },
      { label: "Guía gratuita: checklist de licencia de actividad", href: "/guia-licencia-actividad" },
    ],
    malaga: [
      { label: "Licencia de apertura de bar o restaurante en Málaga", href: "/licencia-bar-restaurante-malaga" },
      { label: "Licencia de apertura en Vélez-Málaga y la Axarquía", href: "/licencia-actividad-velez-malaga" },
      { label: "Cuánto cuesta una licencia de actividad en Málaga", href: "/precio-licencia-actividad-malaga" },
      { label: "Peritaciones en Málaga", href: "/peritaciones-malaga" },
      { label: "Tasaciones en Málaga", href: "/tasaciones-malaga" },
      { label: "Homologación de vehículos en Málaga", href: "/homologacion-vehiculos-malaga" },
    ],
    granada: [
      { label: "Licencia de apertura de bar o restaurante en Granada", href: "/licencia-bar-restaurante-granada" },
      { label: "Cuánto cuesta una licencia de actividad en Granada", href: "/precio-licencia-actividad-granada" },
      { label: "Peritaciones en Granada", href: "/peritaciones-granada" },
      { label: "Tasaciones en Granada", href: "/tasaciones-granada" },
      { label: "Homologación de vehículos en Granada", href: "/homologacion-vehiculos-granada" },
      { label: "Homologar camper en Granada", href: "/homologacion-camper-granada" },
    ],
  },
};

/** Título, H1 y descripción propios de una ciudad cuando la fórmula genérica no encaja con la búsqueda real. */
export const CITY_SEO_OVERRIDES: Partial<Record<Servicio, Record<string, { titulo: string; h1: string; descripcion: string }>>> = {
  "licencia-actividad": {
    almeria: {
      titulo: "Licencia de Apertura y Actividad en Almería · Proyecto Técnico",
      h1: "Licencia de Actividad y Apertura en Almería",
      descripcion: "Licencia de apertura en Almería: declaración responsable, calificación ambiental y proyecto de actividad según la ordenanza municipal. Ingeniero colegiado.",
    },
    granada: {
      titulo: "Licencia de Apertura en Granada · Proyecto de Actividad",
      h1: "Licencia de Apertura y Actividad en Granada",
      descripcion: "Licencia de apertura en Granada y provincia: proyecto de actividad, declaración responsable y calificación ambiental para bares, tiendas y talleres.",
    },
    malaga: {
      titulo: "Licencia de Apertura en Málaga y Costa del Sol · Proyecto",
      h1: "Licencia de Apertura y Actividad en Málaga y la Costa del Sol",
      descripcion: "Licencia de apertura en Málaga, Marbella, Fuengirola y Costa del Sol: proyecto de actividad y tramitación para bares, tiendas, clínicas y talleres.",
    },
  },
  peritaciones: {
    almeria: {
      "titulo": "Perito en Almería · Peritaciones Judiciales e Informes",
      "h1": "Perito en Almería: peritaciones judiciales e informes periciales",
      "descripcion": "Empresa de peritaciones con servicio en Almería: perito judicial y de parte, informes de ingeniería para juicio, seguros y reclamaciones. Colegiado 1983."
    },
    granada: {
      "titulo": "Perito Judicial en Granada · Informes Periciales Ingeniería",
      "h1": "Perito judicial en Granada: informes periciales de ingeniería",
      "descripcion": "Empresa de peritaciones con servicio en Granada: perito judicial, informes de accidentes, incendios, instalaciones y daños. Ratificación en juicio."
    },
    malaga: {
      "titulo": "Perito Judicial en Málaga · Informes Periciales Ingeniería",
      "h1": "Perito judicial en Málaga: informes periciales de ingeniería",
      "descripcion": "Empresa de peritaciones con servicio en Málaga y Costa del Sol: perito judicial, informes de accidentes, instalaciones, incendios y daños."
    },
  },
  tasaciones: {
    almeria: {
      titulo: "Tasador en Almería · Tasación de Viviendas, Naves y Fincas",
      h1: "Tasador y tasaciones periciales en Almería",
      descripcion: "Tasador en Almería: viviendas, locales, naves, fincas y vehículos para herencias, divorcios, Hacienda y juzgado. Presupuesto cerrado y respuesta en 24 h.",
    },
    granada: {
      titulo: "Tasador en Granada · Tasación de Viviendas, Fincas y Naves",
      h1: "Tasador y tasaciones periciales en Granada",
      descripcion: "Tasador en Granada: viviendas, locales, fincas, naves y maquinaria para herencias, divorcios, Hacienda y juzgado. Informe firmado y presupuesto cerrado.",
    },
    malaga: {
      titulo: "Tasador en Málaga · Tasación de Viviendas y Terrenos",
      h1: "Tasador y tasaciones periciales en Málaga y la Costa del Sol",
      descripcion: "Tasador en Málaga, Marbella, Mijas, Benalmádena y Torremolinos: viviendas, terrenos y locales para herencias, divorcios, Hacienda y valoraciones judiciales.",
    },
  },
};

/** Sección propia de una landing cuando la plantilla común no basta para responder a la búsqueda real. */
export const CITY_EXTRA_SECTION: Partial<Record<Servicio, Record<string, { titulo: string; parrafos: string[]; casosTitulo: string; casos: string[] }>>> = {
  "licencia-actividad": {
    almeria: {
      titulo: "Técnico para la licencia de apertura en Almería: qué hace el ingeniero",
      parrafos: [
        "Abrir un local en Almería exige, en la mayoría de los casos, documentación técnica firmada por un técnico competente. En Abaco Ingeniería la firma un ingeniero técnico industrial colegiado desde 1983: redactamos el proyecto de actividad o la memoria técnica, dirigimos la adecuación del local, firmamos el certificado final y presentamos el expediente en la sede electrónica del Ayuntamiento.",
        "Antes de que firmes el alquiler vemos el local contigo. Comprobamos si la actividad cabe en él y qué habría que adaptar: salida de humos, ventilación, aislamiento acústico, accesibilidad, protección contra incendios e instalación eléctrica. Que el trámite sea una declaración responsable o una licencia depende de la actividad; lo determinamos al estudiar tu caso y te damos un presupuesto cerrado antes de empezar.",
      ],
      casosTitulo: "Qué te pediremos para preparar el proyecto de actividad",
      casos: [
        "La actividad que quieres abrir y si llevará cocina, música o maquinaria.",
        "La dirección del local o su referencia catastral, y la superficie aproximada.",
        "Los planos del local, si los tienes; si no, los levantamos nosotros.",
        "El contrato de alquiler o las escrituras, o los datos del propietario si aún no has firmado.",
        "La licencia o la declaración responsable anterior del local, si la hubo.",
        "Los boletines o certificados de las instalaciones que ya existan: electricidad, climatización o gas.",
      ],
    },
    granada: {
      titulo: "Ingeniero para tu licencia de apertura en Granada",
      parrafos: [
        "Si vas a abrir un bar en Pedro Antonio, una tienda en Recogidas o un taller en un polígono del área metropolitana, el primer paso es el mismo: saber si el local sirve para esa actividad. Lo visitamos, revisamos planos e instalaciones y te decimos qué habría que cambiar antes de que firmes el alquiler.",
        "Después redactamos el proyecto de actividad, seguimos la obra si la hay, firmamos el certificado final y presentamos el expediente por la sede electrónica. Trabajamos en Granada capital y en Armilla, Maracena, Albolote, Las Gabias, La Zubia, Motril, Almuñécar, Loja, Baza y Guadix. El proyecto lo firma un ingeniero técnico industrial colegiado desde 1983.",
      ],
      casosTitulo: "Negocios para los que nos llaman en la provincia",
      casos: [
        "Bares, cafeterías y restaurantes, con salida de humos y aislamiento acústico.",
        "Tiendas, peluquerías, academias y clínicas en locales de barrio.",
        "Talleres mecánicos, carpinterías y almacenes en polígonos.",
        "Traspasos de negocios: comprobar si la licencia que hay sirve y cambiar el titular.",
        "Locales que llevan tiempo cerrados o que nunca tuvieron los papeles completos.",
      ],
    },
    malaga: {
      titulo: "Ingeniero para tu licencia de apertura en Málaga y la Costa del Sol",
      parrafos: [
        "En la costa el tiempo cuesta dinero: cada mes con el local cerrado es un mes de alquiler sin ingresos. Por eso empezamos por lo que más retrasa una apertura, que suele ser la salida de humos, el ruido, los aseos accesibles y la calificación ambiental, y lo resolvemos antes de dibujar el resto.",
        "Redactamos el proyecto de actividad, seguimos la adecuación del local y presentamos el expediente por la sede electrónica de cada ayuntamiento. Vamos a ver locales en Málaga capital, Torremolinos, Benalmádena, Fuengirola, Mijas, Marbella, Estepona, Vélez-Málaga, Rincón de la Victoria, Alhaurín de la Torre y Antequera.",
      ],
      casosTitulo: "Negocios para los que nos llaman en la provincia",
      casos: [
        "Bares, restaurantes y cafeterías, con cocina o sin ella.",
        "Clínicas, centros de estética, gimnasios y estudios.",
        "Tiendas y supermercados de barrio.",
        "Talleres, lavaderos y naves en los polígonos de Málaga y el Guadalhorce.",
        "Traspasos en los que el nuevo titular quiere saber si la licencia anterior sirve.",
      ],
    },
  },
  peritaciones: {
    almeria: {
      titulo: "Perito judicial en Almería para asuntos de ingeniería",
      parrafos: [
        "Cuando el litigio gira sobre una instalación eléctrica, una máquina, una nave o el origen de un incendio, el perito judicial que te hace falta es un ingeniero. En Abaco Ingeniería el informe lo firma un ingeniero técnico industrial colegiado desde 1983, y tratas directamente con quien inspecciona, redacta el dictamen y lo defiende ante el juzgado.",
        "Actuamos de dos formas. Como perito de parte, elaboramos el informe que aporta tu abogado. Como perito de designación judicial, aceptamos el nombramiento del juzgado y emitimos un dictamen imparcial. En ambos casos comparecemos a ratificar el informe en sala, y la inspección y la vista son presenciales en Almería y su provincia.",
        "También trabajamos como perito de seguros de parte. Si la aseguradora te ofrece menos de lo que vale el daño, o rechaza el siniestro, hacemos un informe pericial propio que valora los daños y su causa, para que reclames con datos. Y como perito de vehículos, valoramos el coche en un siniestro total, en una herencia o cuando discutes su valor venal.",
      ],
      casosTitulo: "Encargos habituales en la provincia",
      casos: [
        "Incendio en un almacén hortofrutícola o una nave: causa, origen y responsabilidad.",
        "Daños por temporal en invernaderos y plantas de manipulado.",
        "Accidente laboral con maquinaria o equipos de trabajo.",
        "Instalación eléctrica, térmica o frigorífica que falla o no cumple su reglamento.",
        "Discrepancia con la aseguradora sobre la causa o la cuantía del daño.",
        "Valoración de un vehículo declarado siniestro total por el seguro.",
        "Informe pericial de humedades, filtraciones o defectos ocultos en una vivienda o un local.",
      ],
    },
    granada: {
      "titulo": "Cuándo te hace falta un perito ingeniero en Granada",
      "parrafos": [
        "Si lo que se discute es cómo funciona, por qué falló o cuánto cuesta reparar una instalación, una máquina o un equipo, el informe lo tiene que firmar un técnico con la titulación de esa materia. En Abaco Ingeniería lo firma un ingeniero técnico industrial colegiado desde 1983.",
        "Trabajamos como perito de parte, para el informe que aporta tu abogado, y como perito designado por el juzgado. También revisamos el informe de la otra parte: miramos si el método y los datos sostienen lo que concluye, y preparamos con tu abogado las preguntas para la vista.",
        "Muchos asuntos no llegan a juicio. Un informe claro, con las causas y el coste de la reparación, suele servir para cerrar antes un acuerdo con el proveedor, la constructora o el seguro."
      ],
      "casosTitulo": "Asuntos que atendemos en la provincia",
      "casos": [
        "Instalaciones que no cumplen lo contratado o su reglamento, y lo que costaría corregirlas.",
        "Obras facturadas y no ejecutadas, o ejecutadas a medias: qué se hizo y cuánto vale.",
        "Accidentes con máquinas o equipos de trabajo.",
        "Incendios en locales, naves y viviendas: origen, causa y daños.",
        "Averías de maquinaria y equipos de frío o climatización en hostelería.",
        "Desacuerdos con la aseguradora sobre la causa o el importe del daño."
      ]
    },
    malaga: {
      "titulo": "Informes periciales en Málaga para abogados, empresas y particulares",
      "parrafos": [
        "Un accidente en una obra, una instalación de climatización que nunca ha funcionado, un incendio en un local o una factura que no corresponde a lo ejecutado tienen algo en común: alguien tiene que explicarle al tribunal qué pasó, con datos. Ese es el trabajo del perito ingeniero.",
        "El informe lo firma un ingeniero técnico industrial colegiado desde 1983, que es quien inspecciona y quien contesta a las preguntas en la vista. Si te lo ha pedido un despacho, hablamos directamente con él para ajustar el alcance a lo que se discute en el pleito.",
        "Antes de encargar el informe hacemos un estudio de la documentación. Así sabes qué se puede sostener técnicamente y qué no, cuánto costará y si llegamos a la fecha del juzgado."
      ],
      "casosTitulo": "Asuntos que atendemos en la provincia",
      "casos": [
        "Accidentes laborales con plataformas, elevadores, cables, máquinas o herramientas.",
        "Instalaciones de hoteles, restaurantes y comunidades: climatización, electricidad, agua y gas.",
        "Incendios y daños por agua en viviendas, locales y garajes.",
        "Defectos en reformas y en instalaciones de vivienda nueva.",
        "Contraperitaje frente al informe de la otra parte o de la aseguradora.",
        "Valoración de trabajos, equipos y daños en conflictos entre empresas."
      ]
    },
  },
  tasaciones: {
    almeria: {
      titulo: "Tasador en Almería para herencias, divorcios, Hacienda y juzgado",
      parrafos: [
        "Si buscas un tasador en Almería porque hay que repartir una herencia, liquidar un divorcio, responder a una comprobación de valores o aportar una prueba en un juicio, necesitas un informe que explique cómo se ha llegado al valor. Inspeccionamos el bien, documentamos los comparables y firma un ingeniero técnico colegiado desde 1983, que también puede defender el informe en sala como perito tasador.",
        "Nuestras tasaciones son periciales, no hipotecarias: Abaco no es una sociedad de tasación homologada por el Banco de España, así que no emitimos tasaciones para solicitar un préstamo. Te damos presupuesto cerrado antes de empezar.",
      ],
      casosTitulo: "Bienes que tasamos con más frecuencia en la provincia",
      casos: [
        "Viviendas y locales en Almería capital, Roquetas, Aguadulce, Mojácar y Vera.",
        "Naves industriales, almacenes hortofrutícolas y plantas de manipulado.",
        "Invernaderos y fincas rústicas en el Poniente y el Campo de Níjar.",
        "Maquinaria industrial y agrícola, unidad por unidad.",
        "Vehículos, flotas y clásicos.",
      ],
    },
    granada: {
      titulo: "Perito tasador en Granada: cuándo te sirve nuestro informe",
      parrafos: [
        "Una tasación hace falta cuando hay que ponerse de acuerdo en un valor o demostrarlo: repartir una herencia, liquidar un divorcio, comprar la parte de un hermano, contestar a Hacienda o aportar una prueba en un juicio. Visitamos el inmueble o la finca, buscamos comparables de la zona y explicamos en el informe cómo se llega a la cifra.",
        "Son tasaciones periciales, no hipotecarias: no sirven para pedir un préstamo, porque Abaco no es una sociedad de tasación homologada por el Banco de España. Si el asunto acaba en el juzgado, el mismo técnico que firma el informe va a explicarlo.",
      ],
      casosTitulo: "Bienes que tasamos en la provincia",
      casos: [
        "Pisos y casas en Granada capital, el cinturón, la Costa Tropical y el Altiplano.",
        "Casas en el Albaicín o el Realejo, donde la protección del edificio influye en el valor.",
        "Fincas de olivar, almendro y regadío, cortijos y construcciones agrícolas.",
        "Naves, locales y maquinaria de empresas.",
        "Vehículos, flotas y clásicos.",
      ],
    },
    malaga: {
      titulo: "Valoraciones judiciales y tasaciones en Málaga, Marbella, Mijas y Torremolinos",
      parrafos: [
        "Si un juzgado, un notario o Hacienda te pide el valor de un inmueble, necesitas un informe que aguante preguntas. Visitamos el bien, documentamos su estado, comparamos con ventas y ofertas de la misma zona y lo dejamos por escrito, con el cálculo a la vista. Si hay juicio, vamos a explicarlo.",
        "Hacemos valoraciones judiciales en Torremolinos, Benalmádena, Mijas, Fuengirola, Marbella, Estepona, Vélez-Málaga y el resto de la provincia. También tasamos terrenos, con su situación urbanística y sus accesos, sin que tengas que firmar una exclusiva con nadie. No hacemos tasaciones hipotecarias: Abaco no es una sociedad de tasación homologada por el Banco de España.",
      ],
      casosTitulo: "Encargos habituales en la provincia",
      casos: [
        "Herencias con viviendas en la costa, también con herederos que viven fuera de España.",
        "Divorcios y extinción de condominio: cuánto vale la parte de cada uno.",
        "Terrenos y parcelas, urbanos y rústicos.",
        "Locales, naves, instalaciones y maquinaria de negocios.",
        "Desacuerdos con el valor que ha fijado Hacienda.",
      ],
    },
  },
};

/** Guía normativa de una landing, redactada sobre el texto oficial de cada norma (ver «fuentes»). */
/** Tabla «qué perito necesitas» de la provincia: asunto, qué contesta el informe y página donde se amplía. */
export const CITY_MATERIAS: Partial<Record<string, {
  titulo: string;
  intro: string;
  filas: { asunto: string; contesta: string; href?: string; label?: string }[];
  fuera: string;
}>> = {
  almeria: {
    titulo: "¿Qué perito necesitas en Almería?",
    intro: "Depende del asunto. Estos son los que peritamos nosotros, para juicio, para reclamar al seguro o para llegar a un acuerdo.",
    filas: [
      { asunto: "Incendio en una vivienda, un local o una nave", contesta: "Dónde empezó, por qué, y cuánto valen los daños.", href: "/perito-incendios-almeria", label: "Perito de incendios" },
      { asunto: "Accidente laboral o con una máquina", contesta: "Qué falló y si el equipo cumplía lo que se le exigía.", href: "/perito-accidentes-almeria", label: "Perito de accidentes" },
      { asunto: "Coche, moto, furgoneta o camión", contesta: "Valor real, siniestro total, daños, averías y fallos mecánicos.", href: "/perito-vehiculos-almeria", label: "Perito de vehículos" },
      { asunto: "El seguro rechaza el siniestro o paga de menos", contesta: "Causa y valoración propias para discutir las de la compañía.", href: "/perito-seguros-almeria", label: "Perito de seguros" },
      { asunto: "Humedades, grietas u obra mal ejecutada", contesta: "De dónde viene el daño y cuánto cuesta repararlo, en vivienda, local o comunidad de propietarios.", href: "/perito-humedades-vicios-ocultos-almeria", label: "Perito de humedades y vicios ocultos" },
      { asunto: "Instalación o maquinaria que falla", contesta: "Si está bien ejecutada, si cumple su reglamento y si el fallo es de fábrica, de montaje o de mantenimiento.", href: "/perito-ingeniero-industrial-almeria", label: "Perito ingeniero industrial" },
      { asunto: "Invernadero o almacén dañado por un temporal", contesta: "Qué ha causado el viento, el granizo o el agua, y cuánto cuesta reponerlo.", href: "/perito-danos-invernadero-almeria", label: "Perito de invernaderos" },
      { asunto: "Valor de un inmueble, una nave o maquinaria", contesta: "Cuánto vale para una herencia, un divorcio, un reparto entre socios o un juicio.", href: "/tasaciones-almeria", label: "Perito tasador" },
    ],
    fuera: "No peritamos lesiones (perito médico), firmas y documentos (calígrafo), móviles y correos electrónicos (informático) ni cuentas de empresa (economista). Si tu asunto es de otra materia, te lo decimos en la primera llamada.",
  },
  granada: {
    titulo: "¿Qué perito necesitas en Granada?",
    intro: "Busca tu asunto en la tabla. Son los que peritamos nosotros en Granada capital y en toda la provincia, para juicio, para el seguro o para negociar.",
    filas: [
      { asunto: "Obra mal hecha, sin terminar o cobrada de más", contesta: "Qué se ejecutó, qué falta y cuánto cuesta corregirlo. Es lo que se suele llamar peritación de obras." },
      { asunto: "Comunidad de propietarios", contesta: "Humedades, filtraciones, garajes e instalaciones comunes: causa, reparación y presupuesto." },
      { asunto: "Incendio en una vivienda, un local o una nave", contesta: "Dónde empezó, por qué, y cuánto valen los daños." },
      { asunto: "El seguro rechaza el siniestro o paga de menos", contesta: "Causa y valoración propias para discutir las de la compañía." },
      { asunto: "Accidente de trabajo o con una máquina", contesta: "Qué falló, qué medidas de seguridad faltaban y si el equipo cumplía lo exigible." },
      { asunto: "Instalación, maquinaria o equipo industrial", contesta: "Si está bien montado, si cumple su reglamento y de quién es el fallo." },
      { asunto: "Coche, moto, furgoneta o camión", contesta: "Valor real, siniestro total, averías y reparaciones mal hechas.", href: "/homologacion-vehiculos-granada", label: "Vehículos en Granada" },
      { asunto: "Valor de una vivienda, una finca o una nave", contesta: "Cuánto vale para una herencia, un divorcio o un juicio.", href: "/tasaciones-granada", label: "Tasador en Granada" },
    ],
    fuera: "No peritamos firmas ni documentos (perito calígrafo), lesiones (médico), ordenadores y móviles (informático) ni contabilidad (economista). Si tu asunto es de otra materia, te lo decimos en la primera llamada.",
  },
  malaga: {
    titulo: "¿Qué perito necesitas en Málaga?",
    intro: "Depende de lo que haya que demostrar. Estos son los asuntos que peritamos en Málaga capital, la Costa del Sol, la Axarquía y el interior.",
    filas: [
      { asunto: "Daños o defectos en una vivienda", contesta: "Humedades, grietas y reformas mal ejecutadas: de dónde viene el daño y cuánto cuesta repararlo." },
      { asunto: "Obra o reforma que no se ajusta a lo contratado", contesta: "Qué se ha hecho, qué falta y qué valor tiene, partida por partida." },
      { asunto: "Accidente laboral", contesta: "Cómo ocurrió, qué falló en la máquina, el andamio o la instalación y qué protección faltaba." },
      { asunto: "Accidente de tráfico o avería de un vehículo", contesta: "Compatibilidad de los daños, valor del vehículo y origen de la avería.", href: "/homologacion-vehiculos-malaga", label: "Vehículos en Málaga" },
      { asunto: "Comunidad de propietarios", contesta: "Filtraciones, garajes, piscinas y climatización común: causa y coste de la reparación." },
      { asunto: "Incendio o daños por agua", contesta: "Origen, causa y valoración para reclamar al seguro o al responsable." },
      { asunto: "Instalaciones de hoteles y restaurantes", contesta: "Si la climatización, la cocina o la electricidad están bien ejecutadas y cumplen su reglamento." },
      { asunto: "Valor de un inmueble o un terreno", contesta: "Cuánto vale para una herencia, un divorcio, un reparto o un juicio.", href: "/tasaciones-malaga", label: "Tasador en Málaga" },
    ],
    fuera: "No peritamos lesiones (perito médico), firmas y documentos (calígrafo), móviles y correos electrónicos (informático), sueldos ni cuentas (economista). Si tu asunto es de otra materia, te lo decimos en la primera llamada.",
  },
};

export const CITY_GUIA: Partial<Record<Servicio, Record<string, {
  titulo: string;
  intro: string;
  bloques: { titulo: string; parrafos: string[]; lista?: string[] }[];
  fuentes: string[];
}>>> = {
  peritaciones: {
    "almeria": {
      "titulo": "Encargar un informe pericial en Almería, paso a paso",
      "intro": "Lo que conviene saber antes de llamar a un perito si tu asunto se va a ver en los juzgados de la provincia de Almería.",
      "bloques": [
        {
          "titulo": "Dónde se ve el asunto",
          "parrafos": [
            "La provincia tiene ocho partidos judiciales. Vamos a inspeccionar y a ratificar a todos ellos."
          ],
          "lista": [
            "Capital y Poniente: Almería, Roquetas de Mar, El Ejido y Berja.",
            "Levante: Vera y Huércal-Overa.",
            "Interior y norte: Purchena y Vélez-Rubio."
          ]
        },
        {
          "titulo": "Qué hacer en las primeras horas",
          "parrafos": [
            "En un incendio, un temporal o un accidente, lo que se pierde los primeros días no se recupera. Fotografía todo con fecha, guarda las piezas rotas y no repares ni retires nada que no sea peligroso. Si hay que actuar por seguridad, haz antes fotos generales y de detalle y apunta quién estaba presente.",
            "En invernaderos y almacenes el tiempo corre todavía más, porque la campaña obliga a volver a producir. Avísanos pronto y priorizamos la inspección."
          ]
        },
        {
          "titulo": "Qué recibe tu abogado",
          "parrafos": [
            "Un informe con antecedentes, comprobaciones propias, análisis y conclusiones numeradas, y con las fotografías, mediciones y documentos en anexos. En el procedimiento civil se presenta con la demanda o con la contestación, así que lo ideal es encargarlo antes de redactarlas."
          ]
        }
      ],
      "fuentes": [
        "Partidos judiciales: Directorios Judiciales de la Junta de Andalucía (Portal Adriano), consultados en diciembre de 2026.",
        "Ley 1/2000, de 7 de enero, de Enjuiciamiento Civil, artículos 335 a 348 (texto consolidado del BOE)."
      ]
    },
    "granada": {
      "titulo": "Peritaciones judiciales en Granada: juzgados, plazos y preparación",
      "intro": "Una guía breve para quien tiene que aportar un informe pericial en la provincia de Granada.",
      "bloques": [
        {
          "titulo": "Los nueve partidos judiciales",
          "parrafos": [
            "El asunto puede verse en la capital o en cualquiera de los otros ocho partidos. Nos desplazamos a todos, tanto para la inspección como para la vista."
          ],
          "lista": [
            "Granada y su área metropolitana: Granada y Santa Fe.",
            "Costa y Alpujarra: Motril, Almuñécar y Órgiva.",
            "Norte: Guadix, Baza y Huéscar.",
            "Poniente granadino: Loja."
          ]
        },
        {
          "titulo": "Encárgalo antes de la demanda",
          "parrafos": [
            "La Ley de Enjuiciamiento Civil pide aportar el dictamen con la demanda o la contestación. Si no se puede, hay que anunciarlo en ese escrito y presentarlo después, dentro de los plazos que marca la propia ley. Empezar pronto evita trabajar con prisas y permite decidir, con la documentación ya estudiada, si compensa demandar."
          ]
        },
        {
          "titulo": "Cuando se discute lo que se pagó y lo que se hizo",
          "parrafos": [
            "Pasa entre empresas y proveedores, y también en reformas de viviendas. El informe compara contrato, facturas y fechas con lo que hay ejecutado, y pone precio a cada partida. Para eso necesitamos el contrato, el presupuesto, las facturas, los justificantes de pago, el proyecto y los correos en los que se hablara de los trabajos."
          ]
        }
      ],
      "fuentes": [
        "Partidos judiciales: Directorios Judiciales de la Junta de Andalucía (Portal Adriano), consultados en diciembre de 2026.",
        "Ley 1/2000, de 7 de enero, de Enjuiciamiento Civil, artículos 335 a 348 (texto consolidado del BOE)."
      ]
    },
    "malaga": {
      "titulo": "Cómo preparar una peritación judicial en Málaga",
      "intro": "Lo que conviene tener claro antes de encargar un informe pericial en la provincia de Málaga.",
      "bloques": [
        {
          "titulo": "Once partidos judiciales, de la costa al interior",
          "parrafos": [
            "Inspeccionamos y ratificamos informes en toda la provincia."
          ],
          "lista": [
            "Málaga capital y Axarquía: Málaga, Vélez-Málaga y Torrox.",
            "Costa occidental: Torremolinos, Fuengirola, Marbella y Estepona.",
            "Interior: Coín, Antequera, Archidona y Ronda."
          ]
        },
        {
          "titulo": "Conservar la pieza que falló",
          "parrafos": [
            "En un accidente o una avería, la prueba suele ser un objeto: un cable, un rodamiento, un cuadro eléctrico. Guárdalo sin limpiar ni desmontar, identificado y en un sitio cerrado, y reúne el manual, el marcado y las revisiones del equipo. Si ya no existe, trabajaremos con fotografías y documentos, pero el informe tendrá más limitaciones y así lo diremos en él."
          ]
        },
        {
          "titulo": "La vista: qué hace el perito",
          "parrafos": [
            "En el juicio civil las partes pueden pedir que el perito explique el informe, responda a preguntas y objeciones y valore el del perito contrario. Antes de la vista repasamos con tu abogado los puntos débiles y fuertes, y las preguntas que previsiblemente hará la otra parte."
          ]
        }
      ],
      "fuentes": [
        "Partidos judiciales: Directorios Judiciales de la Junta de Andalucía (Portal Adriano), consultados en diciembre de 2026.",
        "Ley 1/2000, de 7 de enero, de Enjuiciamiento Civil, artículos 335 a 348 (texto consolidado del BOE)."
      ]
    }
  },
  "licencia-actividad": {
    granada: {
      titulo: "Licencia de apertura en Granada: qué trámite toca según el negocio",
      intro: "Hay dos normas que se aplican en toda la provincia: la ley andaluza de calidad ambiental y la ley estatal del comercio. Sobre ellas, cada ayuntamiento tiene su propia ordenanza, que revisamos en cada caso.",
      bloques: [
        {
          titulo: "Tiendas y servicios de barrio",
          parrafos: [
            "Un comercio minorista, una peluquería, una academia de idiomas o una tintorería no necesitan licencia previa si su superficie útil de exposición y venta al público no pasa de 750 m². Se abre con una declaración responsable o una comunicación previa, y hay que tener la documentación que acredita que el local cumple, incluido el proyecto firmado por un técnico cuando corresponda.",
            "Un taller, una carnicería o una frutería pueden necesitar además un trámite ambiental, que depende de la superficie construida.",
          ],
        },
        {
          titulo: "Bares, restaurantes y locales con música",
          parrafos: [
            "Los restaurantes, cafeterías, pubs y bares están sometidos a calificación ambiental. Hay que presentar un análisis ambiental junto con el proyecto técnico, y el Ayuntamiento tiene un plazo máximo de tres meses desde que la documentación está completa. Si no contesta, no se puede dar por concedida.",
            "La actividad se pone en marcha cuando el técnico director certifica que el local se ha ejecutado conforme al proyecto y a las condiciones de la calificación. Conviene contar con ese plazo antes de fijar la fecha de apertura.",
          ],
        },
        {
          titulo: "Locales en el Albaicín, el Realejo y el Centro histórico",
          parrafos: [
            "La regla de abrir sin licencia previa no se aplica a las actividades que tengan impacto en el patrimonio histórico-artístico, ni a las que ocupen dominio público, como una terraza. En un edificio protegido hay que comprobarlo antes de firmar, porque cambia el trámite y también lo que se puede hacer con la fachada, los rótulos o la salida de humos.",
          ],
        },
        {
          titulo: "Qué mirar antes de alquilar",
          parrafos: ["Con estas cinco respuestas sabemos si el local es viable y cuánto costará ponerlo al día."],
          lista: [
            "Qué actividad tuvo antes y si queda documentación de la licencia.",
            "Si hay salida de humos hasta la cubierta o sitio para hacerla.",
            "Qué viviendas tiene encima y al lado, por el ruido.",
            "Si se entra sin escalones y cabe un aseo accesible.",
            "Qué potencia eléctrica tiene y de cuándo es la instalación.",
          ],
        },
      ],
      fuentes: [
        "Ley 7/2007, de 9 de julio, de Gestión Integrada de la Calidad Ambiental (GICA), artículos 41 a 45 y Anexo I, texto consolidado del BOE (última modificación: 20 de marzo de 2026).",
        "Ley 12/2012, de 26 de diciembre, de medidas urgentes de liberalización del comercio y de determinados servicios, artículos 2 a 5 y anexo, texto consolidado del BOE (última modificación: 29 de septiembre de 2022).",
      ],
    },
    malaga: {
      titulo: "Abrir un negocio en Málaga y la Costa del Sol: qué trámite necesitas",
      intro: "Marbella, Mijas, Fuengirola, Benalmádena, Torremolinos o Málaga capital tienen cada una su ordenanza y su sede electrónica. Lo que sigue es común a todas, porque sale de la ley andaluza y de la ley estatal.",
      bloques: [
        {
          titulo: "Restaurante, cafetería o pub: empieza por la calificación ambiental",
          parrafos: [
            "La ley andaluza somete a calificación ambiental los restaurantes, cafeterías, pubs y bares, y también las hamburgueserías, los asadores y la comida para llevar. Se pide con el proyecto técnico y un análisis ambiental. Se resuelve antes de que la actividad pueda empezar, en un plazo máximo de tres meses, y el silencio del Ayuntamiento no equivale a un sí.",
          ],
        },
        {
          titulo: "Gimnasio, taller o lavadero: depende del tamaño",
          parrafos: ["La superficie construida decide si hace falta calificación ambiental completa o basta una declaración responsable de los efectos ambientales."],
          lista: [
            "Gimnasio: calificación ambiental con 150 personas o más, o por encima de 500 m².",
            "Taller de reparación de vehículos: calificación ambiental por encima de 250 m².",
            "Lavado de vehículos: calificación ambiental por encima de 300 m².",
            "Por debajo de esas medidas, declaración responsable de los efectos ambientales.",
          ],
        },
        {
          titulo: "Tienda, centro de estética o academia: sin licencia previa hasta 750 m²",
          parrafos: [
            "El comercio minorista y servicios como las peluquerías, los institutos de belleza, las tintorerías o la enseñanza de idiomas pueden abrir con declaración responsable o comunicación previa cuando la superficie útil de exposición y venta no supera 750 m². El Ayuntamiento lo comprueba después, y ahí es donde un proyecto mal hecho da problemas.",
          ],
        },
        {
          titulo: "Traspasos y cambios de titular",
          parrafos: [
            "En los comercios y servicios a los que se aplica esa ley, cambiar el titular no necesita licencia: basta una comunicación previa. En un bar o en otra actividad, el trámite depende de la ordenanza del municipio. En los dos casos conviene comprobar que la licencia existe y que el local sigue como estaba en ella, porque el comprador se queda con lo que haya.",
          ],
        },
        {
          titulo: "Terrazas",
          parrafos: [
            "Una terraza en la acera ocupa dominio público y se autoriza aparte. Que el local tenga sus papeles en regla no incluye las mesas de fuera.",
          ],
        },
      ],
      fuentes: [
        "Ley 7/2007, de 9 de julio, de Gestión Integrada de la Calidad Ambiental (GICA), artículos 41 a 45 y Anexo I, texto consolidado del BOE (última modificación: 20 de marzo de 2026).",
        "Ley 12/2012, de 26 de diciembre, de medidas urgentes de liberalización del comercio y de determinados servicios, artículos 2 a 5 y anexo, texto consolidado del BOE (última modificación: 29 de septiembre de 2022).",
      ],
    },
    almeria: {
      titulo: "Licencia de apertura en Almería: qué dicen la ordenanza municipal y la ley andaluza",
      intro: "Resumimos aquí lo que exigen la ordenanza de apertura del Ayuntamiento de Almería, la ley andaluza de calidad ambiental y la ley estatal de liberalización del comercio. Lo hemos redactado sobre el texto oficial de cada norma; al final están las fuentes. Lo que sigue vale para Almería capital: cada municipio de la provincia tiene su propia ordenanza.",
      bloques: [
        {
          titulo: "¿Licencia de apertura o declaración responsable?",
          parrafos: [
            "Aunque se siga hablando de «licencia de apertura», en Almería capital la regla general es la declaración responsable. La ordenanza municipal obliga a presentarla a los titulares de actividades y establecimientos que se implanten o reformen en el término municipal, salvo los casos que reserva a licencia y a comunicación previa. Con ella declaras que cumples la normativa y que tienes la documentación que lo acredita, y el Ayuntamiento la comprueba después.",
            "La licencia de apertura previa queda para unos pocos supuestos: estructuras desmontables y atracciones de feria, establecimientos que acogen de forma ocasional espectáculos o actividades recreativas sin licencia adecuada para ello, actividades económicas que se desarrollan en el dominio público y modificaciones de actividades que ya tenían licencia de apertura.",
          ],
          lista: [
            "Comunicación previa: actividades artesanales o artísticas en locales sin maquinaria ni proceso industrial, que no estén sometidas a ningún instrumento de control ambiental.",
            "Declaración responsable: el resto de actividades, sean inocuas o estén sometidas a calificación ambiental, incluidos los establecimientos públicos permanentes.",
            "Fuera de la ordenanza: los despachos y oficinas de actividades profesionales que no generen residuos, vertidos, radiaciones ni emisiones distintas de las de una vivienda. No entran en esta exclusión las actividades sanitarias o asistenciales con intervenciones quirúrgicas, aparatos de radiodiagnóstico o presencia de animales.",
          ],
        },
        {
          titulo: "Cuándo hace falta calificación ambiental",
          parrafos: [
            "La ley andaluza de calidad ambiental (Ley 7/2007, GICA) señala en su Anexo I qué actividades necesitan calificación ambiental (CA) y cuáles la resuelven mediante declaración responsable de los efectos ambientales (CA-DR); las superficies que usa son construidas totales. La calificación ambiental favorable es requisito para la licencia municipal y, cuando la actividad se inicia con declaración responsable, se resuelve antes. Con carácter general, el Ayuntamiento tiene un plazo máximo de tres meses desde que la documentación está completa, y si no contesta no se entiende concedida.",
            "Con la solicitud o antes de la declaración responsable hay que presentar un análisis ambiental como documentación complementaria del proyecto técnico. En Almería capital, la ordenanza integra la calificación ambiental en la licencia de obras; después vienen la licencia de utilización y la declaración responsable de inicio.",
          ],
          lista: [
            "Calificación ambiental (CA): restaurantes, cafeterías, pubs y bares; discotecas y salas de fiesta; academias de baile y danza; gimnasios para 150 personas o más, o de más de 500 m² construidos; freidurías, asadores, hamburgueserías y comidas preparadas; talleres de reparación de vehículos de más de 250 m²; talleres de carpintería metálica o de madera de más de 300 m².",
            "Calificación ambiental mediante declaración responsable (CA-DR): gimnasios más pequeños; talleres de reparación de vehículos de hasta 250 m²; carnicerías, pescaderías, fruterías, tiendas de congelados y tiendas de pan y pastelería de menos de 750 m²; tintorerías y lavanderías de menos de 750 m²; droguerías y perfumerías de menos de 750 m²; tiendas de animales.",
            "Sin calificación ambiental: las peluquerías, los centros de estética, las oficinas, las academias de enseñanza (salvo las de baile y danza) y las clínicas dentales no figuran en el Anexo I.",
          ],
        },
        {
          titulo: "Comercios y servicios de hasta 750 m²: sin licencia previa",
          parrafos: [
            "La Ley 12/2012 prohíbe exigir licencia previa de instalación, funcionamiento o actividad a las actividades de comercio minorista y de servicios que recoge su anexo cuando el establecimiento no supera 750 m² de superficie útil de exposición y venta. Entre esos servicios están las peluquerías y los salones de belleza, las tintorerías y lavanderías o las academias de idiomas y formación. La licencia se sustituye por una declaración responsable o una comunicación previa, que debe recoger que tienes la documentación exigible y, cuando corresponda, el proyecto firmado por técnico competente.",
            "Tampoco necesitan licencia el cambio de titularidad, que solo exige comunicación previa, ni las obras de acondicionamiento del local que no requieran proyecto de obra. No quedan dentro de esta ley las actividades con impacto en el patrimonio histórico-artístico o que ocupan el dominio público.",
          ],
        },
        {
          titulo: "Qué documentación se presenta en el Ayuntamiento de Almería",
          parrafos: [
            "El anexo de la ordenanza fija la documentación mínima para la declaración responsable y la técnica que hay que tener según el caso.",
          ],
          lista: [
            "Modelo normalizado cumplimentado, NIF o CIF del titular y, si actúa un representante, su acreditación.",
            "Justificante del pago de la tasa municipal.",
            "Referencia catastral completa (copia del recibo del IBI).",
            "Alta en el epígrafe del IAE que corresponda a la actividad.",
            "Nombre y titulación del técnico que interviene.",
            "Si ha habido obras: la licencia urbanística correspondiente y el certificado final de obra, firmado por técnico competente.",
            "Actividad inocua sin obras: proyecto técnico de actividad, certificado de que la actividad se ajusta a él y fotografías.",
            "Actividad calificada sin obras: la calificación ambiental, previa licencia de utilización, y el certificado de puesta en marcha del técnico director.",
            "Establecimientos de espectáculos públicos o actividades recreativas: póliza de responsabilidad civil obligatoria y justificante de pago.",
          ],
        },
        {
          titulo: "Qué contiene el proyecto de actividad",
          parrafos: [
            "Si no hay obras, el proyecto técnico de actividad consta de memoria y planos. Si las hay, se añaden pliego de condiciones, mediciones y presupuesto, estudio de seguridad y salud y estudio de gestión de residuos.",
            "La memoria justifica, según la actividad: la compatibilidad urbanística del uso, la accesibilidad, la seguridad contra incendios del CTE (aforo, evacuación, sectores, alumbrado de emergencia), el ruido y las vibraciones con un estudio acústico previo, la ventilación y la climatización conforme al RITE, la normativa higiénico-sanitaria y el resto de instalaciones. Los planos incluyen situación, estado actual, distribución con cuadro de superficies y aforo, accesibilidad, protección contra incendios, aislamiento acústico, fontanería, electricidad con esquema unifilar y climatización.",
          ],
        },
        {
          titulo: "Después de presentar: plazos y obligaciones",
          parrafos: [
            "Puedes empezar desde el mismo día en que presentas la declaración responsable, o desde la fecha que indiques en ella, que no puede ir más allá de tres meses. La copia sellada o el recibo del registro electrónico es la toma de conocimiento del Ayuntamiento y debe estar expuesta en el local.",
            "Después el Ayuntamiento hace la verificación posterior: puede pedirte la documentación que declaraste tener y visitar el local. Si falta algo, te da diez días para subsanarlo; si el defecto es esencial y no se corrige, puede ordenar el cese de la actividad.",
          ],
          lista: [
            "Si la actividad se suspende o cesa más de un año, la declaración responsable o la licencia caducan y hay que presentar una nueva.",
            "El cambio de titularidad lo comunican el antiguo y el nuevo titular; si no se hace, ambos responden de las obligaciones del titular.",
            "Antes de alquilar puedes presentar una consulta previa con una memoria descriptiva. La respuesta orienta, pero no vincula al Ayuntamiento.",
          ],
        },
      ],
      fuentes: [
        "Ordenanza reguladora de apertura de establecimientos para el ejercicio de actividades en el término municipal de Almería y su anexo (BOP de Almería n.º 246, de 28 de diciembre de 2011). Es de 2011 y cita leyes que después han cambiado: en cada expediente comprobamos con el Ayuntamiento el modelo y el criterio vigentes.",
        "Ley 7/2007, de 9 de julio, de Gestión Integrada de la Calidad Ambiental de Andalucía: artículos 41 a 44 y Anexo I (texto consolidado del BOE, última modificación de 20 de marzo de 2026).",
        "Ley 12/2012, de 26 de diciembre, de medidas urgentes de liberalización del comercio y de determinados servicios: artículos 2 a 5 y anexo (texto consolidado del BOE).",
      ],
    },
  },
};

/** Devuelve la ruta absoluta a una landing de servicio + ciudad */
export function cityServicePath(servicio: Servicio, citySlug: string): string {
  return `${SERVICIOS[servicio].pathPrefix}${citySlug}`;
}

/**
 * Contexto local único por ciudad y servicio.
 * Cada combinación tiene ~150-250 palabras propias para evitar contenido
 * duplicado y dar relevancia local real.
 */
export const CITY_CONTEXT: Record<Servicio, Record<string, string>> = {
  "licencia-actividad": {
    madrid:
      "Madrid concentra el mayor volumen de aperturas de locales de España: oficinas, comercio, hostelería y centros de servicios. El Ayuntamiento de Madrid distingue entre actividades inocuas (sujetas a declaración responsable) y calificadas (que pueden requerir licencia previa), siguiendo la ORCOMA y la Ordenanza de Apoyo a la Actividad Económica. Las zonas con más actividad son Centro, Salamanca, Chamberí y los grandes ejes comerciales (Gran Vía, Castellana, Bravo Murillo). Para hostelería con cocina hay que justificar salida de humos por cubierta y aislamiento acústico según la Ordenanza de Protección contra la Contaminación Acústica. Tramitamos también ampliaciones, cambios de titularidad y regularizaciones para locales con actividad previa sin documentación.",
    sevilla:
      "Sevilla mantiene un fuerte ecosistema comercial y hostelero, especialmente en el casco antiguo (Triana, Santa Cruz, San Vicente, Alfalfa) y en los polígonos industriales (Carretera Amarilla, Pino Montano, Calonge). La Gerencia de Urbanismo del Ayuntamiento de Sevilla aplica la normativa autonómica de Andalucía (Ley 7/2007 GICA, Decreto 297/1995) para actividades calificadas. La hostelería con terraza está fuertemente regulada por la Ordenanza Municipal de Veladores. Para bares con cocina o música amplificada hay que cumplir requisitos específicos de salida de humos, aislamiento acústico y limitador-registrador de sonido.",
    malaga:
      "Málaga es uno de los mercados más activos de aperturas de España, con un peso enorme de la hostelería costera (Pedregalejo, El Palo, Centro, Soho, Muelle Uno) y un crecimiento muy fuerte del sector tecnológico (Málaga TechPark, Soho). El Ayuntamiento de Málaga aplica la normativa autonómica de Andalucía y su ordenanza propia para actividades comerciales y de ocio. Para hostelería costera hay particularidades sobre veladores en zona marítima y aislamiento acústico en zonas residenciales. También tramitamos en Torremolinos, Marbella, Fuengirola, Benalmádena, Estepona y otros municipios de la Costa del Sol.",
    granada:
      "Granada combina hostelería universitaria, turismo cultural en Albayzín y Centro, y comercio en las zonas comerciales (Pedro Antonio de Alarcón, Recogidas, Reyes Católicos). El Albayzín es Patrimonio de la Humanidad y aplica condicionantes específicos de protección. La Junta de Andalucía y el Ayuntamiento de Granada exigen proyectos técnicos rigurosos para actividades en cascos históricos. Para hostelería con tapeo, terraza o música hay particularidades acústicas. También tramitamos en municipios de la comarca: Motril, Almuñécar, Salobreña, Loja.",
    cordoba:
      "Córdoba mantiene una actividad comercial y hostelera estable, con foco en el comercio del Centro Comercial Abierto (Cruz Conde, Tendillas, Gran Capitán) y la hostelería patrimonial en la Judería, La Ribera y San Lorenzo. Los polígonos industriales (Las Quemadas, Chinales, Tecnocórdoba) concentran actividad industrial y logística. El Ayuntamiento de Córdoba aplica la normativa autonómica andaluza. La hostelería en entornos patrimoniales tiene requisitos específicos de protección y compatibilidad estética. Tramitamos también ampliaciones, cambios de titular y regularizaciones.",
    cadiz:
      "Cádiz tiene un tejido económico marcado por la hostelería costera, el sector pesquero y portuario, y el comercio del casco histórico. El Ayuntamiento de Cádiz aplica la normativa de la Junta de Andalucía y sus ordenanzas propias para actividades en zonas patrimoniales y portuarias. La Bahía de Cádiz concentra actividad industrial en San Fernando, Puerto Real y Puerto de Santa María, donde también trabajamos. Para hostelería costera y zonas turísticas hay particularidades sobre veladores y aislamiento acústico.",
    huelva:
      "Huelva concentra una fuerte actividad industrial vinculada al Polo Químico y al sector portuario, con polígonos en Punta del Sebo, Tartessos y la Zona Franca. El comercio y la hostelería se concentran en el casco urbano y en zonas comerciales. El Ayuntamiento de Huelva aplica normativa autonómica y específica para actividades industriales con incidencia ambiental. Para naves y almacenes hay requisitos específicos de contraincendios, atmósferas explosivas y gestión de residuos. También tramitamos en Aljaraque, Punta Umbría, Cartaya, Ayamonte y municipios de la costa.",
    jaen:
      "Jaén es un mercado fuertemente vinculado al olivar y a las almazaras, además de un comercio urbano consolidado y hostelería del casco histórico (Plaza de Santa María, Catedral, Bernabé Soriano). El Ayuntamiento de Jaén aplica la normativa autonómica andaluza, con particularidades para almazaras, cooperativas oleícolas, oleoturismo y otras actividades del sector agroalimentario. Tramitamos también en municipios productores: Úbeda, Baeza, Linares, Andújar, Martos.",
    murcia:
      "Murcia combina un fuerte tejido comercial urbano (Centro, Trapería, Platería, Cardenal Belluga), hostelería del casco antiguo, sector industrial (Polígono Oeste, Cabezo Cortao, La Polvorista) y la huerta. El Ayuntamiento de Murcia y la CARM (Comunidad Autónoma de la Región de Murcia) aplican normativa específica para actividades calificadas. Para hostelería en la zona del Centro hay particularidades sobre veladores, terrazas y aislamiento acústico. Tramitamos también en Cartagena, Lorca, Molina de Segura, Alcantarilla, Águilas y Mazarrón.",
    almeria:
      "Almería tiene un mercado de aperturas marcado por la hostelería costera (Cabo de Gata, Aguadulce, Roquetas), la agricultura intensiva (almacenes hortofrutícolas en El Ejido, Vícar, Roquetas) y el comercio urbano. El Ayuntamiento de Almería aplica la normativa autonómica andaluza. Trabajamos también en los municipios de la provincia: El Ejido, Roquetas de Mar, Vícar, Huércal-Overa, Adra, Berja, Cuevas del Almanzora, Vera, Mojácar y Carboneras. Tenemos una página propia para cada uno de los municipios con más aperturas.",
  },
  peritaciones: {
    madrid:
      "Madrid concentra la mayor demanda de peritaciones judiciales de España: patologías constructivas en comunidades de propietarios, daños por humedades y aluminosis, reclamaciones a aseguradoras, peritajes laborales y de accidentes, valoraciones por herencias y divorcios, peritajes de incendios y peritajes en obras nuevas (defectos de ejecución, Ley de Ordenación de la Edificación). Comparecemos ante los juzgados de Madrid capital y provincia para ratificar informes y responder preguntas del juez y las partes. Trabajamos con bufetes y aseguradoras de toda la Comunidad de Madrid.",
    sevilla:
      "Sevilla es una de las plazas con más actividad pericial de Andalucía. Realizamos informes para los juzgados de Sevilla y provincia, especialmente peritajes constructivos (patologías, humedades, grietas, aluminosis), valoraciones de daños, peritajes laborales y de accidentes de tráfico, peritajes de incendios y peritajes en obras nuevas o reformas. Comparecemos para ratificar en sala. Trabajamos también con bufetes especializados en derecho de la edificación y derecho de seguros.",
    malaga: "En Málaga peritamos instalaciones de hoteles, restaurantes, comunidades y viviendas de la Costa del Sol, accidentes con maquinaria y equipos de elevación, incendios, averías industriales y daños discutidos con la aseguradora. Nos desplazamos a inspeccionar, firmamos el informe pericial y lo ratificamos ante los juzgados de los once partidos judiciales de la provincia, de la costa a Antequera y Ronda.",
    granada: "En Granada peritamos instalaciones y equipos de hostelería, comercio, comunidades y viviendas, accidentes con maquinaria, incendios y averías en la industria del área metropolitana, y daños en explotaciones de la costa y de las altiplanicies de Guadix, Baza y Huéscar. Nos desplazamos a inspeccionar, firmamos el informe pericial y lo ratificamos ante los juzgados de los nueve partidos judiciales de la provincia.",
    cordoba:
      "Córdoba demanda peritajes constructivos en cascos patrimoniales (Judería, San Basilio, San Lorenzo, Santa Marina), valoraciones por herencias y divorcios, peritajes de obras nuevas y reformas, peritajes laborales y de accidentes. La actividad industrial de los polígonos también genera peritajes de daños, incendios y patologías. Comparecemos ante los juzgados de Córdoba capital y provincia.",
    cadiz:
      "Cádiz tiene una demanda pericial marcada por la actividad portuaria, pesquera e industrial, además de los peritajes urbanos y costeros: patologías en edificios próximos al mar (humedades, salinidad, carbonatación), valoraciones, peritajes laborales y de accidentes. Comparecemos ante los juzgados de Cádiz, San Fernando, Puerto Real, Puerto de Santa María, Jerez y la Bahía.",
    huelva:
      "Huelva tiene una demanda pericial vinculada al sector industrial (Polo Químico, puerto), agroalimentario y costero. Realizamos peritajes de daños, incendios, accidentes laborales, patologías constructivas en zonas costeras y valoraciones. Comparecemos ante los juzgados de Huelva capital, Aljaraque, Ayamonte, La Palma del Condado y municipios de la provincia.",
    jaen:
      "Jaén tiene una demanda pericial vinculada al sector oleícola (almazaras, cooperativas), al comercio rural y a la actividad agraria. Realizamos peritajes de daños, incendios en almazaras, accidentes laborales en aceitunas y olivar, patologías constructivas y valoraciones. Comparecemos ante los juzgados de Jaén capital, Úbeda, Baeza, Linares, Andújar y Martos.",
    murcia:
      "Murcia concentra una alta demanda pericial vinculada al sector agroalimentario (huerta, conservas, almacenes), industrial y urbano. Realizamos peritajes de patologías constructivas, humedades, accidentes laborales, daños en industrias, valoraciones e incendios. Comparecemos ante los juzgados de Murcia capital, Cartagena, Lorca, Molina de Segura y resto de la Región.",
    almeria: "En Almería peritamos lo que mueve la provincia: naves y almacenes hortofrutícolas, invernaderos, instalaciones, talleres y obra en la costa. Los encargos llegan por un incendio, un accidente con maquinaria, un temporal, una instalación que falla o un seguro que no cubre lo que debería. Inspeccionamos en persona, firmamos el informe pericial y lo ratificamos ante los juzgados de los ocho partidos judiciales de la provincia.",
  },
  tasaciones: {
    madrid:
      "Madrid tiene un mercado de tasaciones técnicas muy activo por el volumen de operaciones inmobiliarias, herencias, divorcios y procedimientos judiciales. Realizamos tasaciones de viviendas, locales comerciales, oficinas, naves industriales, plazas de garaje, trasteros, suelo urbano y maquinaria. También tasamos vehículos clásicos y de colección. Nuestras tasaciones son admitidas en juzgados, ante notarios y para presentación ante Hacienda en ITP, ISD y otros tributos.",
    sevilla:
      "Sevilla genera una demanda alta de tasaciones por su volumen de transacciones inmobiliarias, herencias y procedimientos judiciales. Tasamos viviendas, locales, oficinas, naves del polígono, suelo y maquinaria. Especial demanda para tasaciones de inmuebles en cascos históricos (Santa Cruz, San Vicente, Alfalfa) con condicionantes patrimoniales que afectan al valor.",
    malaga:
      "Málaga combina un mercado inmobiliario muy activo (costa, ciudad, urbanizaciones) con una alta demanda de tasaciones para operaciones, herencias y procedimientos judiciales. Tasamos viviendas, apartamentos turísticos, locales costeros, naves del polígono y maquinaria. Especialistas en tasaciones de inmuebles costeros y de la Costa del Sol.",
    granada:
      "Granada demanda tasaciones de inmuebles en cascos patrimoniales (Albayzín, Realejo, Centro), viviendas vacacionales y locales hosteleros. También tasamos suelo rural, almacenes y maquinaria del sector agrícola y comercial. Trabajamos para herencias, divorcios, procedimientos judiciales y Hacienda.",
    cordoba:
      "Córdoba demanda tasaciones de inmuebles en cascos patrimoniales (Judería, San Basilio), polígonos industriales, comercio y maquinaria. La actividad agrícola y oleícola genera tasaciones específicas de almazaras, cooperativas y fincas. Trabajamos para herencias, divorcios y procedimientos judiciales.",
    cadiz:
      "Cádiz demanda tasaciones marcadas por la actividad costera (viviendas, locales playa, urbanizaciones), portuaria (instalaciones, naves) e industrial (Bahía de Cádiz). Trabajamos en toda la provincia incluida Jerez, San Fernando, Puerto Real, Puerto de Santa María.",
    huelva:
      "Huelva demanda tasaciones vinculadas al sector industrial (Polo Químico, puerto), agroalimentario (fresa, frutos rojos) e inmobiliario costero (Punta Umbría, Mazagón). Tasamos viviendas, locales, naves, instalaciones industriales, maquinaria y suelo. Trabajamos en toda la provincia.",
    jaen:
      "Jaén demanda tasaciones de inmuebles, fincas olivareras, almazaras, cooperativas, comercios y maquinaria del sector oleícola. Trabajamos para herencias, divorcios, procedimientos judiciales y Hacienda en toda la provincia: Úbeda, Baeza, Linares, Andújar, Martos.",
    murcia:
      "Murcia demanda tasaciones del sector agroalimentario (almacenes, conserveras), industrial y urbano. Tasamos viviendas, locales, naves, maquinaria, fincas de huerta y suelo. Trabajamos en toda la Región incluida Cartagena, Lorca y Molina de Segura.",
    almeria:
      "Almería demanda tasaciones del sector agrícola intensivo (invernaderos, almacenes hortofrutícolas, plantas de manipulado), inmuebles costeros (Cabo de Gata, Aguadulce, Roquetas) y maquinaria agraria. Trabajamos en toda la provincia.",
  },
};

/**
 * FAQ específicas por ciudad y servicio.
 * Mínimo 4-5 preguntas únicas por combinación, mencionando ayuntamientos,
 * juzgados, organismos y particularidades locales.
 */
export const CITY_FAQS: Record<Servicio, Record<string, { q: string; a: string }[]>> = {
  "licencia-actividad": {
    madrid: [
      { q: "¿Cómo se tramita la licencia de actividad en Madrid?", a: "En el Ayuntamiento de Madrid el régimen depende del tipo de actividad: declaración responsable para actividades inocuas (la mayoría de comercio y oficinas), comunicación previa con verificación posterior o licencia urbanística para actividades calificadas (hostelería con cocina, ocio, espectáculos). La tramitación es 100% telemática a través de la sede electrónica del Ayuntamiento. Nos encargamos del proyecto técnico y de la presentación con nuestro certificado digital." },
      { q: "¿Cuánto tarda la licencia en Madrid?", a: "Con declaración responsable, el local puede abrir en el momento de la presentación. La revisión municipal puede tardar 1-3 meses pero no impide la actividad. Para licencias previas el plazo va de 2 a 6 meses." },
      { q: "¿Qué normativa aplica en Madrid?", a: "Ley 2/2012 de la Comunidad de Madrid, ORCOMA (Ordenanza Reguladora de la Tramitación de Licencias), Ordenanza de Apoyo a la Actividad Económica, Ordenanza de Protección contra la Contaminación Acústica, y los DB del CTE (DB-SI, DB-HS, DB-SUA). Para hostelería: salida de humos por cubierta y limitador-registrador si hay música." },
      { q: "¿Trabajáis con bares, restaurantes y locales de música en Madrid?", a: "Sí. Hostelería con cocina, locales de música, salas de fiestas, terrazas, hoteles, salas de juego. Tramitamos con todas las particularidades acústicas y de salida de humos exigidas por Madrid." },
      { q: "¿Tramitáis también el cambio de titularidad y ampliaciones?", a: "Sí. Cambios de titular, ampliaciones de superficie, modificaciones de actividad y regularizaciones de locales sin licencia previa. Madrid permite el cambio de titularidad por comunicación simple cuando no se modifican datos esenciales." },
    ],
    sevilla: [
      { q: "¿Dónde se tramita la licencia de actividad en Sevilla?", a: "En la Gerencia de Urbanismo del Ayuntamiento de Sevilla, mediante sede electrónica. Aplicamos la Ley 7/2007 GICA y los decretos autonómicos andaluces para actividades calificadas." },
      { q: "¿Qué exigencias tiene la hostelería en el casco antiguo de Sevilla?", a: "El casco antiguo tiene condicionantes patrimoniales adicionales (Conjunto Histórico). Para terrazas y veladores rigen las ordenanzas municipales de ocupación de vía pública. Si hay cocina, salida de humos por cubierta con justificación específica. Para música, limitador-registrador y aislamiento acústico reforzado." },
      { q: "¿Trabajáis en municipios de la provincia de Sevilla?", a: "Sí. Dos Hermanas, Alcalá de Guadaíra, Utrera, Écija, Carmona, Mairena del Aljarafe, Tomares y todos los municipios del Aljarafe y el Alcor." },
      { q: "¿Cuánto tarda la licencia en Sevilla?", a: "Por declaración responsable, apertura inmediata. Para licencias previas, el plazo medio es de 3-5 meses según la complejidad de la actividad y la carga de trabajo de Urbanismo." },
      { q: "¿Tramitáis cambios de uso de local a vivienda o viceversa?", a: "Sí. Cambios de uso requieren proyecto técnico específico, compatibilidad con el PGOU y, en algunos casos, licencia urbanística adicional. Lo gestionamos completo." },
    ],
    malaga: [
      { q: "¿Cómo se tramita la licencia de apertura en Málaga?", a: "El Ayuntamiento de Málaga tiene sede electrónica para presentar declaraciones responsables (actividades inocuas) y licencias previas (calificadas). Aplicamos normativa andaluza y la ordenanza propia municipal." },
      { q: "¿Qué exigencias tiene la hostelería costera en Málaga?", a: "Para zonas costeras como Pedregalejo, El Palo o Muelle Uno hay particularidades sobre veladores, terrazas y aislamiento acústico por proximidad a zonas residenciales. Para bares con cocina, salida de humos por cubierta. Para música, limitador-registrador." },
      { q: "¿Trabajáis en Marbella, Fuengirola y resto de la Costa del Sol?", a: "Sí. Marbella, Estepona, Fuengirola, Torremolinos, Benalmádena, Mijas, Vélez-Málaga y Ronda. Cada ayuntamiento tiene su sede electrónica y sus particularidades, que revisamos en el estudio previo de cada caso." },
      { q: "¿Cuánto cuesta el proyecto en Málaga?", a: "Depende del tipo de actividad, superficie e instalaciones. Para un comercio pequeño parte de 600-900 €. Para hostelería con cocina 1.400-2.200 €. Tras visita damos presupuesto cerrado." },
      { q: "¿Cuánto tarda en abrir un bar en Málaga?", a: "Un bar necesita calificación ambiental, y el Ayuntamiento tiene hasta tres meses para resolverla desde que la documentación está completa. A eso se suman el proyecto y la obra del local. Una tienda que abre con declaración responsable no tiene esa espera." },
      { q: "¿Tramitáis también licencias para apartamentos turísticos?", a: "Sí. Revisamos qué exige cada caso ante el Ayuntamiento y la Junta de Andalucía y preparamos la documentación técnica que corresponda." },
    ],
    granada: [
      { q: "¿Cómo se tramita la licencia en Granada?", a: "Ayuntamiento de Granada mediante sede electrónica. En el Albayzín y otros entornos protegidos pueden exigirse autorizaciones o informes adicionales de protección del patrimonio." },
      { q: "¿Qué exigencias tienen los locales en el Albayzín?", a: "El Albayzín es Patrimonio de la Humanidad, lo que añade requisitos de compatibilidad estética, conservación de fachadas y elementos protegidos. Para hostelería, particularidades en salida de humos y aislamiento acústico por proximidad residencial." },
      { q: "¿Trabajáis con licencias de tapeo y restauración granadina?", a: "Sí. Bares de tapeo, restaurantes y cafeterías: el proyecto justifica aforo, evacuación, ventilación, salida de humos y ruido, y lo tramitamos ante el Ayuntamiento de Granada." },
      { q: "¿Trabajáis en municipios de la provincia de Granada?", a: "Sí. Motril, Almuñécar, Salobreña, Loja, Baza, Guadix y todos los municipios de la Costa Tropical y la Vega." },
      { q: "¿Cuánto tarda la licencia en Granada?", a: "Con declaración responsable se abre al presentarla, si la actividad no necesita calificación ambiental. Un bar o un restaurante sí la necesita, y el Ayuntamiento tiene hasta tres meses para resolverla desde que la documentación está completa. Un edificio protegido puede alargarlo." },
      { q: "¿Cuánto cuesta el proyecto de una licencia de apertura en Granada?", a: "Para un comercio pequeño, entre 600 y 900 €. Para hostelería con cocina, entre 1.400 y 2.200 €. Las tasas municipales van aparte. Damos presupuesto cerrado después de ver el local." },
    ],
    cordoba: [
      { q: "¿Cómo se tramita la licencia en Córdoba?", a: "Ayuntamiento de Córdoba por sede electrónica. Aplicamos normativa autonómica andaluza y las ordenanzas municipales propias." },
      { q: "¿Qué exigencias tienen los locales en la Judería y casco antiguo?", a: "La Judería es Patrimonio de la Humanidad; los locales del Conjunto Histórico tienen condicionantes patrimoniales y de compatibilidad estética. Para hostelería, salida de humos por cubierta con especial cuidado por estructuras singulares." },
      { q: "¿Trabajáis con almazaras y cooperativas oleícolas?", a: "Sí. Tramitamos licencias de actividad y modificaciones para almazaras y cooperativas con sus particularidades (residuos, alpechín, gestión de subproductos, contraincendios)." },
      { q: "¿Trabajáis en municipios de la provincia?", a: "Sí. Lucena, Puente Genil, Cabra, Montilla, Priego, Aguilar y todos los municipios de la Campiña y la Subbética." },
      { q: "¿Tramitáis terrazas y veladores en Córdoba?", a: "Sí. Las terrazas requieren autorización municipal de ocupación de vía pública, que se tramita en paralelo a la licencia de actividad." },
    ],
    cadiz: [
      { q: "¿Cómo se tramita la licencia en Cádiz?", a: "Ayuntamiento de Cádiz mediante sede electrónica. Aplicamos normativa andaluza y las ordenanzas municipales propias." },
      { q: "¿Qué particularidades tienen los locales en el casco antiguo de Cádiz?", a: "El casco antiguo tiene condicionantes patrimoniales por su valor histórico. Las particularidades estructurales (edificios antiguos, plantas altas, patios interiores) condicionan salida de humos, accesibilidad y contraincendios." },
      { q: "¿Trabajáis con la Bahía de Cádiz: San Fernando, Puerto Real, Puerto?", a: "Sí. Toda la Bahía: San Fernando, Puerto Real, Puerto de Santa María, Jerez, Chiclana, Sanlúcar y municipios costeros." },
      { q: "¿Tramitáis licencias para chiringuitos y locales playa?", a: "Sí. Los chiringuitos requieren autorización de Costas además de la licencia municipal, lo que añade trámites específicos." },
      { q: "¿Cuánto tarda la licencia en Cádiz?", a: "Declaración responsable: apertura inmediata. Licencias previas: 3-6 meses según complejidad." },
    ],
    huelva: [
      { q: "¿Cómo se tramita la licencia en Huelva?", a: "Ayuntamiento de Huelva por sede electrónica. Aplicamos normativa andaluza y, para actividades industriales del Polo Químico, normativa específica de prevención de riesgos químicos y atmósferas explosivas." },
      { q: "¿Trabajáis con naves y locales industriales del Polo Químico?", a: "Sí. Aplicamos requisitos adicionales: ATEX (atmósferas explosivas), gestión de residuos químicos, contraincendios reforzado y planes de emergencia específicos." },
      { q: "¿Trabajáis en la costa: Punta Umbría, Mazagón, Ayamonte?", a: "Sí. Toda la costa onubense incluyendo Punta Umbría, Mazagón, Ayamonte, Lepe, Cartaya, Isla Cristina y Aljaraque." },
      { q: "¿Tramitáis licencias para almacenes de frutos rojos y agroalimentarios?", a: "Sí. Almacenes hortofrutícolas, cámaras frigoríficas, plantas de manipulado y conserveras. Aplicamos requisitos sanitarios, contraincendios y gestión de subproductos." },
      { q: "¿Cuánto tarda la licencia en Huelva?", a: "Por declaración responsable, apertura inmediata. Licencias previas (industria, hostelería con música): 3-6 meses." },
    ],
    jaen: [
      { q: "¿Cómo se tramita la licencia en Jaén?", a: "Ayuntamiento de Jaén por sede electrónica. Aplicamos normativa andaluza para actividades calificadas y particularidades específicas para almazaras y cooperativas oleícolas." },
      { q: "¿Trabajáis con almazaras y cooperativas?", a: "Sí. Es uno de los servicios más demandados en la provincia. Aplicamos requisitos sobre gestión de alpechín, subproductos, contraincendios y atmósferas (silos, depósitos)." },
      { q: "¿Trabajáis en Úbeda, Baeza, Linares, Andújar?", a: "Sí. Toda la provincia incluyendo los principales municipios olivareros y comerciales." },
      { q: "¿Tramitáis licencias para oleoturismo (visitas a almazaras)?", a: "Sí. El oleoturismo combina licencia industrial con licencia turística y, en muchos casos, autorización para visitas y cata. Tramitamos todos los aspectos." },
      { q: "¿Cuánto cuesta la licencia para una almazara?", a: "Depende del tamaño y procesos (almazara, envasadora, biomasa). Para una almazara pequeña parte de 1.500 €. Para cooperativas grandes con biomasa puede superar los 5.000 €. Damos presupuesto cerrado tras visita." },
    ],
    murcia: [
      { q: "¿Cómo se tramita la licencia en Murcia?", a: "Ayuntamiento de Murcia mediante sede electrónica. Aplicamos normativa estatal, autonómica de la Región de Murcia y las ordenanzas municipales propias." },
      { q: "¿Qué exigencias tiene la hostelería en el Centro de Murcia?", a: "El Centro (Trapería, Platería, Cardenal Belluga) tiene condicionantes patrimoniales y aforos compactos. Para bares con cocina, salida de humos por cubierta. Para música, limitador y aislamiento acústico reforzado." },
      { q: "¿Trabajáis en Cartagena, Lorca y resto de la Región?", a: "Sí. Toda la Región de Murcia: Cartagena, Lorca, Molina de Segura, Alcantarilla, Águilas, Mazarrón, San Javier, Yecla, Jumilla, Caravaca." },
      { q: "¿Tramitáis licencias para almacenes y conserveras?", a: "Sí. Almacenes agroalimentarios, conserveras, plantas de manipulado, cámaras frigoríficas. Aplicamos requisitos sanitarios, contraincendios y atmósferas si procede." },
      { q: "¿Cuánto tarda la licencia en Murcia?", a: "Por declaración responsable, apertura inmediata. Para licencias previas: 3-5 meses según complejidad." },
    ],
    almeria: [
      { q: "¿Cómo se tramita la licencia en Almería?", a: "Ayuntamiento de Almería por sede electrónica. Aplicamos normativa andaluza y la ordenanza propia municipal. Con más de cuarenta años tramitando en la provincia, conocemos a fondo los criterios específicos." },
      { q: "¿Trabajáis en El Ejido, Roquetas, Vícar y municipios de la provincia?", a: "Sí. Toda la provincia incluyendo El Ejido, Roquetas de Mar, Vícar, Huércal-Overa, Adra, Berja, Cuevas del Almanzora, Vera, Mojácar y Carboneras. Tenemos landings dedicadas para los principales municipios." },
      { q: "¿Trabajáis con almacenes hortofrutícolas?", a: "Sí. Es uno de los servicios más demandados en Almería. Almacenes de manipulado, cámaras frigoríficas, plantas de envasado. Aplicamos requisitos sanitarios, contraincendios y gestión de residuos." },
      { q: "¿Tramitáis hostelería costera?", a: "Sí. Chiringuitos (con autorización adicional de Costas), bares, restaurantes y locales de música. Aplicamos requisitos acústicos y de salida de humos específicos para zonas costeras y residenciales." },
      { q: "¿Cuánto cuesta el proyecto en Almería?", a: "Desde 600 € para locales pequeños hasta 2.500 € para industrias o hostelería compleja. Visita y presupuesto cerrado tras revisar tu caso." },
      { q: "¿En Almería hace falta licencia de apertura o basta una declaración responsable?", a: "En Almería capital la regla general es la declaración responsable: la ordenanza municipal reserva la licencia de apertura para estructuras desmontables, atracciones de feria, espectáculos ocasionales, actividades en el dominio público y modificaciones de actividades que ya tenían licencia. La declaración responsable se presenta con las obras terminadas y con su documentación técnica." },
      { q: "¿Un bar o un restaurante necesita calificación ambiental?", a: "Sí. El Anexo I de la ley andaluza de calidad ambiental incluye los restaurantes, cafeterías, pubs y bares entre las actividades sometidas a calificación ambiental. Hay que presentar un análisis ambiental con el proyecto técnico, y la calificación se resuelve antes de que la actividad pueda iniciarse con la declaración responsable." },
      { q: "¿Puedo abrir el mismo día que presento la declaración responsable?", a: "Sí, según la ordenanza de Almería: la declaración responsable permite iniciar la actividad desde el día en que se presenta o desde la fecha que indiques, que no puede superar tres meses. El Ayuntamiento la comprueba después y puede pedirte la documentación o visitar el local." },
      { q: "¿Qué pasa con la licencia si cierro el negocio un tiempo?", a: "Si la actividad se suspende o cesa durante más de un año, la licencia de apertura o la declaración responsable caducan, según la ordenanza de Almería. Para reabrir hay que presentar una nueva declaración responsable con la documentación al día." },
    ],
  },
  peritaciones: {
    madrid: [
      { q: "¿Comparecéis ante los juzgados de Madrid?", a: "Sí. Comparecemos para ratificar el informe ante los juzgados de Madrid capital y de los partidos judiciales de la provincia (Móstoles, Alcalá, Getafe, etc.)." },
      { q: "¿Qué tipos de peritaje hacéis con más frecuencia en Madrid?", a: "Patologías constructivas en comunidades de propietarios, humedades, aluminosis, peritajes laborales, accidentes de tráfico, valoraciones por herencias y divorcios, peritajes en obras nuevas (LOE) e incendios." },
      { q: "¿Cuánto tarda un informe pericial en Madrid?", a: "Plazo habitual: 15-30 días desde la visita de inspección. En casos urgentes con plazo procesal ajustado podemos priorizar." },
      { q: "¿Trabajáis con bufetes especializados en derecho de la edificación?", a: "Sí. Bufetes especializados en LOE, derecho de seguros, comunidades de propietarios, derecho laboral y derecho civil. Coordinamos contenido técnico con argumento jurídico." },
      { q: "¿Cuánto cuesta una peritación judicial en Madrid?", a: "Depende del alcance: visita, mediciones, ensayos, ratificación en sala. Damos presupuesto cerrado tras consulta previa." },
    ],
    sevilla: [
      { q: "¿Comparecéis ante los juzgados de Sevilla?", a: "Sí. Sevilla capital y partidos judiciales de la provincia (Dos Hermanas, Alcalá de Guadaíra, Utrera, Écija, Carmona)." },
      { q: "¿Qué peritajes hacéis con más frecuencia en Sevilla?", a: "Patologías en cascos antiguos (humedades, fisuras, aluminosis), peritajes laborales, accidentes, valoraciones, peritajes de obras nuevas e incendios. También peritajes específicos del sector industrial sevillano." },
      { q: "¿Cuánto tarda un informe en Sevilla?", a: "15-30 días desde la visita. Urgencias procesales priorizadas." },
      { q: "¿Trabajáis para aseguradoras?", a: "Sí. Reclamaciones por daños, valoraciones para indemnizaciones, contraperitajes y peritajes contradictorios." },
      { q: "¿Cuánto cuesta una peritación en Sevilla?", a: "Presupuesto cerrado tras consulta previa. Depende del alcance del informe y de si requiere ratificación en sala." },
    ],
    malaga: [
      {
        "q": "¿A qué juzgados vais en la provincia de Málaga?",
        "a": "A los de sus once partidos judiciales: Antequera, Archidona, Coín, Estepona, Fuengirola, Málaga, Marbella, Ronda, Torremolinos, Torrox y Vélez-Málaga."
      },
      {
        "q": "Tengo el juicio cerca, ¿llegáis a tiempo?",
        "a": "Llámanos con la fecha y lo que haya que comprobar. Te decimos si podemos entregar un informe riguroso en ese plazo antes de que nos encargues nada. Si no llegamos, también te lo decimos."
      },
      {
        "q": "¿Cuánto cuesta un perito judicial en Málaga?",
        "a": "Hacemos primero un estudio de la documentación, con un importe que te confirmamos antes de empezar, y después te damos precio cerrado para el informe. El estudio se descuenta si nos lo encargas. La ratificación en juicio y los desplazamientos se presupuestan aparte."
      },
      {
        "q": "¿Trabajáis con despachos de abogados y empresas?",
        "a": "Sí. Hablamos directamente con el despacho o con el departamento jurídico, acordamos qué cuestiones debe contestar el informe y preparamos la ratificación con ellos."
      },
      {
        "q": "¿Peritáis accidentes laborales?",
        "a": "Peritamos la parte técnica: el estado y la idoneidad de la máquina, el equipo o la instalación, y la causa más probable del accidente. No valoramos lesiones, que corresponden a un perito médico."
      },
      {
        "q": "¿Hacéis informes para comunidades de propietarios?",
        "a": "Sí, sobre instalaciones comunes, daños por agua, incendios en garajes y trabajos mal ejecutados. El informe indica la causa, la solución y su coste, para reclamar o para llevarlo a la junta."
      }
    ],
    granada: [
      {
        "q": "¿A qué juzgados vais en la provincia de Granada?",
        "a": "A los de sus nueve partidos judiciales: Almuñécar, Baza, Granada, Guadix, Huéscar, Loja, Motril, Órgiva y Santa Fe."
      },
      {
        "q": "¿Cuánto cuesta un informe pericial en Granada?",
        "a": "Depende de la documentación y de las comprobaciones. Empezamos con un estudio del expediente, con un importe que te confirmamos antes, y después te damos precio cerrado para el informe. Si nos lo encargas, el estudio se descuenta. La ratificación y el desplazamiento van aparte."
      },
      {
        "q": "¿Cuánto tarda?",
        "a": "Entre 15 y 30 días desde la inspección, según el caso. Si tienes que presentar la demanda o contestarla, avísanos de la fecha antes de nada: el informe se aporta con ese escrito."
      },
      {
        "q": "¿Podéis revisar el informe pericial de la otra parte?",
        "a": "Sí. Comprobamos si sus datos y su método sostienen las conclusiones, y te damos un informe propio o preparamos con tu abogado las preguntas para su perito."
      },
      {
        "q": "¿Hacéis peritajes de firmas, médicos o psicológicos en Granada?",
        "a": "No. Solo peritamos asuntos de ingeniería: instalaciones, maquinaria, accidentes, incendios, vehículos, daños y valoraciones. Para lo demás necesitas un perito con esa titulación."
      },
      {
        "q": "¿Tengo que tener abogado para encargar el informe?",
        "a": "No para encargarlo. Muchas veces el informe sirve para reclamar o negociar antes del juicio. Si ya tienes abogado, lo mejor es que hablemos con él para ajustar el alcance."
      }
    ],
    cordoba: [
      { q: "¿Comparecéis ante los juzgados de Córdoba?", a: "Sí. Córdoba capital y partidos judiciales de la provincia (Lucena, Puente Genil, Cabra, Montilla, Priego)." },
      { q: "¿Qué peritajes hacéis en Córdoba?", a: "Patologías en cascos patrimoniales, peritajes industriales en polígonos, peritajes oleícolas (almazaras, cooperativas), accidentes laborales, valoraciones e incendios." },
      { q: "¿Trabajáis con almazaras y cooperativas?", a: "Sí. Peritajes de daños, incendios, gestión de subproductos, valoraciones para herencias en familias propietarias." },
      { q: "¿Cuánto tarda el informe?", a: "15-30 días desde la visita. Urgencias procesales priorizadas." },
      { q: "¿Cuánto cuesta?", a: "Presupuesto cerrado tras consulta previa." },
    ],
    cadiz: [
      { q: "¿Comparecéis ante los juzgados de Cádiz y la Bahía?", a: "Sí. Cádiz capital, San Fernando, Puerto Real, Puerto de Santa María, Jerez, Chiclana, Sanlúcar y partidos judiciales de la provincia." },
      { q: "¿Qué peritajes hacéis en Cádiz?", a: "Patologías costeras (humedades, salinidad), peritajes portuarios e industriales (Bahía), peritajes pesqueros, accidentes laborales y valoraciones." },
      { q: "¿Trabajáis con peritajes de embarcaciones?", a: "Trabajamos con embarcaciones civiles (no náutica de recreo de competición). Daños en cascos, valoraciones, peritajes laborales en sector pesquero." },
      { q: "¿Cuánto tarda y cuánto cuesta?", a: "15-30 días. Presupuesto cerrado tras consulta previa." },
      { q: "¿Trabajáis con aseguradoras de la zona?", a: "Sí. Reclamaciones por daños, contraperitajes, peritajes contradictorios." },
    ],
    huelva: [
      { q: "¿Comparecéis ante los juzgados de Huelva?", a: "Sí. Huelva capital y partidos judiciales de la provincia." },
      { q: "¿Qué peritajes hacéis en Huelva?", a: "Peritajes industriales (Polo Químico), agroalimentarios (fresa, frutos rojos), accidentes laborales, patologías constructivas costeras y valoraciones." },
      { q: "¿Trabajáis con instalaciones del Polo Químico?", a: "Sí. Peritajes de daños, incendios, fugas, atmósferas explosivas y reclamaciones contra empresas industriales." },
      { q: "¿Cuánto tarda y cuánto cuesta?", a: "15-30 días. Presupuesto cerrado tras consulta previa." },
      { q: "¿Trabajáis con aseguradoras?", a: "Sí. Reclamaciones, contraperitajes y valoraciones para indemnizaciones." },
    ],
    jaen: [
      { q: "¿Comparecéis ante los juzgados de Jaén?", a: "Sí. Jaén capital y partidos judiciales (Úbeda, Baeza, Linares, Andújar, Martos)." },
      { q: "¿Qué peritajes hacéis en Jaén?", a: "Peritajes oleícolas (almazaras, cooperativas, fincas), accidentes laborales del olivar, daños en explotaciones, valoraciones e incendios." },
      { q: "¿Trabajáis con peritajes del sector oleícola?", a: "Sí. Es uno de nuestros nichos. Peritajes de calidad del aceite, daños en almacenes, accidentes en almazaras, valoraciones de explotaciones." },
      { q: "¿Cuánto tarda y cuánto cuesta?", a: "15-30 días. Presupuesto cerrado tras consulta previa." },
      { q: "¿Trabajáis con accidentes laborales en olivar?", a: "Sí. Caídas, atropellos por maquinaria, accidentes con varas y vibradores. Peritajes técnicos rigurosos para procedimientos laborales." },
    ],
    murcia: [
      { q: "¿Comparecéis ante los juzgados de Murcia?", a: "Sí. Murcia capital, Cartagena, Lorca, Molina de Segura y partidos judiciales de la Región." },
      { q: "¿Qué peritajes hacéis en Murcia?", a: "Patologías constructivas, peritajes agroalimentarios (huerta, conservas, almacenes), accidentes laborales, valoraciones e incendios industriales." },
      { q: "¿Trabajáis con peritajes del sector conservero?", a: "Sí. Peritajes de incendios, daños en instalaciones, accidentes laborales, contaminación cruzada, gestión de subproductos." },
      { q: "¿Cuánto tarda el informe?", a: "15-30 días desde la visita." },
      { q: "¿Cuánto cuesta?", a: "Presupuesto cerrado tras consulta previa." },
    ],
    almeria: [
      {
        "q": "¿Qué diferencia hay entre perito de parte y perito judicial?",
        "a": "Al perito de parte lo contratas tú y su informe lo aporta tu abogado. Al perito judicial lo designa el juzgado. Actuamos en los dos casos, y en los dos ratificamos el informe en la vista si nos citan."
      },
      {
        "q": "¿A qué juzgados vais en la provincia de Almería?",
        "a": "A los de sus ocho partidos judiciales: Almería, Berja, El Ejido, Huércal-Overa, Purchena, Roquetas de Mar, Vélez-Rubio y Vera."
      },
      {
        "q": "¿Qué tipo de informes periciales hacéis en Almería?",
        "a": "Los de ingeniería: accidentes con maquinaria, incendios, instalaciones, daños en naves e invernaderos, averías, vehículos y valoraciones. Si tu asunto es de otra materia, te lo decimos en la primera llamada."
      },
      {
        "q": "¿Peritáis daños en invernaderos y almacenes?",
        "a": "Sí. Daños por viento, granizo o agua, fallos de estructura e instalaciones, y accidentes con equipos. Conviene llamar cuanto antes, antes de retirar o reparar nada."
      },
      {
        "q": "¿Cuánto tarda el informe pericial?",
        "a": "Lo habitual es de 15 a 30 días desde la inspección. Si hay una fecha del juzgado, dínosla al llamar y te confirmamos si llegamos."
      },
      {
        "q": "¿Cuánto cuesta un perito en Almería?",
        "a": "Primero hacemos un estudio de la documentación, con un importe que te confirmamos antes de empezar. Con eso te damos precio cerrado para el informe, y el estudio se descuenta si nos lo encargas. La ratificación en juicio va aparte."
      }
    ],
  },
  tasaciones: {
    madrid: [
      { q: "¿Para qué casos hacéis tasaciones en Madrid?", a: "Herencias y donaciones (ISD), divorcios y separaciones, procedimientos judiciales, ventas entre particulares, operaciones financieras, valoraciones para Hacienda (ITP, Patrimonio) y procedimientos administrativos." },
      { q: "¿Qué tipos de bienes tasamos?", a: "Viviendas, locales, oficinas, naves industriales, plazas de garaje, trasteros, suelo urbano y rural, maquinaria industrial, vehículos clásicos." },
      { q: "¿Son válidas para Hacienda y juzgados?", a: "Sí. Nuestras tasaciones están firmadas por ingeniero técnico colegiado con plena validez ante notarios, juzgados, Hacienda, AEAT, Patrimonio y procedimientos administrativos." },
      { q: "¿Cuánto cuesta una tasación en Madrid?", a: "Tasación de vivienda: desde 250 €. Naves y locales: desde 400 €. Maquinaria: según complejidad. Damos presupuesto cerrado tras consulta previa." },
      { q: "¿Cuánto tarda?", a: "Habitualmente 7-15 días desde la visita de inspección." },
    ],
    sevilla: [
      { q: "¿Para qué casos hacéis tasaciones en Sevilla?", a: "Herencias, divorcios, procedimientos judiciales, operaciones financieras, Hacienda e ITP. Especial demanda por inmuebles en cascos históricos con condicionantes patrimoniales." },
      { q: "¿Qué tipos de bienes tasamos?", a: "Viviendas, locales, oficinas, naves del polígono, suelo, maquinaria, vehículos clásicos. También inmuebles en zonas patrimoniales." },
      { q: "¿Son válidas para Hacienda y juzgados?", a: "Sí, plena validez legal." },
      { q: "¿Cuánto cuesta?", a: "Vivienda desde 250 €. Locales desde 350 €. Naves desde 450 €. Presupuesto cerrado tras consulta previa." },
      { q: "¿Trabajáis con peritos de la Junta de Andalucía?", a: "Sí. Conocemos los criterios de Hacienda autonómica y aplicamos métodos de valoración aceptados por la Administración." },
    ],
    malaga: [
      { q: "¿Tasáis inmuebles costeros de la Costa del Sol?", a: "Sí. Es uno de nuestros nichos: viviendas costeras, apartamentos turísticos, locales en zonas turísticas, urbanizaciones en Marbella, Estepona, Fuengirola, Torremolinos." },
      { q: "¿Trabajáis para herederos extranjeros?", a: "Sí. Tasaciones para herencias internacionales con propiedades en Costa del Sol. Coordinamos con notarios y abogados internacionales." },
      { q: "¿Son válidas para Hacienda?", a: "Sí. Plena validez ante AEAT, Junta de Andalucía, juzgados y notarios." },
      { q: "¿Cuánto cuesta una tasación en Málaga?", a: "Desde 250 € para vivienda estándar. Inmuebles costeros y de lujo: presupuesto a medida. Damos presupuesto cerrado." },
      { q: "¿Cuánto tarda?", a: "7-15 días desde la inspección." },
    ],
    granada: [
      { q: "¿Tasáis inmuebles en cascos protegidos como Albayzín?", a: "Sí. Los inmuebles en Conjunto Histórico tienen particularidades de valoración (protección, restricciones de obra). Aplicamos métodos específicos para estos bienes." },
      { q: "¿Qué otros bienes tasáis en Granada?", a: "Viviendas, locales, suelo rural, fincas, maquinaria agrícola, almacenes, naves." },
      { q: "¿Son válidas para Hacienda?", a: "Sí, plena validez ante AEAT, Junta de Andalucía y notarios." },
      { q: "¿Cuánto cuesta?", a: "Desde 250 €. Presupuesto cerrado tras consulta previa." },
      { q: "¿Cuánto tarda?", a: "7-15 días desde la inspección." },
    ],
    cordoba: [
      { q: "¿Tasáis inmuebles en la Judería y casco antiguo?", a: "Sí. Aplicamos métodos específicos para inmuebles con protección patrimonial." },
      { q: "¿Trabajáis con fincas olivareras y agrícolas?", a: "Sí. Tasaciones de explotaciones agrícolas, olivar, almazaras, cooperativas y maquinaria del sector." },
      { q: "¿Para qué casos?", a: "Herencias, divorcios, ventas, Hacienda, operaciones financieras, procedimientos judiciales." },
      { q: "¿Cuánto cuesta?", a: "Desde 250 € vivienda. Fincas y explotaciones: presupuesto a medida según extensión." },
      { q: "¿Cuánto tarda?", a: "7-15 días desde la inspección." },
    ],
    cadiz: [
      { q: "¿Tasáis inmuebles costeros e instalaciones portuarias?", a: "Sí. Inmuebles costeros, naves industriales de la Bahía, instalaciones portuarias y embarcaciones civiles." },
      { q: "¿Trabajáis con Jerez y resto de la provincia?", a: "Sí. Toda la provincia incluyendo Jerez, Bahía, Costa Noroeste y Sierra." },
      { q: "¿Son válidas para Hacienda?", a: "Sí, plena validez." },
      { q: "¿Cuánto cuesta?", a: "Desde 250 € para vivienda. Embarcaciones y naves: presupuesto a medida." },
      { q: "¿Cuánto tarda?", a: "7-15 días desde la inspección." },
    ],
    huelva: [
      { q: "¿Tasáis instalaciones industriales del Polo Químico?", a: "Sí. Instalaciones industriales, naves, maquinaria, depósitos, infraestructuras." },
      { q: "¿Trabajáis con fincas agrícolas de fresa y frutos rojos?", a: "Sí. Tasaciones de explotaciones, plantas de manipulado, cámaras frigoríficas." },
      { q: "¿Son válidas para Hacienda?", a: "Sí, plena validez." },
      { q: "¿Cuánto cuesta?", a: "Desde 250 € vivienda. Instalaciones industriales: presupuesto a medida." },
      { q: "¿Cuánto tarda?", a: "7-15 días desde la inspección." },
    ],
    jaen: [
      { q: "¿Tasáis fincas olivareras y almazaras?", a: "Sí. Es uno de nuestros nichos en la provincia. Aplicamos métodos específicos del sector oleícola (rendimiento, calidad del aceite, edad del olivar)." },
      { q: "¿Trabajáis con maquinaria oleícola?", a: "Sí. Tasaciones de almazaras, líneas de extracción, depósitos, envasadoras." },
      { q: "¿Son válidas para Hacienda?", a: "Sí, plena validez." },
      { q: "¿Cuánto cuesta?", a: "Desde 250 € vivienda. Fincas olivareras: presupuesto a medida según extensión." },
      { q: "¿Cuánto tarda?", a: "7-15 días desde la inspección." },
    ],
    murcia: [
      { q: "¿Tasáis fincas agrícolas y conserveras?", a: "Sí. Fincas de huerta, almacenes, conserveras, plantas de manipulado, cámaras frigoríficas." },
      { q: "¿Trabajáis con maquinaria industrial?", a: "Sí. Maquinaria conservera, agrícola, frío industrial, líneas de envasado." },
      { q: "¿Son válidas para Hacienda?", a: "Sí, plena validez ante AEAT y CARM." },
      { q: "¿Cuánto cuesta?", a: "Desde 250 € vivienda. Industria: presupuesto a medida." },
      { q: "¿Cuánto tarda?", a: "7-15 días desde la inspección." },
    ],
    almeria: [
      { q: "¿Hacéis tasaciones hipotecarias?", a: "No. Abaco no es sociedad de tasación homologada por el Banco de España, así que no emitimos tasación para solicitar un préstamo. Hacemos tasaciones periciales para herencias, divorcios, Hacienda y juzgado." },
      { q: "¿Tasáis invernaderos y explotaciones agrícolas?", a: "Sí. Es uno de nuestros nichos desde 1983. Invernaderos, plantas de manipulado, cámaras frigoríficas, almacenes hortofrutícolas y maquinaria agraria." },
      { q: "¿Trabajáis con inmuebles costeros?", a: "Sí. Viviendas costeras de Cabo de Gata, Aguadulce, Roquetas, Mojácar, Vera." },
      { q: "¿Son válidas para Hacienda?", a: "Sí, plena validez ante AEAT, Junta de Andalucía, notarios y juzgados." },
      { q: "¿Cuánto cuesta?", a: "Desde 250 € vivienda. Invernaderos y explotaciones: presupuesto a medida." },
      { q: "¿Cuánto tarda?", a: "7-15 días desde la inspección." },
    ],
  },
};

export function getCityBySlug(slug: string): CityData | undefined {
  return CITIES.find((c) => c.slug === slug);
}
