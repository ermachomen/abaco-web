"use client";

import { useState } from "react";
import { TELEFONO_VEHICULOS } from "../_data/telefonos";

const TRAMITES = [
  "Ficha técnica reducida",
  "Homologación de coche importado",
  "Catalogación como vehículo histórico",
  "Reforma de vehículo",
  "Transformación a camper",
  "Enganche de remolque",
  "Rehabilitación de vehículo",
  "Tasación de vehículo",
  "Peritación de vehículo",
  "Otro",
] as const;

export type Tramite = (typeof TRAMITES)[number];

const CAMPOS_MENSAJE: [campo: string, etiqueta: string][] = [
  ["nombre", "Nombre"],
  ["tramite", "Trámite"],
  ["marca", "Marca"],
  ["modelo", "Modelo"],
  ["anio", "Año"],
  ["matricula", "Matrícula"],
  ["vin", "Bastidor"],
  ["cilindrada", "Cilindrada (cc)"],
  ["potencia", "Potencia (CV)"],
  ["origen", "País de origen"],
  ["observaciones", "Observaciones"],
];

function enlaceWhatsApp(datos: FormData): string {
  const lineas = CAMPOS_MENSAJE.flatMap(([campo, etiqueta]) => {
    const valor = String(datos.get(campo) ?? "").trim();
    return valor ? [`${etiqueta}: ${valor}`] : [];
  });
  const texto = ["Hola, os escribo desde la web por un trámite de mi vehículo.", ...lineas].join("\n");
  return `https://wa.me/${TELEFONO_VEHICULOS.wa}?text=${encodeURIComponent(texto)}`;
}

const claseCampo =
  "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500";
const claseEtiqueta = "block text-xs font-medium text-slate-500 mb-1";
const claseTitulo = "text-base font-semibold text-slate-900 mb-4 pb-2 border-b border-slate-200";

function Campo({ etiqueta, ancho, ...input }: { etiqueta: string; ancho?: boolean } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className={ancho ? "block sm:col-span-2" : "block"}>
      <span className={claseEtiqueta}>
        {etiqueta} {input.required && <span className="text-sky-600">*</span>}
      </span>
      <input type="text" {...input} className={claseCampo} />
    </label>
  );
}

/** Formulario de vehículos: los datos se mandan por WhatsApp al teléfono de vehículos. */
export default function FichaForm({ tramite }: { tramite?: Tramite }) {
  const [enlace, setEnlace] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const href = enlaceWhatsApp(new FormData(e.currentTarget));
    // Se pulsa un enlace real para que ContactTracker cuente el contacto.
    const a = Object.assign(document.createElement("a"), { href, target: "_blank", rel: "noopener noreferrer" });
    document.body.append(a);
    a.click();
    a.remove();
    setEnlace(href);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <h3 className={claseTitulo}>Datos del solicitante</h3>
        <Campo etiqueta="Nombre y apellidos" name="nombre" required placeholder="Tu nombre completo" />
      </div>

      <div>
        <h3 className={claseTitulo}>Tipo de trámite</h3>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {TRAMITES.map((tipo) => (
            <label key={tipo} className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 cursor-pointer hover:border-sky-400 transition has-[:checked]:border-sky-500 has-[:checked]:bg-sky-50">
              <input type="radio" name="tramite" value={tipo} required defaultChecked={tipo === tramite} className="accent-sky-600" />
              <span className="text-sm text-slate-700">{tipo}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className={claseTitulo}>Datos del vehículo</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <Campo etiqueta="Marca" name="marca" required placeholder="Ej: BMW, Ford, Seat..." />
          <Campo etiqueta="Modelo" name="modelo" required placeholder="Ej: Serie 3, Focus, Ibiza..." />
        </div>
        <details className="mt-4 rounded-xl border border-slate-200 px-4 py-3">
          <summary className="cursor-pointer text-sm font-medium text-slate-700">Añadir más datos del vehículo (opcional)</summary>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <Campo etiqueta="Año de fabricación" name="anio" type="number" min="1900" max="2099" placeholder="Ej: 1987" />
            <Campo etiqueta="Matrícula actual" name="matricula" placeholder="Si dispone de ella" />
            <Campo etiqueta="Número de bastidor (VIN)" name="vin" ancho placeholder="17 caracteres alfanuméricos" />
            <Campo etiqueta="Cilindrada (cc)" name="cilindrada" placeholder="Ej: 1600" />
            <Campo etiqueta="Potencia (CV)" name="potencia" placeholder="Ej: 110" />
            <Campo etiqueta="País de origen / procedencia" name="origen" ancho placeholder="Ej: Alemania, Francia, EE.UU..." />
          </div>
        </details>
      </div>

      <label className="block">
        <span className={claseEtiqueta}>Observaciones adicionales</span>
        <textarea
          name="observaciones"
          rows={3}
          placeholder="Cualquier información adicional que pueda ser útil para el trámite..."
          className={`${claseCampo} resize-none`}
        />
      </label>

      <p className="text-sm text-slate-600">
        Se abrirá WhatsApp con tus datos ya escritos. Pulsa enviar y adjunta en el mismo chat las fotos de la
        documentación del vehículo.
      </p>
      {enlace && (
        <p role="status" className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
          Falta un paso: pulsa enviar en WhatsApp. Si no se ha abierto,{" "}
          <a href={enlace} target="_blank" rel="noopener noreferrer" className="font-semibold underline hover:no-underline">ábrelo aquí</a>{" "}
          o llama al <a href={`tel:${TELEFONO_VEHICULOS.tel}`} className="font-semibold underline hover:no-underline">{TELEFONO_VEHICULOS.texto}</a>.
        </p>
      )}

      <button type="submit" className="w-full rounded-xl bg-emerald-700 px-6 py-4 text-sm font-semibold text-white transition hover:bg-emerald-600">
        Enviar por WhatsApp
      </button>

      <p className="text-xs text-center text-slate-500">
        Los campos marcados con <span className="text-sky-600">*</span> son obligatorios.
        Tus datos serán tratados de forma confidencial.
      </p>
    </form>
  );
}
