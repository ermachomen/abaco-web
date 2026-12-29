import type { Metadata, Viewport } from "next";
import { NEGOCIOS_ALMERIA } from "../_data/negocios-licencia";
import { buildCityLandingMetadata } from "../components/CityLandingTemplate";
import LicenciaCiudad from "../components/LicenciaCiudad";

export const viewport: Viewport = { themeColor: "#070d28" };

export const metadata: Metadata = buildCityLandingMetadata("licencia-actividad", "almeria");

export default function Page() {
  return <LicenciaCiudad citySlug="almeria" negocios={NEGOCIOS_ALMERIA} />;
}
