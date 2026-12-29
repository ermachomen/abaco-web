import type { Metadata } from "next";
import Link from "next/link";
import PortadaHeader from "../components/PortadaHeader";
import SiteFooter from "../components/SiteFooter";
import { MUNICIPIOS_ALMERIA } from "../_data/almeria-municipios";
import { CITIES } from "../_data/cities";
import { PAGINAS } from "../_data/mapa";

export const metadata: Metadata = {
  title: "Mapa web",
  description: "Todas las páginas de Abaco Ingeniería, ordenadas por servicio.",
  alternates: { canonical: "/mapa-web" },
};

const ciudades = (nombre: string, ruta: string) => CITIES.map((c): [string, string] => [`${nombre} en ${c.nombre}`, `${ruta}${c.slug}`]);

const DE_ZONA: Record<string, [string, string][]> = {
  "Licencias de apertura": [
    ...ciudades("Licencia de apertura", "/licencia-actividad-"),
    ...MUNICIPIOS_ALMERIA.map((m): [string, string] => [`Licencia de apertura en ${m.nombre}`, `/licencia-actividad-${m.slug}`]),
  ],
  Peritaciones: ciudades("Peritaciones", "/peritaciones-"),
  Tasaciones: ciudades("Tasaciones", "/tasaciones-"),
};

export default function MapaWeb() {
  return (
    <main className="osc">
      <PortadaHeader contacto="/#contacto" />
      <div className="mx-auto max-w-7xl px-6 pb-24 pt-14 lg:px-8">
        <h1 className="text-4xl font-bold sm:text-5xl">Mapa web</h1>
        {PAGINAS.map(([servicio, propias]) => (
          <section key={servicio} className="mt-14">
            <h2 className="text-2xl font-semibold">{servicio}</h2>
            <ul className="mt-5 gap-x-10 text-sm sm:columns-2 lg:columns-3">
              {[...propias, ...(DE_ZONA[servicio] ?? [])].map(([nombre, href]) => (
                <li key={href} className="break-inside-avoid">
                  <Link href={href} className="inline-block py-1.5 hover:text-brand-navy">{nombre}</Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <SiteFooter />
    </main>
  );
}
