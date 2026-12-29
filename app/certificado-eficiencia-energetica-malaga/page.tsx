import CertificadoEnergetico, { PRECIO, metadatosCertificado, type PaginaCertificado } from "../components/CertificadoEnergetico";

const p: PaginaCertificado = {
  path: "/certificado-eficiencia-energetica-malaga",
  titulo: "Certificado Energético en Málaga desde 50 € + IVA",
  descripcion: "Certificado energético en Málaga y Costa del Sol para vender o alquilar piso, villa o local: visita, cálculo y registro en la Junta. Desde 50 € + IVA.",
  h1: "Certificado energético en Málaga",
  entrada: "Certificados de eficiencia energética para pisos, villas, apartamentos y locales de Málaga y la Costa del Sol, con la visita y el registro incluidos en un precio cerrado.",
  intro: [
    "Si vendes o alquilas una vivienda en Málaga, la calificación energética tiene que aparecer ya en el anuncio. Visitamos el inmueble, calculamos su letra y registramos el certificado en la Junta de Andalucía.",
    "Con el clima de Málaga, la refrigeración y el agua caliente pesan más que la calefacción. Los toldos, el vidrio de los ventanales y el equipo de aire acondicionado son lo que más mueve la letra.",
  ],
  bloques: [
    ["Apartamentos de la costa", "Para venta o alquiler. Si tienes varios iguales en un mismo edificio, estudiamos certificarlos juntos."],
    ["Villas y chalets", "Más superficie, varias plantas, piscina y equipos distintos por zonas. Medimos la vivienda completa y separamos lo que cuenta de lo que no."],
    ["Pisos en la capital", "Cada vez que entra un inquilino nuevo tiene que haber un certificado en vigor. La etiqueta se une al contrato."],
    ["Propietarios que viven fuera", "Organizamos la visita con la inmobiliaria o con quien tenga la llave y te lo enviamos todo firmado digitalmente."],
    ["Locales y oficinas", "Para el traspaso, la venta o el alquiler. Si además abres un negocio, lo coordinamos con la licencia de apertura."],
    ["Hoteles, comercios y centros de más de 500 m²", "Necesitan el certificado aunque no se vendan ni se alquilen, y exhiben la etiqueta a la vista del público."],
  ],
  apartados: [
    ["Qué suele bajar la letra en Málaga", ["Los grandes ventanales sin protección solar y las terrazas cerradas con vidrio sencillo. También los termos eléctricos y los aparatos de aire acondicionado antiguos.", "Un toldo fijo, una lámina o un vidrio con control solar y una bomba de calor para el agua caliente suelen estar entre las mejoras recomendadas."]],
    ["Para inmobiliarias y administradores", ["Si gestionas varias viviendas, agrupamos las visitas por zona, damos un precio por conjunto y te entregamos cada certificado y su etiqueta con la referencia de tu anuncio."]],
  ],
  faqs: [
    ["¿Cuánto cuesta un certificado energético en Málaga?", `El precio es ${PRECIO}. Depende de los metros, del tipo de inmueble y de dónde esté. Mándanos la dirección y la superficie por WhatsApp y te damos un precio cerrado.`],
    ["¿Vais a la Costa del Sol y al interior?", "Sí, a la capital, la Costa del Sol, la Axarquía y el interior de la provincia. La visita al inmueble es obligatoria y va incluida en el precio."],
    ["¿Dónde se registra?", "En el registro de certificados de la Junta de Andalucía. Con tu autorización lo presentamos nosotros y te entregamos la etiqueta registrada."],
    ["¿Cuánto dura el certificado?", "Hasta diez años. Si la calificación es G, hasta cinco."],
    ["¿Puedo encargarlo si no estoy en España?", "Sí. Nos autorizas por escrito, coordinamos la visita con quien tenga la llave y recibes el certificado registrado y la etiqueta por correo electrónico."],
  ],
  zona: [
    { "@type": "City", name: "Málaga" },
    { "@type": "AdministrativeArea", name: "Provincia de Málaga" },
  ],
  relacionados: [
    ["Tasaciones en Málaga", "/tasaciones-malaga"],
    ["Licencia de apertura en Málaga", "/licencia-actividad-malaga"],
    ["Perito en Málaga", "/peritaciones-malaga"],
    ["Homologación de vehículos en Málaga", "/homologacion-vehiculos-malaga"],
  ],
};

export const metadata = metadatosCertificado(p);

export default function Page() {
  return <CertificadoEnergetico p={p} />;
}
