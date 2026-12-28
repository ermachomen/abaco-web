"use client";

import { useState, useRef, useCallback } from "react";
import Link from "next/link";
import { sendFichaEmail } from "../actions/sendFichaEmail";
import { TELEFONO_FICHAS } from "../_data/telefonos";

const FICHA_REDUCIDA = "Ficha técnica reducida";
const tiposTramite = [
  "Homologación de coche importado",
  "Catalogación como vehículo histórico",
  "Reforma de vehículo",
  "Rehabilitación de vehículo",
  "Otro",
];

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
  const texto = ["Hola, os escribo desde la web para pedir una ficha técnica o un trámite de mi vehículo.", ...lineas].join("\n");
  return `https://wa.me/${TELEFONO_FICHAS.wa}?text=${encodeURIComponent(texto)}`;
}

const MAX_FILES = 10;
// El servidor admite 4,5 MB por envío; se deja margen para el resto de campos.
const MAX_TOTAL = 4 * 1024 * 1024;
const LADO_MAX = 1800;

/** Reduce las fotos del móvil para que quepan en el envío. Si no puede, devuelve el original. */
async function comprimir(file: File): Promise<File> {
  if (!file.type.startsWith("image/") || file.size < 350 * 1024) return file;
  try {
    const bmp = await createImageBitmap(file, { imageOrientation: "from-image" });
    const escala = Math.min(1, LADO_MAX / Math.max(bmp.width, bmp.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bmp.width * escala);
    canvas.height = Math.round(bmp.height * escala);
    canvas.getContext("2d")?.drawImage(bmp, 0, 0, canvas.width, canvas.height);
    bmp.close();
    const blob = await new Promise<Blob | null>((ok) => canvas.toBlob(ok, "image/jpeg", 0.75));
    if (!blob || blob.size >= file.size) return file;
    return new File([blob], file.name.replace(/\.[^.]+$/, "") + ".jpg", { type: "image/jpeg" });
  } catch {
    return file;
  }
}

function formatBytes(bytes: number) {
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function FileIcon({ type }: { type: string }) {
  if (type.startsWith("image/"))
    return <span className="text-sky-500">🖼</span>;
  if (type === "application/pdf")
    return <span className="text-red-500">📄</span>;
  return <span className="text-slate-500">📎</span>;
}

/** Con `porWhatsApp`, los datos se mandan por WhatsApp al teléfono de fichas técnicas en vez de por correo. */
export default function FichaForm({ porWhatsApp = false }: { porWhatsApp?: boolean }) {
  const [enlace, setEnlace] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const [preparando, setPreparando] = useState(false);

  const addFiles = useCallback(async (newFiles: FileList | null) => {
    if (!newFiles) return;
    const nuevos = Array.from(newFiles);
    setPreparando(true);
    const listos = await Promise.all(nuevos.map(comprimir));
    setFiles((prev) => [...prev, ...listos].slice(0, MAX_FILES));
    setPreparando(false);
  }, []);

  const pesoTotal = files.reduce((s, f) => s + f.size, 0);
  const demasiado = pesoTotal > MAX_TOTAL;

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    addFiles(e.dataTransfer.files);
  };

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (porWhatsApp) {
      const href = enlaceWhatsApp(new FormData(e.currentTarget));
      // Se pulsa un enlace real para que ContactTracker cuente el contacto.
      const a = Object.assign(document.createElement("a"), { href, target: "_blank", rel: "noopener noreferrer" });
      document.body.append(a);
      a.click();
      a.remove();
      setEnlace(href);
      return;
    }
    if (demasiado || preparando) return;
    setStatus("sending");

    const formData = new FormData(e.currentTarget);
    // Añadir archivos manualmente al formData
    files.forEach((f) => formData.append("archivos", f));

    let result: { success: boolean; error?: string };
    try {
      result = await sendFichaEmail(formData);
    } catch {
      result = {
        success: false,
        error: "No se ha podido enviar. Mándanos los datos y las fotos por WhatsApp al 687 465 486.",
      };
    }
    if (result.success) {
      setStatus("success");
      formRef.current?.reset();
      setFiles([]);
    } else {
      setStatus("error");
      setErrorMsg(result.error ?? "Error desconocido.");
    }
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">

      {/* Datos del solicitante */}
      <div>
        <h3 className="text-base font-semibold text-slate-900 mb-4 pb-2 border-b border-slate-200">
          Datos del solicitante
        </h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">
              Nombre y apellidos <span className="text-sky-600">*</span>
            </label>
            <input type="text" name="nombre" required placeholder="Tu nombre completo"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500" />
          </div>
          {!porWhatsApp && (<>
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">
              Teléfono <span className="text-sky-600">*</span>
            </label>
            <input type="tel" name="telefono" required placeholder="Tu teléfono"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500" />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-slate-500 mb-1">
              Email
            </label>
            <input type="email" name="email" placeholder="tu@email.com"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500" />
          </div>
          </>)}
        </div>
      </div>

      {/* Tipo de trámite */}
      <div>
        <h3 className="text-base font-semibold text-slate-900 mb-4 pb-2 border-b border-slate-200">
          Tipo de trámite
        </h3>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {(porWhatsApp ? [FICHA_REDUCIDA, ...tiposTramite] : tiposTramite).map((tipo) => (
            <label key={tipo} className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 cursor-pointer hover:border-sky-400 transition has-[:checked]:border-sky-500 has-[:checked]:bg-sky-50">
              <input type="radio" name="tramite" value={tipo} required className="accent-sky-600" />
              <span className="text-sm text-slate-700">{tipo}</span>
            </label>
          ))}
        </div>
        {!porWhatsApp && (
          <p className="mt-3 text-sm text-slate-600">
            ¿Necesitas una ficha técnica reducida?{" "}
            <Link href="/ficha-tecnica-reducida#formulario" className="text-brand-navy underline hover:no-underline">Pídela por WhatsApp</Link>.
          </p>
        )}
      </div>

      {/* Datos del vehículo */}
      <div>
        <h3 className="text-base font-semibold text-slate-900 mb-4 pb-2 border-b border-slate-200">
          Datos del vehículo
        </h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">
              Marca <span className="text-sky-600">*</span>
            </label>
            <input type="text" name="marca" required placeholder="Ej: BMW, Ford, Seat..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500" />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">
              Modelo <span className="text-sky-600">*</span>
            </label>
            <input type="text" name="modelo" required placeholder="Ej: Serie 3, Focus, Ibiza..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500" />
          </div>
        </div>
        <details className="mt-4 rounded-xl border border-slate-200 px-4 py-3">
          <summary className="cursor-pointer text-sm font-medium text-slate-700">Añadir más datos del vehículo (opcional)</summary>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">Año de fabricación</label>
            <input type="number" name="anio" placeholder="Ej: 1987" min="1900" max="2099"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500" />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">Matrícula actual</label>
            <input type="text" name="matricula" placeholder="Si dispone de ella"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500" />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-slate-500 mb-1">
              Número de bastidor (VIN)
            </label>
            <input type="text" name="vin" placeholder="17 caracteres alfanuméricos"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 font-mono uppercase outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500" />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">Cilindrada (cc)</label>
            <input type="text" name="cilindrada" placeholder="Ej: 1600"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500" />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">Potencia (CV)</label>
            <input type="text" name="potencia" placeholder="Ej: 110"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500" />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-slate-500 mb-1">País de origen / procedencia</label>
            <input type="text" name="origen" placeholder="Ej: Alemania, Francia, EE.UU..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500" />
          </div>
          </div>
        </details>
      </div>

      {/* Observaciones */}
      <div>
        <label className="block text-xs font-medium text-slate-500 mb-1">Observaciones adicionales</label>
        <textarea name="observaciones" rows={3}
          placeholder="Cualquier información adicional que pueda ser útil para el trámite..."
          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 resize-none" />
      </div>

      {/* Subida de archivos */}
      {!porWhatsApp && <div>
        <h3 className="text-base font-semibold text-slate-900 mb-1 pb-2 border-b border-slate-200">
          Fotografías y documentación
        </h3>
        <p className="text-xs text-slate-500 mb-4">
          Lo más útil son las fotos de la documentación del vehículo. Si no las tienes a mano, envía el
          formulario sin ellas. Máx. {MAX_FILES} archivos · JPG, PNG, PDF, DOC
        </p>

        {/* Zona de drop */}
        <div
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={onDrop}
          onClick={() => inputRef.current?.click()}
          className={`cursor-pointer rounded-2xl border-2 border-dashed px-6 py-10 text-center transition
            ${dragging
              ? "border-sky-500 bg-sky-50"
              : "border-slate-200 bg-slate-50 hover:border-sky-400 hover:bg-sky-50/50"
            }`}
        >
          <div className="text-3xl mb-2">📁</div>
          <p className="text-sm font-medium text-slate-700">
            Arrastra archivos aquí o{" "}
            <span className="text-sky-600 underline underline-offset-2">haz clic para seleccionar</span>
          </p>
          <p className="text-xs text-slate-400 mt-1">
            Imágenes (JPG, PNG, WEBP) y documentos (PDF, DOC, DOCX)
          </p>
          <input
            ref={inputRef}
            type="file"
            multiple
            accept="image/*,.pdf,.doc,.docx"
            className="hidden"
            onChange={(e) => addFiles(e.target.files)}
          />
        </div>

        {/* Lista de archivos seleccionados */}
        {files.length > 0 && (
          <ul className="mt-4 space-y-2">
            {files.map((f, i) => (
              <li key={i} className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3">
                <div className="flex items-center gap-3 min-w-0">
                  <FileIcon type={f.type} />
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-800 truncate">{f.name}</p>
                    <p className="text-xs text-slate-400">{formatBytes(f.size)}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => removeFile(i)}
                  className="ml-3 shrink-0 text-slate-400 hover:text-red-500 transition text-lg leading-none"
                  aria-label="Eliminar archivo"
                >
                  ×
                </button>
              </li>
            ))}
          </ul>
        )}

        {preparando && <p className="mt-2 text-xs text-slate-500">Preparando las fotos…</p>}
        {demasiado && (
          <p role="alert" className="mt-2 text-sm text-red-600">
            Los archivos suman {formatBytes(pesoTotal)} y el máximo son 4 MB. Quita alguno o mándalo por WhatsApp al 687 465 486.
          </p>
        )}

        {files.length >= MAX_FILES && (
          <p className="mt-2 text-xs text-amber-600">
            Has alcanzado el límite de {MAX_FILES} archivos.
          </p>
        )}
      </div>}

      {/* Mensajes de estado */}
      {status === "success" && (
        <div className="rounded-xl bg-green-50 border border-green-200 px-4 py-3 text-sm text-green-700">
          ✓ Solicitud enviada correctamente. Nos pondremos en contacto contigo en breve.
        </div>
      )}
      {status === "error" && (
        <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
          ✗ {errorMsg}
        </div>
      )}

      {porWhatsApp && (
        <p className="text-sm text-slate-600">
          Se abrirá WhatsApp con tus datos ya escritos. Pulsa enviar y adjunta en el mismo chat las fotos de la
          documentación del vehículo.
        </p>
      )}
      {enlace && (
        <p role="status" className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
          Falta un paso: pulsa enviar en WhatsApp. Si no se ha abierto,{" "}
          <a href={enlace} target="_blank" rel="noopener noreferrer" className="font-semibold underline hover:no-underline">ábrelo aquí</a>{" "}
          o llama al <a href={`tel:${TELEFONO_FICHAS.tel}`} className="font-semibold underline hover:no-underline">{TELEFONO_FICHAS.texto}</a>.
        </p>
      )}

      <button type="submit" disabled={status === "sending" || preparando || demasiado}
        className={`w-full rounded-xl px-6 py-4 text-sm font-semibold text-white transition disabled:opacity-60 disabled:cursor-not-allowed ${porWhatsApp ? "bg-emerald-700 hover:bg-emerald-600" : "bg-sky-600 shadow-lg shadow-sky-500/25 hover:bg-sky-500"}`}>
        {porWhatsApp ? "Enviar por WhatsApp" : status === "sending" ? "Enviando solicitud..." : "Enviar solicitud"}
      </button>

      <p className="text-xs text-center text-slate-400">
        Los campos marcados con <span className="text-sky-600">*</span> son obligatorios.
        Tus datos serán tratados de forma confidencial.
      </p>
    </form>
  );
}
