"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type Escena = { elige(i: number): void; capa(k: number, si: boolean): void; parar(): void };

/** Modelos de app/_3d/modelo.js: descripción y las dos capas que se pueden apagar. */
const MODELOS = {
  nave: ["Nave industrial", "Electricidad", "Contra incendios"],
  siniestro: ["Nave con la cubierta hundida", "Mediciones", "Daños"],
  casa: ["Edificio", "Superficie", "Linderos"],
  coche: ["Coche", "Dimensiones", "Ejes y motor"],
  camper: ["Furgoneta camper", "Reforma camper", "Enganche"],
  invernadero: ["Invernadero", "Riego", "Linderos"],
  certificado: ["Vivienda junto a la escala de colores de la etiqueta energética", "Etiqueta energética", "Pérdidas de calor"],
} as const;
export type Modelo = keyof typeof MODELOS;

/** Mismo orden que los modelos de app/_3d/local.js: nombre y elemento que se marca en rojo. */
const LOCALES = {
  bar: ["Bar", "Salida de humos"],
  tienda: ["Tienda", "Accesibilidad"],
  peluqueria: ["Peluquería", "Renovación de aire"],
  taller: ["Taller", "Extracción de gases"],
  gimnasio: ["Gimnasio", "Aislamiento acústico"],
  clinica: ["Clínica", "Aseo accesible"],
  pub: ["Pub", "Aislamiento acústico"],
  oficina: ["Oficina", "Accesibilidad"],
  academia: ["Academia", "Renovación de aire"],
} as const;
export type Local = keyof typeof LOCALES;
const CLAVES = Object.keys(LOCALES) as Local[];
const GENERALES = CLAVES.slice(0, 6);

type Props = { modelo?: Modelo; local?: Local; fijo?: boolean; children: ReactNode };

/** Cabecera con dibujo 3D: un `modelo`, o un local. El local con `fijo` es de un solo negocio; si no, se puede elegir. */
export default function Hero3D({ modelo, local = "bar", fijo = false, children }: Props) {
  const lienzo = useRef<HTMLCanvasElement>(null);
  const escena = useRef<Escena | null>(null);
  const [act, setAct] = useState<Local>(local);
  const [capas, setCapas] = useState([true, true]);

  useEffect(() => {
    let vivo = true;
    const pon = (crea: (cv: HTMLCanvasElement) => Escena) => {
      if (vivo && lienzo.current) escena.current = crea(lienzo.current);
    };
    if (modelo) void import("../_3d/modelo").then((m) => pon((cv) => m.modelo(cv, modelo)));
    else void import("../_3d/local").then((m) => pon((cv) => m.local(cv, CLAVES.indexOf(local))));
    return () => {
      vivo = false;
      escena.current?.parar();
      escena.current = null;
    };
  }, [local, modelo]);

  const elige = (c: Local) => {
    setAct(c);
    escena.current?.elige(CLAVES.indexOf(c));
  };
  const alterna = (k: number) => {
    const sig = capas.map((c, i) => (i === k ? !c : c));
    setCapas(sig);
    escena.current?.capa(k + 1, sig[k]);
  };
  const [nombre, ...rotulos] = modelo ? MODELOS[modelo] : [`Local: ${LOCALES[act][0].toLowerCase()}`, "Evacuación", LOCALES[act][1]];
  const boton = "min-h-10 cursor-pointer whitespace-nowrap rounded-lg px-3 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400";

  return (
    <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-12 lg:px-8 lg:py-20 lg:[&_h1]:text-5xl">
      <div>{children}</div>
      <div>
        <canvas
          ref={lienzo}
          role="img"
          aria-label={`Dibujo en tres dimensiones. ${nombre}`}
          className="block h-[310px] w-full cursor-grab touch-pan-y active:cursor-grabbing lg:h-[440px]"
        />
        <div className="mt-2 flex flex-wrap gap-2 lg:justify-center" role="group" aria-label="Qué se ve en el dibujo">
          {rotulos.map((n, k) => (
            <button key={k} type="button" aria-pressed={capas[k]} onClick={() => alterna(k)} className={`${boton} flex items-center gap-2 border border-slate-600 hover:border-slate-400 ${capas[k] ? "text-white" : "text-slate-400 line-through"}`}>
              <span aria-hidden className={`h-1 w-4 rounded-sm ${capas[k] ? (k ? "bg-[#ff5b61]" : "bg-[#ffc83d]") : "bg-slate-600"}`} />
              {n}
            </button>
          ))}
        </div>
        {!fijo && !modelo && (
          <div className="mt-2 flex flex-wrap gap-1 lg:justify-center" role="group" aria-label="Tipo de negocio del dibujo">
            {GENERALES.map((c) => (
              <button key={c} type="button" aria-pressed={c === act} onClick={() => elige(c)} className={`${boton} ${c === act ? "bg-[#26356f] text-white" : "text-slate-300 hover:text-white"}`}>
                {LOCALES[c][0]}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
