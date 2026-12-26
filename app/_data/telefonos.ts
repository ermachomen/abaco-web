// Teléfono general de la web y teléfono propio de las páginas de peritaciones. El WhatsApp es el mismo en todas.
export type Telefono = { tel: string; wa: string; texto: string };

export const TELEFONO: Telefono = { tel: "+34670607830", wa: "34687465486", texto: "670 607 830" };
export const TELEFONO_PERITACIONES: Telefono = { tel: "+34687465486", wa: "34687465486", texto: "687 465 486" };

export function telefonoDeRuta(ruta: string | null): Telefono {
  return /^\/(peritaciones|perito)-/.test(ruta ?? "") ? TELEFONO_PERITACIONES : TELEFONO;
}
