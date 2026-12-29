import ContactForm from "./ContactForm";
import { TELEFONO, TELEFONO_PERITACIONES, TELEFONO_VEHICULOS } from "../_data/telefonos";

const LINEAS = [
  ["Licencias, naves y tasaciones", TELEFONO],
  ["Peritaciones", TELEFONO_PERITACIONES],
  ["Vehículos y certificados", TELEFONO_VEHICULOS],
] as const;

export default function ContactoOscuro({ titulo = "Llama a quien lleva tu asunto", texto }: { titulo?: string; texto?: string }) {
  return (
    <section className="cont" id="contacto">
      <div className="w">
        <div>
          <h2>{titulo}</h2>
          {texto && <p className="entrada">{texto}</p>}
          <div className="tel">
            {LINEAS.map(([nombre, t]) => (
              <div key={nombre}>
                <span>{nombre}</span>
                <a className="num" href={`tel:${t.tel}`}>{t.texto}</a>
                <a className="wa" href={`https://wa.me/${t.wa}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
              </div>
            ))}
            <div>
              <span>Lunes a viernes, 9:00–14:00<br />Lunes a jueves, 16:00–19:00</span>
              <a href="mailto:info@abacoingenieria.es">info@abacoingenieria.es</a>
            </div>
          </div>
        </div>
        <div className="caja-form">
          <h3>O escríbenos</h3>
          <p>
            Si es sobre un vehículo,{" "}
            <a
              href={`https://wa.me/${TELEFONO_VEHICULOS.wa}?text=Hola%2C%20os%20escribo%20por%20un%20tr%C3%A1mite%20de%20mi%20veh%C3%ADculo.`}
              target="_blank"
              rel="noopener noreferrer"
            >
              escríbenos por WhatsApp al {TELEFONO_VEHICULOS.texto}
            </a>
            .
          </p>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
