import Image from "next/image";
import Link from "next/link";
import "../oscura.css";
import { CABECERAS } from "../_data/servicios";
import { TELEFONO, TELEFONO_VEHICULOS, TELEFONO_PERITACIONES, type Telefono } from "../_data/telefonos";

/** `nacional`: páginas a las que se llega desde la portada, que no enlazan al mapa con las páginas de zona. */
export default function SiteFooter({ telefono = TELEFONO, nacional = false }: { telefono?: Telefono; nacional?: boolean }) {
  return (
    <footer className="pie-oscuro">
      <div className="mx-auto max-w-7xl px-6 pb-28 pt-14 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <Link href="/" aria-label="Abaco Ingeniería - inicio">
              <Image src="/images/logo-abaco-blanco.png" alt="Abaco Ingeniería" width={53} height={40} className="h-10 w-auto" />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-6">
              Oficina técnica de ingeniería con cobertura nacional. Ingeniero colegiado desde 1983.
            </p>
            <p className="mt-3 text-xs">abacoingeniería® · Marca registrada</p>
          </div>

          <nav aria-label="Servicios">
            <h3 className="font-semibold">Servicios</h3>
            <ul className="mt-4 space-y-2 text-sm">
              {CABECERAS.map(([nombre, href]) => <li key={href}><Link href={href}>{nombre}</Link></li>)}
            </ul>
          </nav>

          <div>
            <h3 className="font-semibold">Contacto</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li><a href={`tel:${telefono.tel}`}>{telefono.texto}</a></li>
              {telefono === TELEFONO && (
                <>
                  <li><a href={`tel:${TELEFONO_PERITACIONES.tel}`}>Peritaciones: {TELEFONO_PERITACIONES.texto}</a></li>
                  <li><a href={`tel:${TELEFONO_VEHICULOS.tel}`}>Vehículos y certificados: {TELEFONO_VEHICULOS.texto}</a></li>
                </>
              )}
              {telefono !== TELEFONO_VEHICULOS && (
                <li><a href="mailto:info@abacoingenieria.es" className="break-all">info@abacoingenieria.es</a></li>
              )}
              <li>Lun–Vie 9:00–14:00<br />Lun–Jue 16:00–19:00</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#1b2758] pt-6 text-xs sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} abacoingeniería®. Todos los derechos reservados.</p>
          <nav aria-label="Enlaces legales">
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              <li><Link href="/aviso-legal">Aviso legal</Link></li>
              <li><Link href="/politica-privacidad">Política de privacidad</Link></li>
              <li><Link href="/politica-cookies">Política de cookies</Link></li>
              {!nacional && <li><Link href="/mapa-web">Mapa web</Link></li>}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
