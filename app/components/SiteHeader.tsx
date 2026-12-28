import Link from "next/link";
import Logo from "./Logo";
import { TELEFONO, TELEFONO_VEHICULOS, type Telefono } from "../_data/telefonos";

export default function SiteHeader({ telefono = TELEFONO }: { telefono?: Telefono }) {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label="Abaco Ingeniería - inicio">
          <Logo className="h-11 w-auto" />
        </Link>
        <nav className="hidden items-center gap-5 md:flex">
          <Link href="/" className="text-sm font-medium text-slate-600 hover:text-slate-900">Inicio</Link>
          <Link href="/licencia-de-actividad" className="text-sm font-medium text-slate-600 hover:text-slate-900">Licencias</Link>
          <Link href="/peritaciones-judiciales" className="text-sm font-medium text-slate-600 hover:text-slate-900">Peritaciones</Link>
          <Link href="/tasaciones" className="text-sm font-medium text-slate-600 hover:text-slate-900">Tasaciones</Link>
          <Link href="/fichas-tecnicas" className="text-sm font-medium text-slate-600 hover:text-slate-900">Vehículos</Link>
          <a href={`tel:${telefono.tel}`} className="text-sm font-medium text-slate-600 hover:text-brand-navy">{telefono.texto}</a>
          <Link href={telefono === TELEFONO_VEHICULOS ? "#formulario" : "/#contacto"} className="rounded-xl bg-brand-navy px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-navy-dark">Contactar</Link>
        </nav>
      </div>
    </header>
  );
}
