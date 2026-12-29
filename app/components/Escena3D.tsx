"use client";

import { useEffect } from "react";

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

    // Los botones flotantes se ocultan mientras una escena ocupa la parte baja de la pantalla.
    const raiz = document.documentElement;
    const visibles = new Set<Element>();
    const obs = new IntersectionObserver(
      (es) => {
        es.forEach((e) => (e.isIntersecting ? visibles.add(e.target) : visibles.delete(e.target)));
        raiz.dataset.escena = visibles.size ? "si" : "no";
      },
      { rootMargin: "-88% 0px 0px 0px" },
    );
    document.querySelectorAll(".iw, .nv").forEach((e) => obs.observe(e));

    return () => {
      vivo = false;
      parar.forEach((f) => f());
      obs.disconnect();
      delete raiz.dataset.escena;
    };
  }, [portada]);

  return null;
}
