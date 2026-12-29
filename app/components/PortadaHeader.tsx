import Image from "next/image";
import Link from "next/link";
import { TELEFONO } from "../_data/telefonos";

export default function PortadaHeader() {
  return (
    <header>
      <div className="w">
        <Link href="/" aria-label="Abaco Ingeniería - inicio">
          <Image src="/images/logo-abaco-blanco.png" alt="Abaco Ingeniería" width={61} height={46} priority />
        </Link>
        <nav aria-label="Principal">
          <Link href="/#nave">Naves</Link>
          <Link href="/#servicios">Servicios</Link>
          <Link href="/#metodo">Cómo trabajamos</Link>
          <Link href="/#firma">Quién firma</Link>
          <a className="tel-c" href={`tel:${TELEFONO.tel}`}>{TELEFONO.texto}</a>
          <Link className="btn p solo-g" href="#contacto">Contactar</Link>
          <a className="btn p solo-m" href={`tel:${TELEFONO.tel}`}>Llamar</a>
        </nav>
      </div>
    </header>
  );
}
