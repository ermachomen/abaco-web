"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { TELEFONO } from "../_data/telefonos";
import type { Negocio } from "../_data/negocios-licencia";
import { ocultaFlotantes } from "./ocultaFlotantes";

type Escena = { elige(i: number): void; capa(k: number, si: boolean): void; parar(): void };

/** Cabecera con el local en 3D: al elegir el negocio cambian el mobiliario y el trámite. */
export default function LocalPorNegocio({ negocios, asunto, children }: { negocios: Negocio[]; asunto: string; children: ReactNode }) {
  const lienzo = useRef<HTMLCanvasElement>(null);
  const escena = useRef<Escena | null>(null);
  const elegido = useRef(0);
  const pestanas = useRef<(HTMLButtonElement | null)[]>([]);
  const [act, setAct] = useState(0);
  const [tocado, setTocado] = useState(false);
  const [capas, setCapas] = useState([true, true]);

  useEffect(() => {
    let vivo = true;
    const suelta = ocultaFlotantes(".loc");
    void import("../_3d/local").then((m) => {
      if (!vivo || !lienzo.current) return;
      escena.current = m.local(lienzo.current) as Escena;
      escena.current.elige(elegido.current);
    });
    return () => {
      vivo = false;
      suelta();
      escena.current?.parar();
      escena.current = null;
    };
  }, []);

  const elige = (i: number) => {
    elegido.current = i;
    setAct(i);
    setTocado(true);
    escena.current?.elige(i);
  };
  const tecla = (e: KeyboardEvent, i: number) => {
    const paso = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!paso) return;
    e.preventDefault();
    const n = (i + paso + negocios.length) % negocios.length;
    elige(n);
    pestanas.current[n]?.focus();
  };
  const alterna = (k: number) => {
    const sig = capas.map((c, i) => (i === k ? !c : c));
    setCapas(sig);
    escena.current?.capa(k + 1, sig[k]);
  };
  const n = negocios[act];
  const wa = `https://wa.me/${TELEFONO.wa}?text=${encodeURIComponent(`Hola, os escribo desde la web. Asunto: ${tocado ? n.asunto : asunto}.`)}`;

  return (
    <section className="loc">
      <div className="w">
        <div className="esc">
          <div className="txt">
            {children}
            <div className="acc">
              <a className="btn p" href="#contacto">Solicitar presupuesto</a>
              <a className="btn s" href={wa} target="_blank" rel="noopener noreferrer">Escribir por WhatsApp</a>
            </div>
          </div>
          <div className="dib">
            <canvas ref={lienzo} role="img" aria-label={`Dibujo en tres dimensiones de un local preparado como ${n.nombre.toLowerCase()}`} />
            <div className="grupo" role="group" aria-label="Qué se ve en el dibujo">
              {["Evacuación", n.capa].map((nombre, k) => (
                <button key={k} type="button" className={`capa k${k + 1}`} aria-pressed={capas[k]} onClick={() => alterna(k)}>
                  <i />{nombre}
                </button>
              ))}
            </div>
          </div>
        </div>
        <h2 id="que-abres">¿Qué vas a abrir?</h2>
        <div className="neg" role="tablist" aria-labelledby="que-abres">
          {negocios.map((x, i) => (
            <button
              key={x.nombre}
              ref={(el) => { pestanas.current[i] = el; }}
              type="button"
              role="tab"
              id={`neg${i}`}
              aria-controls={`tra${i}`}
              aria-selected={i === act}
              tabIndex={i === act ? 0 : -1}
              onClick={() => elige(i)}
              onKeyDown={(e) => tecla(e, i)}
            >
              {x.nombre}
            </button>
          ))}
        </div>
        <div className="pila">
          {negocios.map((x, i) => (
            <div key={x.nombre} className={i === act ? "tra on" : "tra"} role="tabpanel" id={`tra${i}`} aria-labelledby={`neg${i}`}>
              <h3>{x.tramite}</h3>
              <div>
                <p>{x.texto}</p>
                <Link href={x.href}>{x.enlace}</Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
