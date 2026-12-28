import { TELEFONO, type Telefono } from "../_data/telefonos";

export default function BotonWhatsApp({ asunto, telefono = TELEFONO }: { asunto: string; telefono?: Telefono }) {
  const texto = encodeURIComponent(`Hola, os escribo desde la web. Asunto: ${asunto}.`);
  return (
    <a
      href={`https://wa.me/${telefono.wa}?text=${texto}`}
      target="_blank"
      rel="noopener noreferrer"
      className="rounded-xl bg-emerald-700 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-600"
    >
      Escribir por WhatsApp
    </a>
  );
}
