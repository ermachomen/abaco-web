import CertificadoEnergetico, { PRECIO, metadatosCertificado, type PaginaCertificado } from "../components/CertificadoEnergetico";

const p: PaginaCertificado = {
  path: "/certificado-eficiencia-energetica-almeria",
  titulo: "Certificado Energético en Almería desde 50 € + IVA",
  descripcion: "Certificado energético en Almería y provincia para vender o alquilar piso, casa o local: visita, cálculo y registro en la Junta de Andalucía. Desde 50 € + IVA.",
  h1: "Certificado energético en Almería",
  entrada: "Certificados de eficiencia energética para viviendas, locales y edificios de Almería y su provincia, con la visita y el registro incluidos en un precio cerrado.",
  intro: [
    "Si vas a vender o alquilar un piso en Almería, un apartamento en Roquetas de Mar, una casa en Níjar o un local en El Ejido, necesitas el certificado de eficiencia energética antes de publicar el anuncio. Visitamos el inmueble, calculamos su letra y lo registramos en la Junta de Andalucía.",
    "En Almería pesan mucho el sol del verano y la orientación. Por eso las recomendaciones del certificado suelen centrarse en la protección solar, la cubierta, las ventanas y el equipo de aire acondicionado, que es donde más se nota cada mejora.",
  ],
  bloques: [
    ["Pisos y casas en venta", "En la capital y en toda la provincia. La copia del certificado registrado y la etiqueta acompañan al contrato de compraventa."],
    ["Viviendas en alquiler", "Cada vez que entra un inquilino nuevo tiene que haber un certificado en vigor. La etiqueta se une al contrato."],
    ["Apartamentos de la costa", "Roquetas de Mar, Almerimar, Mojácar, Vera y Cabo de Gata. Si tienes varios iguales en un mismo edificio, estudiamos certificarlos juntos."],
    ["Locales y oficinas", "Para el traspaso, la venta o el alquiler. Si además abres un negocio, lo coordinamos con la licencia de apertura."],
    ["Hoteles, comercios y centros de más de 500 m²", "Necesitan el certificado aunque no se vendan ni se alquilen, y exhiben la etiqueta a la vista del público."],
    ["Reformas y comunidades", "Reformas de más del 25 % de la envolvente y edificios que pasan la inspección técnica."],
  ],
  faqs: [
    ["¿Cuánto cuesta un certificado energético en Almería?", `El precio es ${PRECIO}. Depende de los metros, del tipo de inmueble y del municipio. Mándanos la dirección y la superficie por WhatsApp y te damos un precio cerrado.`],
    ["¿Os desplazáis a los pueblos de la provincia?", "Sí: Almería, Roquetas de Mar, El Ejido, Níjar, Vícar, Adra, Huércal-Overa, Vera, Mojácar y el resto de la provincia. La visita al inmueble es obligatoria y va incluida en el precio."],
    ["¿Dónde se registra en Andalucía?", "En el registro de certificados de la Junta de Andalucía. Con tu autorización lo presentamos nosotros y te entregamos la etiqueta registrada."],
    ["¿Cuánto dura el certificado?", "Hasta diez años. Si la calificación es G, hasta cinco."],
    ["¿Lo necesito para el anuncio?", "Sí. Los portales, las agencias y los carteles tienen que mostrar la calificación energética de la vivienda o del local."],
    ["¿Y si voy a comprar para reformar?", "Quien compra un edificio para hacer una reforma importante puede quedar exento presentando una declaración responsable. Cuéntanos el caso y lo comprobamos."],
  ],
  apartados: [
    ["Qué suele bajar la letra en Almería", [
      "Muchas viviendas de la provincia se construyeron sin aislamiento en fachada, con ventanas correderas de aluminio y vidrio sencillo. En los áticos y las casas de cubierta plana, el calor entra sobre todo por el techo.",
      "También cuenta cómo se calienta el agua: un termo eléctrico penaliza más que una bomba de calor o una instalación solar en buen estado.",
    ]],
    ["Vender o alquilar sin estar en Almería", [
      "Si vives fuera o tienes el apartamento cerrado, basta con que alguien nos abra: la inmobiliaria, un vecino o el conserje. Medimos, hacemos el certificado, lo registramos con tu autorización y te enviamos la etiqueta por correo o WhatsApp.",
    ]],
  ],
  zona: [
    { "@type": "City", name: "Almería" },
    { "@type": "AdministrativeArea", name: "Provincia de Almería" },
  ],
  relacionados: [
    ["Tasación de viviendas y locales en Almería", "/tasacion-inmobiliaria-almeria"],
    ["Licencia de actividad en Almería", "/licencia-actividad-almeria"],
    ["Legalización de climatización en Almería", "/legalizacion-climatizacion-almeria"],
    ["Legalizar placas solares en Almería", "/legalizacion-placas-solares-almeria"],
    ["Ingeniería industrial en Almería", "/ingenieria-industrial-almeria"],
    ["Certificado de eficiencia energética", "/certificado-eficiencia-energetica"],
  ],
};

export const metadata = metadatosCertificado(p);

export default function Page() {
  return <CertificadoEnergetico p={p} />;
}
