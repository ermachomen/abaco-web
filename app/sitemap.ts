import type { MetadataRoute } from "next";
import { CITIES } from "./_data/cities";
import { MUNICIPIOS_ALMERIA } from "./_data/almeria-municipios";

const siteUrl = "https://www.ingenierial.es";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const alt = (path: string) => ({
    languages: { "es-ES": `${siteUrl}${path}` },
  });

  const municipioLandings = MUNICIPIOS_ALMERIA.map((m) => ({
    url: `${siteUrl}/licencia-actividad-${m.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.75,
    alternates: alt(`/licencia-actividad-${m.slug}`),
  }));

  const legalizacionSilo = [
    "proyecto-electrico-nave-industrial-almeria",
    "legalizacion-nave-industrial-almeria",
    "legalizacion-nave-industrial-el-ejido",
    "legalizacion-nave-industrial-huercal-de-almeria",
    "legalizacion-nave-industrial-vicar",
    "legalizacion-nave-industrial-nijar",
    "legalizacion-nave-industrial-roquetas-de-mar",
    "legalizacion-nave-industrial-huercal-overa",
    "legalizacion-nave-industrial-albox",
    "legalizacion-instalaciones-electricas-almeria",
    "boletin-electrico-almeria",
    "legalizacion-alta-tension-almeria",
    "legalizacion-climatizacion-almeria",
    "legalizacion-contra-incendios-almeria",
    "legalizacion-placas-solares-almeria",
    "registro-industrial-almeria",
  ].map((slug) => ({
    url: `${siteUrl}/${slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
    alternates: alt(`/${slug}`),
  }));

  const peritacionesEspecialidades = [
    "perito-danos-invernadero-almeria",
    "perito-ingeniero-industrial-almeria",
    "perito-seguros-almeria",
    "perito-judicial-almeria",
    "perito-vehiculos-almeria",
    "perito-humedades-vicios-ocultos-almeria",
    "perito-incendios-almeria",
    "perito-accidentes-almeria",
  ].map((slug) => ({
    url: `${siteUrl}/${slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
    alternates: alt(`/${slug}`),
  }));

  const tasacionesEspecialidades = [
    "tasacion-pericial-contradictoria-almeria",
    "tasacion-herencia-divorcio-almeria",
    "tasacion-inmobiliaria-almeria",
    "tasacion-maquinaria-industrial-almeria",
    "tasacion-nave-industrial-almeria",
    "tasacion-vehiculos-almeria",
    "precio-tasacion-almeria",
    "tasacion-agricola-almeria",
    "tasaciones-el-ejido",
    "tasaciones-nijar",
  ].map((slug) => ({
    url: `${siteUrl}/${slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
    alternates: alt(`/${slug}`),
  }));

  const vehiculosAlmeria = [
    "homologacion-vehiculos-almeria",
    "ficha-tecnica-reducida-almeria",
    "homologacion-camper-almeria",
    "homologacion-enganche-remolque-almeria",
  ].map((slug) => ({
    url: `${siteUrl}/${slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
    alternates: alt(`/${slug}`),
  }));

  const licenciasSubtemas = [
    "proyecto-de-actividad-almeria",
    "declaracion-responsable-actividad-almeria",
    "cambio-titularidad-licencia-actividad-almeria",
    "licencia-discoteca-pub-almeria",
    "licencia-apertura-negocios-almeria",
    "licencia-apertura-clinica-almeria",
    "licencia-apertura-taller-almeria",
    "licencia-apertura-local-comercial-almeria",
    "licencia-apertura-gimnasio-almeria",
    "licencia-apertura-peluqueria-almeria",
    "licencia-apertura-academia-almeria",
    "licencia-apertura-oficina-almeria",
    "calificacion-ambiental-almeria",
  ].map((slug) => ({
    url: `${siteUrl}/${slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
    alternates: alt(`/${slug}`),
  }));

  const agroIndustrial = [
    "proyecto-almacen-hortofruticola-almeria",
    "legalizacion-camara-frigorifica-almeria",
    "fotovoltaica-riego-agricola-almeria",
    "legalizacion-nave-agricola-almeria",
  ].map((slug) => ({
    url: `${siteUrl}/${slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.85,
    alternates: alt(`/${slug}`),
  }));

  const granadaMalaga = [
    "homologacion-vehiculos-malaga",
    "homologacion-camper-malaga",
    "ficha-tecnica-reducida-malaga",
    "licencia-bar-restaurante-malaga",
    "licencia-actividad-velez-malaga",
    "homologacion-vehiculos-granada",
    "homologacion-camper-granada",
    "licencia-bar-restaurante-granada",
    "precio-licencia-actividad-malaga",
    "precio-licencia-actividad-granada",
  ].map((slug) => ({
    url: `${siteUrl}/${slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.85,
    alternates: alt(`/${slug}`),
  }));

  const cityLandings = CITIES.flatMap((c) => [
    {
      url: `${siteUrl}/licencia-actividad-${c.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.85,
      alternates: alt(`/licencia-actividad-${c.slug}`),
    },
    {
      url: `${siteUrl}/peritaciones-${c.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.85,
      alternates: alt(`/peritaciones-${c.slug}`),
    },
    {
      url: `${siteUrl}/tasaciones-${c.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
      alternates: alt(`/tasaciones-${c.slug}`),
    },
  ]);

  return [
    // ── Home ──
    {
      url: siteUrl,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 1,
      alternates: alt("/"),
    },

    // ── Hubs de servicio ──
    {
      url: `${siteUrl}/licencia-de-actividad`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.95,
      alternates: alt("/licencia-de-actividad"),
    },
    {
      url: `${siteUrl}/peritaciones-judiciales`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.95,
      alternates: alt("/peritaciones-judiciales"),
    },
    {
      url: `${siteUrl}/tasaciones`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.95,
      alternates: alt("/tasaciones"),
    },
    {
      url: `${siteUrl}/ficha-tecnica-reducida`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.95,
      alternates: alt("/ficha-tecnica-reducida"),
    },
    {
      url: `${siteUrl}/fichas-tecnicas`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
      alternates: alt("/fichas-tecnicas"),
    },
    {
      url: `${siteUrl}/proyecto-de-actividad`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
      alternates: alt("/proyecto-de-actividad"),
    },
    {
      url: `${siteUrl}/ingenieria-industrial-almeria`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
      alternates: alt("/ingenieria-industrial-almeria"),
    },
    {
      url: `${siteUrl}/legalizacion-instalaciones-almeria`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
      alternates: alt("/legalizacion-instalaciones-almeria"),
    },
    {
      url: `${siteUrl}/proyecto-nave-industrial`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
      alternates: alt("/proyecto-nave-industrial"),
    },
    {
      url: `${siteUrl}/proyecto-nave-industrial-almeria`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
      alternates: alt("/proyecto-nave-industrial-almeria"),
    },

    // ── Landings de vehículos ──
    {
      url: `${siteUrl}/homologacion-coche-importado`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
      alternates: alt("/homologacion-coche-importado"),
    },
    {
      url: `${siteUrl}/homologacion-coche-usa`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
      alternates: alt("/homologacion-coche-usa"),
    },
    {
      url: `${siteUrl}/pasar-itv-coche-extranjero`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
      alternates: alt("/pasar-itv-coche-extranjero"),
    },
    {
      url: `${siteUrl}/homologacion-vehiculo-historico`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
      alternates: alt("/homologacion-vehiculo-historico"),
    },
    {
      url: `${siteUrl}/homologacion-reforma-vehiculo`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
      alternates: alt("/homologacion-reforma-vehiculo"),
    },

    // ── Landings de licencia long-tail ya existentes (Almería sub-zonas) ──
    {
      url: `${siteUrl}/licencia-bar-restaurante-almeria`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.75,
      alternates: alt("/licencia-bar-restaurante-almeria"),
    },
    {
      url: `${siteUrl}/precio-licencia-actividad-almeria`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.75,
      alternates: alt("/precio-licencia-actividad-almeria"),
    },
    {
      url: `${siteUrl}/guia-licencia-actividad`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
      alternates: alt("/guia-licencia-actividad"),
    },

    // ── Landings por municipio de Almería ──
    ...municipioLandings,

    // ── Silo de legalización de instalaciones ──
    ...legalizacionSilo,

    // ── Peritaciones especializadas ──
    ...peritacionesEspecialidades,

    // ── Tasaciones especializadas ──
    ...tasacionesEspecialidades,

    // ── Homologación de vehículos (Almería) ──
    ...vehiculosAlmeria,

    // ── Licencias: subtemas (Almería) ──
    ...licenciasSubtemas,

    // ── Clúster agro-industrial (Almería) ──
    ...agroIndustrial,
    ...granadaMalaga,

    // ── 30 landings por capital ──
    ...cityLandings,

    // ── Informes periciales, certificados energéticos y mapa ──
    ...([["informes-periciales", 0.95], ["certificado-eficiencia-energetica", 0.95], ["certificado-eficiencia-energetica-almeria", 0.85], ["certificado-eficiencia-energetica-granada", 0.85], ["certificado-eficiencia-energetica-malaga", 0.85], ["mapa-web", 0.3]] as const).map(([slug, priority]) => ({
      url: `${siteUrl}/${slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority,
      alternates: alt(`/${slug}`),
    })),

    // ── Páginas legales ──
    {
      url: `${siteUrl}/aviso-legal`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.2,
      alternates: alt("/aviso-legal"),
    },
    {
      url: `${siteUrl}/politica-privacidad`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.2,
      alternates: alt("/politica-privacidad"),
    },
    {
      url: `${siteUrl}/politica-cookies`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.2,
      alternates: alt("/politica-cookies"),
    },
  ];
}
