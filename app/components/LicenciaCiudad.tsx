import Link from "next/link";
import "../portada.css";
import {
  CITIES,
  CITY_CONTEXT,
  CITY_EXTRA_LINKS,
  CITY_EXTRA_SECTION,
  CITY_FAQS,
  CITY_GUIA,
  CITY_SEO_OVERRIDES,
  ESPECIALIDADES,
  SERVICIOS,
  getCityBySlug,
} from "../_data/cities";
import type { Negocio } from "../_data/negocios-licencia";
import { datosCiudad } from "./CityLandingTemplate";
import ContactoOscuro from "./ContactoOscuro";
import LocalPorNegocio from "./LocalPorNegocio";
import PortadaHeader from "./PortadaHeader";
import SiteFooter from "./SiteFooter";

const SERVICIO = "licencia-actividad";

const GARANTIAS = [
  ["+40 años", "de experiencia ininterrumpida desde 1983."],
  ["Ingeniero colegiado", "Manuel Marín Vicente · ITI."],
  ["Firma FNMT", "Documentación firmada digitalmente."],
  ["Presupuesto cerrado", "Sin sorpresas tras la consulta."],
];

/** «Tema: detalle» se muestra con el tema destacado; el resto de puntos, tal cual. */
function Punto({ texto }: { texto: string }) {
  const m = /^([^:.]{3,70}): (.+)$/.exec(texto);
  return <li>{m ? <><strong>{m[1]}:</strong> {m[2]}</> : texto}</li>;
}

/** Licencias por ciudad en el diseño oscuro. Usa los mismos datos que CityLandingTemplate. */
export default function LicenciaCiudad({ citySlug, negocios }: { citySlug: string; negocios: Negocio[] }) {
  const city = getCityBySlug(citySlug);
  if (!city) throw new Error(`Ciudad no encontrada en app/_data/cities.ts: ${citySlug}`);
  const config = SERVICIOS[SERVICIO];
  const nombre = `${config.nombreSeo} ${city.preposicion} ${city.nombre}`;
  const enlaces = CITY_EXTRA_LINKS[SERVICIO]?.[citySlug] ?? [];
  const extra = CITY_EXTRA_SECTION[SERVICIO]?.[citySlug];
  const guia = CITY_GUIA[SERVICIO]?.[citySlug];
  const { titulo, items } = ESPECIALIDADES[SERVICIO];

  return (
    <>
      <main className="portada">
        {datosCiudad(SERVICIO, city).map((d) => (
          <script key={d["@type"]} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }} />
        ))}
        <PortadaHeader />

        <LocalPorNegocio negocios={negocios} asunto={`${config.nombreCorto} en ${city.nombre}`}>
          <nav className="miga" aria-label="Migas de pan">
            <ol>
              <li><Link href="/">Inicio</Link></li>
              <li><Link href={config.hubPath}>{config.nombre}</Link></li>
              <li aria-current="page">{city.nombre}</li>
            </ol>
          </nav>
          <h1>{CITY_SEO_OVERRIDES[SERVICIO]?.[citySlug]?.h1 ?? nombre}</h1>
          <p>
            {config.descripcionCorta} Servicio en {city.nombre} y resto de la provincia de {city.provincia}, con
            ingeniero técnico colegiado y firma digital FNMT.
          </p>
        </LocalPorNegocio>

        <section className="lect">
          <div className="w">
            <h2>{nombre}: lo que necesitas saber</h2>
            <p>{CITY_CONTEXT[SERVICIO][citySlug]}</p>
          </div>
        </section>

        {extra && (
          <section className="lect">
            <div className="w">
              <h2>{extra.titulo}</h2>
              <div>
                {extra.parrafos.map((p) => <p key={p}>{p}</p>)}
                <h3>{extra.casosTitulo}</h3>
                <ul>{extra.casos.map((c) => <Punto key={c} texto={c} />)}</ul>
              </div>
            </div>
          </section>
        )}

        <section className="serv">
          <div className="w">
            <h2>{titulo} {city.preposicion} {city.nombre}</h2>
            {items.map((e) => (
              <div className="fila dos" key={e.titulo}>
                <h3>{e.href && citySlug === "almeria" ? <Link href={e.href}>{e.titulo}</Link> : e.titulo}</h3>
                <p>{e.cuerpo}</p>
              </div>
            ))}
          </div>
        </section>

        {guia && (
          <section className="guia">
            <div className="w">
              <aside>
                <nav aria-label="En esta guía">
                  <ol>
                    {guia.bloques.map((b, i) => <li key={b.titulo}><a href={`#guia-${i + 1}`}>{b.titulo}</a></li>)}
                  </ol>
                </nav>
              </aside>
              <div>
                <h2>{guia.titulo}</h2>
                <p>{guia.intro}</p>
                {guia.bloques.map((b, i) => (
                  <div key={b.titulo} id={`guia-${i + 1}`} className="bloque">
                    <h3>{b.titulo}</h3>
                    {b.parrafos.map((p) => <p key={p}>{p}</p>)}
                    {b.lista && <ul>{b.lista.map((l) => <Punto key={l} texto={l} />)}</ul>}
                  </div>
                ))}
                <div className="fuentes">
                  <h3>Fuentes</h3>
                  <ul>{guia.fuentes.map((f) => <li key={f}>{f}</li>)}</ul>
                </div>
              </div>
            </div>
          </section>
        )}

        <section className="lect">
          <div className="w">
            <h2>Tramitación sin desplazamientos, estés donde estés</h2>
            <div>
              <p>
                Abaco Ingeniería trabaja en toda España. La documentación se envía por correo electrónico y se firma
                digitalmente con FNMT, con plena validez ante cualquier ayuntamiento, juzgado, ITV o Jefatura Provincial
                de Tráfico. No necesitas desplazarte: si hay que ver el local o el vehículo, vamos nosotros.
              </p>
              <dl className="gar">
                {GARANTIAS.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}
              </dl>
            </div>
          </div>
        </section>

        <section className="preg">
          <div className="w">
            <h2>Preguntas frecuentes</h2>
            <dl>
              {CITY_FAQS[SERVICIO][citySlug].map((f) => <div key={f.q}><dt>{f.q}</dt><dd>{f.a}</dd></div>)}
            </dl>
          </div>
        </section>

        <section className="zona">
          <div className="w">
            {enlaces.length > 0 && (
              <>
                <h2>Páginas específicas para {city.nombre} y provincia</h2>
                <ul className="enl">
                  {enlaces.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}
                </ul>
              </>
            )}
            <h2>{config.nombre} en otras ciudades</h2>
            <p>También trabajamos en estas provincias. ¿Eres de otra? Igualmente trabajamos contigo: el servicio es 100% online.</p>
            <ul className="enl">
              {CITIES.filter((c) => c.slug !== citySlug).map((c) => (
                <li key={c.slug}><Link href={`${config.pathPrefix}${c.slug}`}>{config.nombreCorto} en {c.nombre}</Link></li>
              ))}
            </ul>
          </div>
        </section>

        <ContactoOscuro
          titulo={`Solicita ${config.nombreCorto.toLowerCase()} ${city.preposicion} ${city.nombre}`}
          texto="Cuéntanos tu caso y te respondemos en menos de 24 h con presupuesto cerrado."
        />
      </main>
      <SiteFooter oscuro />
    </>
  );
}
