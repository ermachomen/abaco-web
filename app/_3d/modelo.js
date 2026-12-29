/* eslint-disable */
// @ts-nocheck
// Un solo modelo de líneas que se levanta del suelo y gira despacio.
import { RM, entorno } from "./comun";
import { COL, casa, certificado, coche, creaVisor, furgo, invernadero, nave, siniestro, traza } from "./modelos";

const MODELOS = {
  nave: [nave, -0.9, 0.42, 1.16], siniestro: [siniestro, -1.02, 0.42, 1.12], casa: [casa, -0.55, 0.6, 1.02],
  camper: [furgo, -0.5, 0.62, 1.2], coche: [coche, -0.62, 0.42, 1.12], invernadero: [invernadero, -0.75, 0.3, 1.02],
  certificado: [certificado, 0.1, 0.62, 1.15, 0.5],
};

export function modelo(cv, nombre) {
  const env = entorno();
  const [crea, yaw, cz, zoom, vaiven] = MODELOS[nombre];
  const segs = crea(), n = segs.length, capa = [1, 1, 1], quiere = [1, 1, 1];
  let T = RM ? 9 : 0;
  const visor = creaVisor(env)(cv, {
    yaw, pitch: 0.36, cz, zoom, dx: 0, girar: true, vaiven,
    paso(dt) {
      if (!RM) T += dt;
      let mueve = false;
      for (let i = 1; i < 3; i++) { const d = quiere[i] - capa[i]; if (Math.abs(d) > 0.005) { capa[i] += d * (RM ? 1 : Math.min(1, dt * 9)); mueve = true; } }
      return T < 3 || mueve;
    },
    dibuja(g, pt) {
      segs.forEach((s, i) => {
        const t = Math.max(0, Math.min(1, (T - s[6] * 0.6 - (i / n) * 0.7) / 0.8)), f = 1 - Math.pow(1 - t, 3);
        if (f > 0) traza(g, pt, f < 1 ? [s[0], s[1], s[2] * f, s[3], s[4], s[5] * f, s[6], s[7]] : s, s[8] || COL[s[6]], f * capa[s[6]]);
      });
    },
  });
  return { elige() {}, capa(k, si) { quiere[k] = si ? 1 : 0; visor.pide(); }, parar: env.parar };
}
