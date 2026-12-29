import CertificadoEnergetico, { PRECIO, metadatosCertificado, type PaginaCertificado } from "../components/CertificadoEnergetico";

const p: PaginaCertificado = {
  path: "/certificado-eficiencia-energetica-granada",
  titulo: "Certificado Energético en Granada desde 50 € + IVA",
  descripcion: "Certificado energético en Granada y provincia para vender o alquilar piso, casa o local: visita, cálculo y registro en la Junta de Andalucía. Desde 50 € + IVA.",
  h1: "Certificado energético en Granada",
  entrada: "Certificados de eficiencia energética para pisos, casas, locales y edificios de Granada y su provincia, con la visita y el registro incluidos en un precio cerrado.",
  intro: [
    "Para vender o alquilar un piso en Granada necesitas el certificado de eficiencia energética antes de publicar el anuncio. Visitamos el inmueble, calculamos su letra y lo registramos en la Junta de Andalucía.",
    "En Granada manda el invierno: la calefacción pesa más en la letra que el aire acondicionado. Por eso las recomendaciones suelen ir a las ventanas, al aislamiento de fachada y cubierta y al cambio de la caldera.",
  ],
  bloques: [
    ["Pisos de estudiantes", "Cuando entra un inquilino nuevo tiene que haber un certificado en vigor. Conviene dejarlo hecho en verano, antes del cambio de curso."],
    ["Pisos y casas en venta", "En la capital, el área metropolitana y el resto de la provincia. El certificado registrado y la etiqueta acompañan al contrato."],
    ["Casas del casco histórico", "Muros gruesos, patios y carpinterías de madera: se miden tal como son, sin aplicar valores de un piso moderno."],
    ["Casas de montaña y segundas residencias", "Con chimenea, estufa de pellets, gasóleo o radiadores eléctricos. El tipo de calefacción cambia mucho el resultado."],
    ["Locales y oficinas", "Para el traspaso, la venta o el alquiler. Si además abres un negocio, lo coordinamos con la licencia de apertura."],
    ["Hoteles, comercios y centros de más de 500 m²", "Necesitan el certificado aunque no se vendan ni se alquilen, y exhiben la etiqueta a la vista del público."],
  ],
  apartados: [
    ["Qué suele bajar la letra en Granada", ["En los bloques sin aislamiento, las pérdidas por fachada y ventanas son las que más pesan. Un último piso bajo cubierta o una vivienda que da al norte pueden quedar por debajo de otra igual del mismo edificio.", "La calefacción central, la caldera de gas y los radiadores eléctricos dan resultados muy distintos. En la visita anotamos el modelo y el año del equipo."]],
    ["Casas cueva y viviendas singulares", ["Una casa cueva mantiene una temperatura muy estable y no se puede calcular como un piso entre medianeras. Tomamos datos del terreno, la fachada y la ventilación para que el certificado refleje cómo es de verdad."]],
  ],
  faqs: [
    ["¿Cuánto cuesta un certificado energético en Granada?", `El precio es ${PRECIO}. Depende de los metros, del tipo de inmueble y de dónde esté. Mándanos la dirección y la superficie por WhatsApp y te damos un precio cerrado.`],
    ["¿Vais a toda la provincia?", "Sí, a la capital, el área metropolitana, la costa, la Alpujarra y el norte de la provincia. La visita al inmueble es obligatoria y va incluida en el precio."],
    ["¿Dónde se registra?", "En el registro de certificados de la Junta de Andalucía. Con tu autorización lo presentamos nosotros y te entregamos la etiqueta registrada."],
    ["¿Tengo que hacer uno cada curso?", "No. El certificado dura hasta diez años, o cinco si la calificación es G, y sirve para los inquilinos que entren mientras esté en vigor."],
    ["¿Lo necesito para el anuncio?", "Sí. Los portales, las agencias y los carteles tienen que mostrar la calificación energética de la vivienda o del local."],
  ],
  zona: [
    { "@type": "City", name: "Granada" },
    { "@type": "AdministrativeArea", name: "Provincia de Granada" },
  ],
  relacionados: [
    ["Tasaciones en Granada", "/tasaciones-granada"],
    ["Licencia de apertura en Granada", "/licencia-actividad-granada"],
    ["Perito en Granada", "/peritaciones-granada"],
    ["Homologación de vehículos en Granada", "/homologacion-vehiculos-granada"],
  ],
};

export const metadata = metadatosCertificado(p);

export default function Page() {
  return <CertificadoEnergetico p={p} />;
}
