"use client";

import { useEffect } from "react";
import { ocultaFlotantes } from "./ocultaFlotantes";

/** Arranca las escenas 3D cuando la página ya es visible. Con `portada`, también la ciudad y los servicios. */
export default function Escena3D({ portada = false }: { portada?: boolean }) {
  useEffect(() => {
    let vivo = true;
    const parar: (() => void)[] = [];
    const lanza = (f: () => () => void) => {
      if (vivo) parar.push(f());
    };
    void import("../_3d/interior").then((m) => lanza(m.interior));
    if (portada) void import("../_3d/portada").then((m) => lanza(m.portada));

    const suelta = ocultaFlotantes(".iw, .nv");

    return () => {
      vivo = false;
      parar.forEach((f) => f());
      suelta();
    };
  }, [portada]);

  return null;
}
