/* eslint-disable */
// @ts-nocheck
// Local comercial en 3D (canvas 2D): el mobiliario cambia según el negocio. Medidas: 1 unidad ≈ 3,75 m.
import { RM, entorno } from "./comun";

const A = 1.15, B = 0.72, H = 0.72, P = 0.55, TECHO = H + 2 * P;
const COL = [[124, 152, 255], [255, 200, 61], [255, 91, 97]];

/* c = caja [x,y,z,ancho,fondo,alto] (t = cuánto se estrecha arriba), s = segmento, o = círculo en el suelo. k = capa, op = opacidad del relleno */
const c = (x, y, z, a, b, h, op = 0.93, k = 0) => ({ c: [x, y, z, a, b, h], op, k });
const s = (a, b, k = 0, w = 1.3) => ({ s: [a, b], k, w });
const linea = (ps, k = 0, w = 1.3) => ps.slice(1).map((p, i) => s(ps[i], p, k, w));
const circulo = (x, y, r, k = 2) => linea(Array.from({ length: 25 }, (_, i) => [x + Math.cos(i * Math.PI / 12) * r, y + Math.sin(i * Math.PI / 12) * r, 0.012]), k, 2);
const mesa = (x, y) => [c(x - 0.09, y - 0.09, 0.18, 0.18, 0.18, 0.02), s([x, y, 0], [x, y, 0.18], 0, 1.6), silla(x - 0.2, y - 0.045), silla(x + 0.12, y - 0.045)].flat();
const silla = (x, y) => [c(x, y, 0, 0.08, 0.09, 0.11)];
const tubo = (x, y, z, l = 0.09) => c(x - l / 2, y - l / 2, z, l, l, TECHO + 0.14 - z, 0.5, 2);
const barras = [...linea([[-1.13, -0.5, 0.2], [-0.95, -0.5, 0.2]], 2, 2.6), ...linea([[-1.13, -0.68, 0.2], [-0.95, -0.68, 0.2]], 2, 2.6)];

const COMUN = [
  c(-A, -0.235, 0, 0.3, 0.02, 0.56, 0.3), c(-0.64, -B, 0, 0.02, 0.5, 0.56, 0.3),
  c(-1.12, -0.64, 0, 0.16, 0.1, 0.11), c(-0.78, -0.71, 0.18, 0.12, 0.1, 0.03),
];
const ESCAPARATE = [
  ...linea([[-1.05, B, 0.1], [-1.05, B, 0.56], [-0.34, B, 0.56], [-0.34, B, 0.1], [-1.05, B, 0.1]], 0, 1.4), s([-0.7, B, 0.1], [-0.7, B, 0.56], 0, 0.9),
  ...linea([[-0.24, B, 0], [-0.24, B, 0.56], [0.12, B, 0.56], [0.12, B, 0]], 0, 2),
  ...linea([[0.22, B, 0.1], [0.22, B, 0.56], [1.05, B, 0.56], [1.05, B, 0.1], [0.22, B, 0.1]], 0, 1.4), s([0.64, B, 0.1], [0.64, B, 0.56], 0, 0.9),
];
const estante = (x, y, a) => [c(x, y, 0, a, 0.11, 0.32), ...[0.1, 0.2].map((z) => s([x, y + 0.11, z], [x + a, y + 0.11, z], 0, 0.8)), ...Array.from({ length: Math.round(a / 0.13) }, (_, i) => c(x + 0.03 + i * 0.13, y + 0.02, 0.32, 0.07, 0.07, 0.05))];

const ACUSTICO = [...linea([[-A + 0.04, B - 0.04, 0.68], [A - 0.04, B - 0.04, 0.68], [A - 0.04, -B + 0.04, 0.68], [-A + 0.04, -B + 0.04, 0.68], [-A + 0.04, B - 0.04, 0.68]], 2, 2),
      ...[-0.44, -0.1, 0.24].flatMap((y) => linea(Array.from({ length: 24 }, (_, i) => [-1.1 + i * 2.2 / 23, y + (i % 2) * 0.07, 0.68]), 2, 1.2)),
      ...linea(Array.from({ length: 24 }, (_, i) => [-1.1 + i * 2.2 / 23, -B + 0.03, i % 2 ? 0.66 : 0.58]), 2, 1.2), ...linea(Array.from({ length: 16 }, (_, i) => [A - 0.03, -0.68 + i * 1.36 / 15, i % 2 ? 0.66 : 0.58]), 2, 1.2)];
const AIRE = [c(-0.35, -0.24, 0.6, 1.38, 0.08, 0.08, 0.5, 2), c(0.95, -0.62, 0.6, 0.08, 0.38, 0.08, 0.5, 2), ...[-0.15, 0.25, 0.65].map((x) => c(x, -0.26, 0.57, 0.14, 0.12, 0.03, 0.6, 2)), tubo(0.99, -0.62, 0.68)];
const SUBE = [[-0.3, -0.2, 0.64], [0.99, -0.2, 0.64], [0.99, -0.62, 0.64], [0.99, -0.62, TECHO + 0.45]];

/* Cada negocio: mobiliario, recorrido de evacuación y punto crítico (con el camino que recorre el aire, si lo hay) */
const NEGOCIOS = [
  { // bar o restaurante
    m: [...ESCAPARATE,
      c(-0.5, -0.4, 0, 0.78, 0.13, 0.29), c(-0.5, -B, 0, 0.78, 0.08, 0.5), ...[0.17, 0.33].map((z) => s([-0.5, -0.64, z], [0.28, -0.64, z], 0, 0.8)),
      ...[-0.42, -0.24, -0.06, 0.12].map((x) => c(x, -0.2, 0, 0.07, 0.07, 0.19)),
      c(0.36, -B, 0, 0.02, 0.62, 0.56, 0.25), c(0.36, -0.12, 0, 0.36, 0.02, 0.56, 0.25), c(0.52, -0.7, 0, 0.52, 0.19, 0.24), c(1.02, -0.46, 0, 0.12, 0.3, 0.24),
      ...mesa(-0.82, 0.14), ...mesa(-0.55, 0.48), ...mesa(0.42, 0.46), ...mesa(0.86, 0.22)],
    r: [[0.86, -0.3], [0.86, 0.02], [-0.06, 0.02], [-0.06, 1.05]],
    x: [c(0.5, -0.71, 0.42, 0.56, 0.24, 0.05, 0.6, 2), ...linea([[0.5, -0.47, 0.47], [0.73, -0.56, 0.6]], 2), ...linea([[1.06, -0.47, 0.47], [0.83, -0.56, 0.6]], 2), tubo(0.78, -0.61, 0.6, 0.1)],
    f: [[0.78, -0.6, 0.3], [0.78, -0.61, 0.6], [0.78, -0.61, TECHO + 0.45]],
  },
  { // tienda
    m: [...ESCAPARATE, ...estante(-0.5, -B, 1.56), ...estante(0.3, -0.24, 0.72), ...estante(0.3, 0.14, 0.72), c(-0.98, 0.02, 0, 0.42, 0.15, 0.24), c(-0.72, 0.05, 0.24, 0.09, 0.07, 0.08),
      c(0.32, 0.52, 0, 0.16, 0.14, 0.1), c(0.6, 0.52, 0, 0.16, 0.14, 0.16), c(0.88, 0.52, 0, 0.16, 0.14, 0.1), c(-0.9, 0.5, 0, 0.34, 0.14, 0.12)],
    r: [[1.08, -0.4], [-0.06, -0.4], [-0.06, 1.05]],
    x: [...circulo(-0.06, 0.38, 0.2), ...circulo(-0.88, -0.44, 0.19), ...circulo(-0.3, -0.12, 0.2), ...barras],
  },
  { // peluquería o estética
    m: [...ESCAPARATE, ...[-0.5, -0.16, 0.18].flatMap((y) => [c(1.1, y, 0.16, 0.03, 0.22, 0.34), c(1.0, y, 0.16, 0.1, 0.22, 0.02), c(0.72, y + 0.04, 0.05, 0.15, 0.14, 0.09), c(0.7, y + 0.04, 0.14, 0.03, 0.14, 0.15), s([0.79, y + 0.11, 0], [0.79, y + 0.11, 0.05], 0, 2)]),
      ...[-0.42, -0.12, 0.18].flatMap((x) => [c(x, -0.71, 0.16, 0.16, 0.12, 0.08), c(x + 0.01, -0.58, 0, 0.14, 0.24, 0.12)]),
      c(-0.62, 0.12, 0, 0.1, 0.36, 0.27), c(-1.1, 0.12, 0, 0.12, 0.46, 0.11), c(-1.13, 0.12, 0.11, 0.03, 0.46, 0.12), c(0.36, 0.54, 0, 0.5, 0.09, 0.3)],
    r: [[0.55, -0.4], [0.55, 0.1], [-0.06, 0.1], [-0.06, 1.05]],
    x: AIRE,
    f: SUBE,
  },
  { // taller
    m: [...linea([[-0.62, B, 0], [-0.62, B, 0.62], [0.66, B, 0.62], [0.66, B, 0]], 0, 2), ...[0.58, 0.54, 0.5].map((z) => s([-0.62, B, z], [0.66, B, z], 0, 0.9)), ...linea([[0.76, B, 0.3], [0.76, B, 0.56], [1.05, B, 0.56], [1.05, B, 0.3], [0.76, B, 0.3]], 0, 1.3), ...linea([[-1.05, B, 0.3], [-1.05, B, 0.56], [-0.74, B, 0.56], [-0.74, B, 0.3], [-1.05, B, 0.3]], 0, 1.3),
      c(0.2, -0.44, 0, 0.1, 0.07, 0.6), c(0.2, 0.16, 0, 0.1, 0.07, 0.6), c(-0.02, -0.3, 0.21, 0.54, 0.04, 0.03), c(-0.02, 0.05, 0.21, 0.54, 0.04, 0.03),
      ...[[-0.18, -0.35], [0.5, -0.35], [-0.18, 0.06], [0.5, 0.06]].map(([x, y]) => c(x, y, 0.2, 0.17, 0.05, 0.15)), c(-0.32, -0.32, 0.26, 1.12, 0.4, 0.1, 0.93, 0), { ...c(-0.12, -0.29, 0.36, 0.74, 0.34, 0.13), t: [0.17, 0.04] }, ...[[-0.34, -0.24], [-0.34, 0.0]].map(([x, y]) => c(x, y, 0.29, 0.02, 0.08, 0.04)),
      c(-0.5, -B, 0, 1.2, 0.13, 0.22), c(-0.4, -B, 0.34, 0.9, 0.03, 0.2), c(0.86, -B, 0, 0.24, 0.16, 0.34), ...[0, 0.06, 0.12].map((z) => c(-1.08, 0.2, z, 0.18, 0.18, 0.06)), ...[0, 0.06].map((z) => c(-1.08, 0.42, z, 0.18, 0.18, 0.06))],
    r: [[1.02, -0.46], [1.02, 0.42], [0.02, 0.42], [0.02, 1.05]],
    x: [...linea([[0.8, -0.1, 0.3], [0.92, -0.1, 0.28], [0.97, -0.16, 0.45], [0.97, -0.3, 0.62]], 2, 4), c(0.93, -0.64, 0.6, 0.08, 0.36, 0.08, 0.5, 2), tubo(0.97, -0.6, 0.68)],
    f: [[0.8, -0.1, 0.3], [0.97, -0.16, 0.45], [0.97, -0.6, 0.64], [0.97, -0.6, TECHO + 0.45]],
  },
  { // gimnasio
    m: [...ESCAPARATE, ...[0.3, 0.58, 0.86].flatMap((x) => [c(x, 0.12, 0, 0.18, 0.42, 0.05), s([x + 0.01, 0.52, 0.05], [x + 0.01, 0.5, 0.32], 0, 2), s([x + 0.17, 0.52, 0.05], [x + 0.17, 0.5, 0.32], 0, 2), c(x, 0.48, 0.32, 0.18, 0.03, 0.07)]),
      ...[-0.98, -0.72, -0.46].flatMap((x) => [c(x, 0.2, 0, 0.05, 0.3, 0.03), c(x - 0.02, 0.38, 0.03, 0.09, 0.1, 0.12), s([x + 0.025, 0.26, 0.03], [x + 0.025, 0.26, 0.22], 0, 2), c(x - 0.02, 0.22, 0.22, 0.09, 0.09, 0.02), s([x + 0.025, 0.42, 0.15], [x + 0.025, 0.46, 0.28], 0, 2), s([x - 0.04, 0.46, 0.28], [x + 0.09, 0.46, 0.28], 0, 2)]),
      ...[-0.5, -0.22, 0.06].map((x) => c(x, -0.62, 0, 0.2, 0.4, 0.015)), ...[[0.5, -0.66], [0.98, -0.66], [0.5, -0.36], [0.98, -0.36]].map(([x, y]) => c(x, y, 0, 0.035, 0.035, 0.52)), ...linea([[0.5, -0.64, 0.5], [1.0, -0.64, 0.5]], 0, 2), ...linea([[0.5, -0.34, 0.5], [1.0, -0.34, 0.5]], 0, 2),
      s([0.42, -0.34, 0.32], [1.1, -0.34, 0.32], 0, 2.6), c(0.43, -0.42, 0.24, 0.03, 0.16, 0.16), c(1.06, -0.42, 0.24, 0.03, 0.16, 0.16), c(0.68, -0.6, 0.09, 0.14, 0.42, 0.04), c(0.71, -0.56, 0, 0.08, 0.04, 0.09), c(0.71, -0.24, 0, 0.08, 0.04, 0.09)],
    r: [[1.05, -0.08], [-0.06, -0.08], [-0.06, 1.05]],
    x: ACUSTICO,
  },
  { // clínica o consulta
    m: [...ESCAPARATE, c(0.28, -B, 0, 0.02, 0.68, 0.56, 0.25), c(0.28, -0.05, 0, 0.24, 0.02, 0.56, 0.25), c(0.78, -0.05, 0, 0.37, 0.02, 0.56, 0.25), c(-0.2, -B, 0, 0.02, 0.5, 0.56, 0.25),
      c(0.62, -0.58, 0, 0.12, 0.2, 0.08), c(0.58, -0.62, 0.08, 0.2, 0.34, 0.05), c(0.58, -0.68, 0.13, 0.2, 0.06, 0.14), ...linea([[0.92, -0.6, 0], [0.92, -0.6, 0.46], [0.7, -0.5, 0.46], [0.7, -0.5, 0.4]], 0, 2), c(0.64, -0.55, 0.37, 0.12, 0.1, 0.03), c(1.0, -0.66, 0, 0.13, 0.5, 0.22), c(0.38, -0.44, 0, 0.08, 0.08, 0.13),
      c(-0.12, -0.66, 0.12, 0.3, 0.14, 0.05), c(-0.09, -0.63, 0, 0.24, 0.08, 0.12), c(-0.56, -0.68, 0, 0.3, 0.12, 0.4),
      c(0.42, 0.26, 0, 0.5, 0.12, 0.28), c(0.8, 0.26, 0, 0.12, 0.34, 0.28), c(0.55, 0.28, 0.28, 0.14, 0.03, 0.1), c(0.56, 0.44, 0, 0.1, 0.1, 0.13),
      ...[-0.1, 0.06, 0.22, 0.38].flatMap((y) => [c(-1.1, y, 0.05, 0.12, 0.12, 0.06), c(-1.13, y, 0.05, 0.03, 0.12, 0.19)]), c(-0.72, 0.16, 0, 0.18, 0.24, 0.08)],
    r: [[0.65, -0.24], [0.65, 0.1], [-0.06, 0.1], [-0.06, 1.05]],
    x: [...circulo(-0.86, -0.42, 0.19), ...barras, ...linea([[-0.85, -0.225, 0.012], [-0.65, -0.225, 0.012]], 2, 2), ...linea(Array.from({ length: 9 }, (_, i) => [-0.85 + Math.cos(i * Math.PI / 16) * 0.2, -0.225 + Math.sin(i * Math.PI / 16) * 0.2, 0.012]), 2, 1.4)],
  },
  { // pub o discoteca
    m: [...ESCAPARATE, c(0.02, -0.42, 0, 1.0, 0.13, 0.29), c(0.02, -B, 0, 1.0, 0.08, 0.5), ...[0.17, 0.33].map((z) => s([0.02, -0.64, z], [1.02, -0.64, z], 0, 0.8)), ...[0.1, 0.3, 0.5, 0.7, 0.9].map((x) => c(x, -0.22, 0, 0.07, 0.07, 0.19)),
      c(-0.52, -0.7, 0, 0.44, 0.24, 0.07), c(-0.46, -0.6, 0.07, 0.32, 0.1, 0.2), ...[[-0.58, -0.32], [-0.16, -0.32]].flatMap(([x, y]) => [c(x, y, 0, 0.11, 0.1, 0.22), c(x + 0.01, y + 0.01, 0.22, 0.09, 0.08, 0.16)]),
      ...[0, 1, 2, 3].flatMap((i) => [0, 1].map((j) => c(0.24 + i * 0.2, 0.06 + j * 0.2, 0, 0.18, 0.18, 0.012))), ...[[-0.95, 0.0], [-0.95, 0.38], [-0.5, 0.42]].flatMap(([x, y]) => [c(x, y, 0.27, 0.14, 0.14, 0.02), s([x + 0.07, y + 0.07, 0], [x + 0.07, y + 0.07, 0.27], 0, 1.8)])],
    r: [[1.06, -0.05], [-0.06, -0.05], [-0.06, 1.05]],
    x: ACUSTICO,
  },
  { // oficina
    m: [...ESCAPARATE, ...[[-0.45, -0.52], [0.05, -0.52], [-0.45, -0.1], [0.05, -0.1]].flatMap(([x, y]) => [c(x, y, 0.18, 0.36, 0.17, 0.02), s([x + 0.03, y + 0.15, 0], [x + 0.03, y + 0.15, 0.18]), s([x + 0.33, y + 0.15, 0], [x + 0.33, y + 0.15, 0.18]), c(x + 0.1, y + 0.03, 0.22, 0.16, 0.02, 0.1), c(x + 0.13, y + 0.2, 0, 0.1, 0.09, 0.12)]),
      c(0.56, -B, 0, 0.02, 0.62, 0.56, 0.25), c(0.72, -0.56, 0.18, 0.26, 0.4, 0.02), s([0.85, -0.36, 0], [0.85, -0.36, 0.18], 0, 2.4), ...[-0.52, -0.3].flatMap((y) => [silla(0.61, y), silla(1.02, y)]).flat(), c(-0.5, -B, 0, 0.9, 0.07, 0.4),
      c(0.4, 0.3, 0, 0.5, 0.12, 0.27), c(0.55, 0.47, 0, 0.1, 0.1, 0.13), c(-1.1, 0.1, 0, 0.13, 0.42, 0.11), c(-0.86, 0.2, 0, 0.18, 0.2, 0.07)],
    r: [[0.66, -0.02], [0.66, 0.16], [-0.06, 0.16], [-0.06, 1.05]],
    x: [...circulo(-0.06, 0.42, 0.2), ...circulo(-0.88, -0.44, 0.19), ...barras],
  },
  { // academia
    m: [...ESCAPARATE, c(0.1, -0.71, 0.24, 0.72, 0.02, 0.28), c(-0.4, -0.6, 0.18, 0.34, 0.16, 0.02), s([-0.37, -0.45, 0], [-0.37, -0.45, 0.18]), s([-0.09, -0.45, 0], [-0.09, -0.45, 0.18]), ...silla(-0.28, -0.7),
      ...[-0.36, -0.06, 0.24].flatMap((y) => [0.14, 0.42, 0.7].flatMap((x) => [c(x, y, 0.16, 0.22, 0.12, 0.02), s([x + 0.02, y + 0.1, 0], [x + 0.02, y + 0.1, 0.16]), s([x + 0.2, y + 0.1, 0], [x + 0.2, y + 0.1, 0.16]), ...silla(x + 0.07, y + 0.14)])),
      c(-0.62, 0.06, 0, 0.12, 0.38, 0.27), c(-1.1, 0.1, 0, 0.13, 0.46, 0.11), c(-0.5, -B, 0, 0.08, 0.3, 0.4)],
    r: [[1.02, -0.45], [1.02, 0.5], [-0.06, 0.5], [-0.06, 1.05]],
    x: AIRE, f: SUBE,
  },
];

const EDIF = (() => {
  const o = [];
  for (const z of [H + P, TECHO]) for (const [a, b] of [[[-A, B], [A, B]], [[A, B], [A, -B]], [[A, -B], [-A, -B]], [[-A, -B], [-A, B]]]) o.push([[...a, z], [...b, z]]);
  for (const x of [-A, A]) for (const y of [-B, B]) o.push([[x, y, H], [x, y, TECHO]]);
  for (const z of [H + 0.14, H + P + 0.14]) for (let i = 0; i < 4; i++) {
    const x = -0.96 + i * 0.53, p = [[x, B, z], [x + 0.32, B, z], [x + 0.32, B, z + 0.28], [x, B, z + 0.28]];
    p.forEach((q, k) => o.push([q, p[(k + 1) % 4]]));
  }
  return o;
})();

const suave = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : 1 - Math.pow(1 - t, 3));
const CARAS = [[0, 1, 2, 3], [7, 6, 5, 4], [0, 4, 5, 1], [1, 5, 6, 2], [2, 6, 7, 3], [3, 7, 4, 0]];

export function local(cv, inicial = 0) {
  const { IntersectionObserver, ResizeObserver, requestAnimationFrame, parar } = entorno();
  const g = cv.getContext("2d");
  let W = 0, HH = 0, D = 1, vis = false, raf = 0, ult = 0, T = RM ? 99 : 0, giro = 0, arr = null, act = inicial, sale = -1, tc = RM ? -99 : 1.1;
  const capa = [1, 1, 1], quiere = [1, 1, 1];
  const inc = 0.4, ps = Math.sin(inc), pc = Math.cos(inc);
  let cs = 1, sn = 0, e = 1, ox = 0, oy = 0;
  const pt = (x, y, z) => {
    z -= 0.78;
    const X = x * cs - y * sn, Y = x * sn + y * cs, d = Y * pc + z * ps, k = 6 / (6 - d);
    return [ox + X * k * e, oy - (z * pc - Y * ps) * k * e, d];
  };
  const rgba = (k, a) => `rgba(${COL[k]},${a})`;
  const raya = (a, b, k, w, al) => {
    const p = pt(...a), q = pt(...b), f = Math.max(0.35, Math.min(1, 0.76 + (p[2] + q[2]) * 0.17));
    g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(q[0], q[1]);
    if (k && w > 1.5) { g.strokeStyle = rgba(k, al * 0.16); g.lineWidth = w * 4; g.stroke(); }
    g.strokeStyle = rgba(k, al * f); g.lineWidth = w; g.stroke();
  };
  const poligono = (ps, relleno, borde, w) => {
    g.beginPath(); ps.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.closePath();
    if (relleno) { g.fillStyle = relleno; g.fill(); }
    if (borde) { g.strokeStyle = borde; g.lineWidth = w; g.stroke(); }
  };

  function pinta() {
    if (!W) return;
    const yaw = -0.55 + giro + (RM ? 0 : Math.sin(T * 0.28) * 0.24);
    cs = Math.cos(yaw); sn = Math.sin(yaw);
    g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, W, HH); g.lineCap = g.lineJoin = "round";
    const t0 = suave(T / 0.9), sube = suave((T - 0.35) / 1), arriba = suave((T - 1.3) / 1.2);

    // acera y suelo
    for (let i = -7; i <= 7; i++) raya([i * 0.24, B, 0], [i * 0.24, B + 0.42, 0], 0, 0.7, 0.28 * t0);
    for (const y of [B + 0.21, B + 0.42]) raya([-1.68, y, 0], [1.68, y, 0], 0, y > B + 0.3 ? 1.6 : 0.7, 0.4 * t0);
    poligono([[-A, -B, 0], [A, -B, 0], [A, B, 0], [-A, B, 0]].map((p) => pt(...p)), `rgba(28,48,130,${0.42 * t0})`, rgba(0, 0.9 * t0), 1.8);
    for (let i = 1; i < 10; i++) raya([-A + i * 0.23, -B, 0], [-A + i * 0.23, B, 0], 0, 0.6, 0.16 * t0);
    for (let i = 1; i < 6; i++) raya([-A, -B + i * 0.24, 0], [A, -B + i * 0.24, 0], 0, 0.6, 0.16 * t0);

    // paredes: rellenas las del fondo, en línea las que quedan delante
    const paredes = [[[-A, B], [A, B], 0, 1], [[A, B], [A, -B], 1, 0], [[A, -B], [-A, -B], 0, -1], [[-A, -B], [-A, B], -1, 0]].map(([a, b, nx, ny]) => ({ q: [[...a, 0], [...b, 0], [...b, H * sube], [...a, H * sube]], cerca: nx * sn + ny * cs > 0 }));
    paredes.filter((p) => !p.cerca).forEach((p) => poligono(p.q.map((v) => pt(...v)), `rgba(20,36,104,${0.55 * sube})`, rgba(0, 0.7 * sube), 1.6));

    // mobiliario ordenado de lejos a cerca
    const lista = [];
    const mete = (els, al, base) => els.forEach((el, i) => {
      const z = suave((base - (i / els.length) * 0.45) / 0.55) * al, vista = el.k ? capa[el.k] : 1;
      if (z < 0.01 || vista < 0.02) return;
      if (el.c) {
        const [x, y, zz, a, b, h] = el.c, [tx, ty] = el.t || [0, 0], k = el.k ? 1 : z, l = zz * k, m = (zz + h) * k;
        const v = [[x, y, l], [x + a, y, l], [x + a, y + b, l], [x, y + b, l], [x + tx, y + ty, m], [x + a - tx, y + ty, m], [x + a - tx, y + b - ty, m], [x + tx, y + b - ty, m]].map((p) => pt(...p));
        CARAS.forEach((f, n) => {
          const p = f.map((j) => v[j]);
          let ar = 0; for (let j = 0; j < 4; j++) { const q = p[j], r = p[(j + 1) % 4]; ar += q[0] * r[1] - r[0] * q[1]; }
          if (ar >= 0) return;
          const d = (p[0][2] + p[1][2] + p[2][2] + p[3][2]) / 4, cl = el.k ? "96,24,48" : n === 1 ? "44,70,176" : n % 2 ? "22,38,112" : "15,27,84";
          lista.push([d, () => poligono(p, `rgba(${cl},${el.op * z * vista})`, rgba(el.k, z * vista * Math.max(0.4, Math.min(1, 0.8 + d * 0.2)) * (el.op < 0.35 ? 0.6 : 1)), el.k ? 1.7 : 1.1)]);
        });
      } else {
        const k = el.k ? 1 : z, [a, b] = el.s.map((p) => [p[0], p[1], p[2] * k]);
        lista.push([(pt(...a)[2] + pt(...b)[2]) / 2, () => raya(a, b, el.k, el.w, z * vista)]);
      }
    });
    const n = NEGOCIOS[act], tn = T - tc;
    mete(COMUN, 1, T - 0.8);
    if (sale >= 0 && tn < 0.4) { const f = 1 - suave(tn / 0.4); mete(NEGOCIOS[sale].m, f, 9); mete(NEGOCIOS[sale].x, f, 9); }
    const entra = tn - (sale >= 0 ? 0.25 : 0);
    mete(n.m, 1, entra); mete(n.x, 1, entra - 0.7);
    lista.sort((a, b) => a[0] - b[0]);

    // recorrido de evacuación, siempre sobre el suelo
    const ev = suave((entra - 0.6) / 0.6) * capa[1];
    if (ev > 0.01) {
      const p = n.r.map(([x, y]) => pt(x, y, 0.01));
      g.beginPath(); p.forEach((q, i) => (i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])));
      g.strokeStyle = rgba(1, 0.16 * ev); g.lineWidth = 11; g.stroke();
      g.setLineDash([11, 9]); g.lineDashOffset = RM ? 0 : -T * 26; g.strokeStyle = rgba(1, ev); g.lineWidth = 3; g.stroke(); g.setLineDash([]);
      const [x, y] = n.r[n.r.length - 1];
      raya([x, y + 0.05, 0.01], [x - 0.08, y - 0.05, 0.01], 1, 3, ev); raya([x, y + 0.05, 0.01], [x + 0.08, y - 0.05, 0.01], 1, 3, ev);
    }
    lista.forEach((f) => f[1]());
    paredes.filter((p) => p.cerca).forEach((p) => p.q.forEach((v, i) => raya(v, p.q[(i + 1) % 4], 0, 1.8, 0.85 * sube)));

    // plantas superiores, apenas insinuadas
    if (arriba > 0) EDIF.forEach(([a, b]) => { const m = (p) => [p[0], p[1], H + (p[2] - H) * arriba]; raya(m(a), m(b), 0, 1, 0.3 * arriba); });

    // aire que sube por el conducto
    const ai = suave((entra - 1.2) / 0.6) * capa[2];
    if (n.f && ai > 0.01 && !RM) {
      const L = n.f.slice(1).map((p, i) => Math.hypot(...p.map((v, j) => v - n.f[i][j]))), total = L.reduce((a, b) => a + b);
      for (let i = 0; i < 9; i++) {
        let u = ((T * 0.16 + i / 9) % 1) * total, j = 0; const fin = total - u;
        while (j < L.length - 1 && u > L[j]) u -= L[j++];
        const q = pt(...n.f[j].map((v, m) => v + (n.f[j + 1][m] - v) * (u / L[j]))), al = Math.min(1, fin / 0.3) * ai;
        g.beginPath(); g.arc(q[0], q[1], 2.2 + (1 - Math.min(1, fin / 0.4)) * 5, 0, 7); g.fillStyle = rgba(2, al * 0.9); g.fill();
      }
    }
  }
  function bucle(t) {
    raf = 0;
    const dt = Math.min(0.05, (t - ult) / 1000 || 0); ult = t;
    if (!RM) T += dt;
    let mueve = false;
    for (let i = 1; i < 3; i++) { const d = quiere[i] - capa[i]; if (Math.abs(d) > 0.004) { capa[i] += d * (RM ? 1 : Math.min(1, dt * 9)); mueve = true; } }
    pinta();
    if (vis && (!RM || mueve || arr)) raf = requestAnimationFrame(bucle);
  }
  const pide = () => { if (!raf && vis) { ult = performance.now(); raf = requestAnimationFrame(bucle); } };
  new ResizeObserver(() => {
    const r = cv.getBoundingClientRect(); D = Math.min(devicePixelRatio || 1, 2); W = r.width; HH = r.height;
    cv.width = W * D; cv.height = HH * D; e = Math.min(W / 3.35, HH / 3.15); ox = W / 2; oy = HH * 0.48; pinta();
  }).observe(cv);
  new IntersectionObserver((x) => { vis = x[0].isIntersecting; pide(); }).observe(cv);
  cv.onpointerdown = (x) => { arr = [x.clientX, giro]; cv.setPointerCapture(x.pointerId); pide(); };
  cv.onpointermove = (x) => { if (arr) giro = arr[1] + (x.clientX - arr[0]) * 0.008; };
  cv.onpointerup = cv.onpointercancel = () => { arr = null; };
  return {
    elige(i) { if (i === act) return; sale = act; act = i; tc = RM ? -99 : T; pide(); },
    capa(k, si) { quiere[k] = si ? 1 : 0; pide(); },
    parar,
  };
}
