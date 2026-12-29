/**
 * Páginas de servicio que se enseñan a quien entra por la portada: menú, portada y pie.
 * Las páginas por municipio o zona no se listan aquí: se enlazan entre ellas, están en el sitemap y en /mapa-web.
 * Ninguna página de esta parte nombra ciudades ni enlaza a /mapa-web (<SiteFooter nacional />).
 */
export const CABECERAS = [
  ["Naves", "/proyecto-nave-industrial"],
  ["Licencias de apertura", "/licencia-de-actividad"],
  ["Peritaciones", "/informes-periciales"],
  ["Tasaciones", "/tasaciones"],
  ["Certificado energético", "/certificado-eficiencia-energetica"],
  ["Vehículos", "/fichas-tecnicas"],
] as const;
