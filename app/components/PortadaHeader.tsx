import Image from "next/image";
import Link from "next/link";
import { TELEFONO } from "../_data/telefonos";

const SERVICIOS = [
  ["Naves", "/proyecto-nave-industrial"],
  ["Licencias de apertura", "/licencia-de-actividad"],
  ["Peritaciones", "/peritaciones-judiciales"],
  ["Tasaciones", "/tasaciones"],
  ["Vehículos", "/fichas-tecnicas"],
];

export default function PortadaHeader() {
  return (
    <header>
      <div className="w">
        <Link href="/" aria-label="Abaco Ingeniería - inicio">
          <Image src="/images/logo-abaco-blanco.png" alt="Abaco Ingeniería" width={61} height={46} priority />
        </Link>
        <nav aria-label="Principal">
          {SERVICIOS.map(([nombre, href]) => <Link key={href} href={href}>{nombre}</Link>)}
          <a href={`tel:${TELEFONO.tel}`}>{TELEFONO.texto}</a>
          <Link className="btn p solo-g" href="#contacto">Contactar</Link>
          <a className="btn p solo-m" href={`tel:${TELEFONO.tel}`}>Llamar</a>
          <details className="menu solo-m">
            <summary className="btn s">Servicios</summary>
            <div>
              {SERVICIOS.map(([nombre, href]) => <Link key={href} href={href}>{nombre}</Link>)}
            </div>
          </details>
        </nav>
      </div>
    </header>
  );
}
