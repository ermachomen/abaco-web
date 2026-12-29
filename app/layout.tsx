import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import WhatsAppWidget from "./components/WhatsAppWidget";
import ContactTracker from "./components/ContactTracker";
import SiteJsonLd from "./components/SiteJsonLd";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://www.ingenierial.es";

export const viewport: Viewport = { themeColor: "#070d28" };

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Estudio de Ingeniería | Abaco Ingeniería",
    // Sin marca: Google ya muestra el nombre del sitio y cortaba los títulos
    template: "%s",
  },
  description:
    "Estudio de ingeniería con ingeniero colegiado desde 1983: licencias de apertura, proyectos, peritaciones, tasaciones y homologación de vehículos en toda España.",
  keywords: [
    "ingeniería nacional",
    "ingeniero técnico industrial",
    "oficina técnica España",
    "licencia de actividad España",
    "licencia de apertura España",
    "proyecto técnico de actividad",
    "proyecto apertura local",
    "peritaciones judiciales España",
    "perito judicial ingeniero",
    "informes periciales",
    "tasaciones técnicas",
    "tasación inmueble",
    "tasación judicial",
    "ficha técnica reducida",
    "homologación coche importado",
    "homologación vehículo USA",
    "pasar ITV coche extranjero",
    "consultoría técnica",
    "ingeniero colegiado",
    "firma digital FNMT",
    "Abaco Ingeniería",
  ],
  authors: [{ name: "Abaco Ingeniería", url: siteUrl }],
  creator: "Abaco Ingeniería",
  publisher: "Abaco Ingeniería",
  category: "Engineering",
  applicationName: "Abaco Ingeniería",
  referrer: "origin-when-cross-origin",
  formatDetection: { telephone: true, address: true, email: true },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    google: "49oMVv0acqN89KeaiGU9w4PwuJy7dmRzcMsjvHdEetE",
  },
  alternates: {
    canonical: "/",
    languages: {
      "es-ES": "/",
      "x-default": "/",
    },
  },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: siteUrl,
    siteName: "Abaco Ingeniería",
    title: "Estudio de Ingeniería | Abaco Ingeniería",
    description:
      "Oficina técnica nacional con más de 40 años de trayectoria. Servicios técnicos para particulares, empresas y administraciones en toda España. 100% online con firma digital FNMT.",
    images: [
      {
        url: "/images/og-abaco.jpg",
        width: 1200,
        height: 630,
        alt: "Abaco Ingeniería – Oficina técnica nacional",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Estudio de Ingeniería | Abaco Ingeniería",
    description:
      "Oficina técnica nacional. Servicio 100% online con firma digital FNMT.",
    images: ["/images/og-abaco.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <SiteJsonLd />
      </head>
      <body className="min-h-full flex flex-col">
        {children}
        <WhatsAppWidget />
        <ContactTracker />
      </body>
    </html>
  );
}
