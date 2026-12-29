/* eslint-disable */
// @ts-nocheck
// Lo común a las dos escenas: apagado al salir de la página, ajuste de resolución y versión sin 3D.
export const RM = typeof window !== "undefined" && matchMedia("(prefers-reduced-motion:reduce)").matches;

export function entorno() {
  const ac = new AbortController();
  const obs = [];
  let vivo = true;
  const con = (B) => class extends B { constructor(...a) { super(...a); obs.push(this); } };
  return {
    addEventListener: (t, f, o) => window.addEventListener(t, f, { ...o, signal: ac.signal }),
    requestAnimationFrame: (f) => window.requestAnimationFrame((t) => { if (vivo) f(t); }),
    IntersectionObserver: con(window.IntersectionObserver),
    ResizeObserver: con(window.ResizeObserver),
    parar() { vivo = false; ac.abort(); obs.forEach((o) => o.disconnect()); },
  };
}

/** Si el móvil no llega a 40 imágenes por segundo, baja la resolución del dibujo por pasos. */
export function resolucion() {
  let n = 0, suma = 0;
  const r = {
    cal: 1.75,
    ritmo(dt, medir) {
      if (dt <= 0) return;
      suma += dt;
      if (++n < 45) return;
      if (suma / n > 0.025 && r.cal > 1.1) { r.cal = Math.max(1.1, r.cal - 0.3); medir(); }
      n = suma = 0;
    },
  };
  return r;
}

export const sin3d = () => document.querySelector(".portada")?.classList.add("sin3d");

/** Si el sistema retira la tarjeta gráfica a la página, se queda la versión sin 3D. */
export const vigila = (cv) => cv.addEventListener("webglcontextlost", () => { if (cv.isConnected) sin3d(); });

/** Cámara de la ciudad al cruzar la fachada, en medidas del interior: el recorrido sigue desde ahí. */
export const paso = { p: null, y: 0, e: 0 };
