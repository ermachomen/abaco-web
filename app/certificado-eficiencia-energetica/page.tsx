import CertificadoEnergetico, { metadatosCertificado, type PaginaCertificado } from "../components/CertificadoEnergetico";

const p: PaginaCertificado = {
  path: "/certificado-eficiencia-energetica",
  titulo: "Certificado de Eficiencia Energética · Venta y Alquiler",
  descripcion: "Certificado energético para vender o alquilar vivienda, local u oficina: visita, cálculo, registro y etiqueta. Precio cerrado antes de empezar.",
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
    ["¿Cuánto cuesta un certificado energético?", "Depende de los metros, del uso y del tipo de inmueble. Con la dirección y la superficie te damos un precio cerrado antes de la visita."],
    ["¿Cuánto tiempo vale?", "Diez años como máximo, o cinco si la calificación es G. Puedes actualizarlo antes si haces mejoras que cambien la letra."],
    ["¿Hay que visitar el inmueble?", "Sí. La norma exige al menos una visita del técnico, hecha como mucho tres meses antes de emitir el certificado."],
    ["¿Puedo publicar el anuncio sin el certificado?", "La calificación energética debe aparecer en toda la publicidad de venta o alquiler, así que conviene encargarlo antes de anunciar."],
    ["¿Quién lo registra?", "Lo presenta el propietario o la persona que él autorice. Con tu autorización lo hacemos nosotros en la comunidad autónoma donde está el inmueble."],
    ["¿Hay inmuebles que no lo necesitan?", "Entre otros, los edificios independientes de menos de 50 m² útiles, las construcciones provisionales de hasta dos años y las zonas de taller o proceso industrial de baja demanda energética. Un local de uso industrial tampoco está obligado."],
    ["¿Qué documentación preparo?", "La referencia catastral, los planos si los tienes y los datos de las reformas: ventanas, aislamiento, caldera, aire acondicionado o placas solares."],
  ],
  zona: [{ "@type": "Country", name: "España" }],
};

export const metadata = metadatosCertificado(p);

export default function Page() {
  return <CertificadoEnergetico p={p} />;
}
