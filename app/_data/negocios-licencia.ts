/**
 * Trámite por tipo de negocio, en el orden de los modelos de app/_3d/local.js.
 * Fuente: Anexo I de la Ley 7/2007 (GICA, consolidado de 20-03-2026), Ley 12/2012 y
 * ordenanza de apertura de Almería. Válido para Almería capital.
 */
export type Negocio = { nombre: string; asunto: string; capa: string; tramite: string; texto: string; enlace: string; href: string };

export const NEGOCIOS_ALMERIA: Negocio[] = [
  { nombre: "Bar o restaurante", asunto: "Licencia para bar o restaurante en Almería", capa: "Salida de humos", tramite: "Calificación ambiental y declaración responsable", texto: "La calificación se resuelve antes de abrir y el Ayuntamiento tiene hasta tres meses. Lo primero es comprobar la salida de humos y el ruido.", enlace: "Licencia de bar o restaurante", href: "/licencia-bar-restaurante-almeria" },
  { nombre: "Tienda", asunto: "Licencia para tienda en Almería", capa: "Accesibilidad", tramite: "Declaración responsable, sin licencia previa", texto: "Hasta 750 m² de exposición y venta. Alimentación fresca, congelados y droguería añaden la declaración de efectos ambientales.", enlace: "Licencia de local comercial", href: "/licencia-apertura-local-comercial-almeria" },
  { nombre: "Peluquería o estética", asunto: "Licencia para peluquería o estética en Almería", capa: "Renovación de aire", tramite: "Declaración responsable, sin calificación ambiental", texto: "Puedes abrir el día en que se presenta, con el proyecto de actividad y el certificado del técnico ya preparados.", enlace: "Licencia de peluquería o estética", href: "/licencia-apertura-peluqueria-almeria" },
  { nombre: "Taller", asunto: "Licencia para taller en Almería", capa: "Extracción de gases", tramite: "Depende de la superficie: el límite está en 250 m²", texto: "Hasta 250 m² construidos basta la declaración de efectos ambientales. Por encima hace falta calificación ambiental.", enlace: "Licencia de taller mecánico", href: "/licencia-apertura-taller-almeria" },
  { nombre: "Gimnasio", asunto: "Licencia para gimnasio en Almería", capa: "Aislamiento acústico", tramite: "Calificación ambiental desde 150 personas o más de 500 m²", texto: "Por debajo de esas medidas se resuelve con la declaración de efectos ambientales. El ruido hacia las viviendas decide el proyecto.", enlace: "Licencia de gimnasio", href: "/licencia-apertura-gimnasio-almeria" },
  { nombre: "Clínica o consulta", asunto: "Licencia para clínica o consulta en Almería", capa: "Aseo accesible", tramite: "Trámite municipal y autorización sanitaria", texto: "Preparamos la documentación del local para el Ayuntamiento y la coordinamos con la autorización de la Junta de Andalucía.", enlace: "Licencia de clínica o consulta", href: "/licencia-apertura-clinica-almeria" },
];
