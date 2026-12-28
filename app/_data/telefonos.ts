// Teléfono general de la web y teléfonos propios de las páginas de peritaciones y de fichas técnicas.
export type Telefono = { tel: string; wa: string; texto: string };

export const TELEFONO: Telefono = { tel: "+34670607830", wa: "34687465486", texto: "670 607 830" };
export const TELEFONO_PERITACIONES: Telefono = { tel: "+34687465486", wa: "34687465486", texto: "687 465 486" };
export const TELEFONO_FICHAS: Telefono = { tel: "+34620070349", wa: "34620070349", texto: "620 070 349" };

export function telefonoDeRuta(ruta: string | null): Telefono {
  if (/^\/(fichas-tecnicas|ficha-tecnica-reducida)(-|\/|$)/.test(ruta ?? "")) return TELEFONO_FICHAS;
  return /^\/(peritaciones|perito)-/.test(ruta ?? "") ? TELEFONO_PERITACIONES : TELEFONO;
}
