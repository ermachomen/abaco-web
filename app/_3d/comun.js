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

/** En pantallas táctiles se dibuja algo más ligero desde el principio. */
export const TACTIL = typeof window !== "undefined" && matchMedia("(pointer:coarse)").matches;

/** Si el móvil no llega a 40 imágenes por segundo, baja la resolución del dibujo por pasos. `espera` lo aplaza mientras se entra en la nave, para que no dé un tirón. */
export function resolucion() {
  let n = 0, suma = 0;
  const r = {
    cal: TACTIL ? 1.5 : 1.75,
    ritmo(dt, medir, espera) {
      if (dt <= 0) return;
      if (espera) { n = suma = 0; return; }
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

/** Sigue al deslizamiento (0 a 1) con suavidad, sin quedarse nunca a más de una décima. */
export function seguidor() {
  let s = null;
  return (v, dt) => {
    if (s === null || RM) return (s = v);
    s += (v - s) * (1 - Math.exp(-dt * 11));
    s = Math.min(v + 0.1, Math.max(v - 0.1, s));
    if (Math.abs(v - s) < 0.0005) s = v;
    return s;
  };
}

/** Cámara de la ciudad al cruzar la fachada, en medidas del interior: el recorrido sigue desde ahí. */
export const paso = { p: null, y: 0, e: 0 };
