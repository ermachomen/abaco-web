import CertificadoEnergetico, { PRECIO, metadatosCertificado, type PaginaCertificado } from "../components/CertificadoEnergetico";

const p: PaginaCertificado = {
  path: "/certificado-eficiencia-energetica",
  titulo: "Certificado Energético desde 50 € + IVA · Vender o Alquilar",
  descripcion: "Certificado energético para vender o alquilar vivienda, local u oficina: visita, cálculo, registro y etiqueta. Desde 50 € + IVA, con precio cerrado.",
  h1: "Certificado de eficiencia energética",
  entrada: "Para vender, alquilar o reformar un inmueble. Lo visitamos, calculamos su letra, registramos el certificado y te entregamos la etiqueta.",
  intro: [
    "El certificado de eficiencia energética indica cuánta energía necesita un inmueble en condiciones normales de uso y lo resume en una letra, de la A a la G. Lo encarga el propietario, y hace falta desde que se publica el anuncio, no solo el día de la firma.",
    "Lo preparamos completo: la visita, el cálculo, las recomendaciones de mejora y la presentación en el registro de la comunidad autónoma. Sin ese registro el certificado no tiene validez legal.",
  ],
  bloques: [
    ["Venta", "La copia del certificado registrado y la etiqueta se anexan al contrato de compraventa."],
    ["Alquiler a un nuevo inquilino", "La etiqueta se anexa al contrato y el inquilino recibe las recomendaciones de uso."],
    ["Anuncios", "Portales, agencias, carteles y webs deben mostrar la calificación energética del inmueble."],
    ["Obra nueva y reformas", "Edificios nuevos, reformas de más del 25 % de la envolvente, ampliaciones importantes y cambios de las instalaciones térmicas que exigen proyecto."],
    ["Locales y edificios de más de 500 m²", "Comercios, oficinas, hoteles, restaurantes, gimnasios, clínicas y centros docentes, entre otros. Además, exhiben la etiqueta a la vista del público."],
    ["Inspección técnica del edificio", "Los edificios obligados a pasar la inspección técnica, o una equivalente, también necesitan el certificado."],
  ],
  faqs: [
    ["¿Cuánto cuesta un certificado energético?", `El precio es ${PRECIO}. Depende de los metros, del uso y del tipo de inmueble. Con la dirección y la superficie te damos un precio cerrado antes de la visita.`],
    ["¿Cuánto tiempo vale?", "Diez años como máximo, o cinco si la calificación es G. Puedes actualizarlo antes si haces mejoras que cambien la letra."],
    ["¿Hay que visitar el inmueble?", "Sí. La norma exige al menos una visita del técnico, hecha como mucho tres meses antes de emitir el certificado."],
    ["¿Puedo publicar el anuncio sin el certificado?", "La calificación energética debe aparecer en toda la publicidad de venta o alquiler, así que conviene encargarlo antes de anunciar."],
    ["¿Quién lo registra?", "Lo presenta el propietario o la persona que él autorice. Con tu autorización lo hacemos nosotros en la comunidad autónoma donde está el inmueble."],
    ["¿Hay inmuebles que no lo necesitan?", "Entre otros, los edificios independientes de menos de 50 m² útiles, las construcciones provisionales de hasta dos años y las zonas de taller o proceso industrial de baja demanda energética. Un local de uso industrial tampoco está obligado."],
    ["¿Qué documentación preparo?", "La referencia catastral, los planos si los tienes y los datos de las reformas: ventanas, aislamiento, caldera, aire acondicionado o placas solares."],
  ],
  apartados: [
    ["Qué significa la letra", [
      "La escala va de la A, en verde, para los inmuebles que menos energía necesitan, a la G, en rojo, para los que más. La letra resume el consumo de energía y las emisiones del edificio en calefacción, refrigeración, agua caliente y, en los locales, también iluminación.",
      "Cualquier letra sirve para vender o alquilar. Lo que cambia es la impresión que se lleva quien compra o alquila, y el margen que hay para mejorarla.",
    ]],
    ["Qué se mira en la visita", [
      "Las fachadas y la cubierta, su orientación y las sombras. Las ventanas: marco, vidrio y persianas. Los equipos de calefacción, aire acondicionado y agua caliente. Y las reformas que no se ven a simple vista, como un aislamiento añadido, para las que ayudan las facturas o las fotos de la obra.",
    ]],
    ["Cómo subir la letra", [
      "El certificado incluye recomendaciones para tu inmueble. Las que más suelen pesar son cambiar las ventanas, aislar la cubierta o la fachada y sustituir una caldera o un termo antiguo por una bomba de calor.",
      "Si vas a hacer la reforma, conviene certificar antes y después: así queda documentada la mejora.",
    ]],
    ["De qué depende el precio", [
      `Los certificados cuestan ${PRECIO}. A partir de ahí cuentan los metros, el uso y la complejidad del inmueble: no cuesta lo mismo un piso que un hotel o un edificio completo. El precio se cierra antes de la visita e incluye el desplazamiento, el cálculo, el certificado y la etiqueta.`,
    ]],
  ],
  relacionados: [
    ["Tasaciones de viviendas, locales y naves", "/tasaciones"],
    ["Licencia de apertura de un local", "/licencia-de-actividad"],
  ],
  zona: [{ "@type": "Country", name: "España" }],
};

export const metadata = metadatosCertificado(p);

export default function Page() {
  return <CertificadoEnergetico p={p} />;
}
