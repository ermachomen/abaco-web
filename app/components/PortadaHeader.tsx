import Image from "next/image";
import Link from "next/link";
import "../oscura.css";
import { TELEFONO, type Telefono } from "../_data/telefonos";
import { CABECERAS } from "../_data/servicios";

/** Cabecera de toda la web. `contacto` es el ancla del formulario de la página, o /#contacto si no tiene. */
export default function PortadaHeader({ telefono = TELEFONO, contacto = "#contacto" }: { telefono?: Telefono; contacto?: string }) {
  return (
    <header className="cabn">
      <div className="w">
        <Link href="/" aria-label="Abaco Ingeniería - inicio">
          <Image src="/images/logo-abaco-blanco.png" alt="Abaco Ingeniería" width={61} height={46} priority />
        </Link>
        <nav aria-label="Principal">
          {CABECERAS.map(([nombre, href]) => <Link key={href} href={href}>{nombre}</Link>)}
          <a href={`tel:${telefono.tel}`}>{telefono.texto}</a>
          <Link className="btn p solo-g" href={contacto}>Contactar</Link>
          <a className="btn p solo-m" href={`tel:${telefono.tel}`}>Llamar</a>
          <details className="menu solo-m">
            <summary className="btn s">Servicios</summary>
            <div>
              {CABECERAS.map(([nombre, href]) => <Link key={href} href={href}>{nombre}</Link>)}
            </div>
          </details>
        </nav>
      </div>
    </header>
  );
}
