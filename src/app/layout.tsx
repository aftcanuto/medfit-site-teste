import type { Metadata, Viewport } from "next";
import { SITE } from "@/config/content";
import { HOME_TITLE, HOME_DESCRIPTION } from "@/redesign/site";

export const viewport: Viewport = {
  themeColor: "#F0EAE0",
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  verification: {
    other: { "msvalidate.01": "ECD793D6225D0CFE628E16AC1778EB22" },
  },
  title: {
    default: HOME_TITLE,
    template: `%s | ${SITE.name}`,
  },
  description: HOME_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: "/",
    siteName: SITE.fullName,
    locale: "pt_BR",
    type: "website",
    images: [{ url: "/og/home.jpg", width: 1200, height: 630, alt: "MedFit Saúde e Bem-estar" }],
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: ["/og/home.jpg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalBusiness",
  "@id": `${SITE.url}/#medfit`,
  name: SITE.fullName,
  alternateName: SITE.name,
  description: SITE.description,
  url: `${SITE.url}/`,
  logo: `${SITE.url}/midia/img/logo-v.png`,
  image: `${SITE.url}/og/home.jpg`,
  telephone: SITE.whatsapp.replace("https://wa.me/", "+"),
  email: SITE.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${SITE.address.street}, ${SITE.address.complement}, São José (Pampulha)`,
    addressLocality: SITE.address.city,
    addressRegion: SITE.address.state,
    postalCode: SITE.address.cep,
    addressCountry: "BR",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: -19.861594536183574,
    longitude: -43.969530724016316,
  },
  areaServed: { "@type": "City", name: "Belo Horizonte" },
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: "07:00", closes: "22:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["PublicHolidays"], opens: "07:00", closes: "13:00" },
  ],
  specialOpeningHoursSpecification: [
    { "@type": "OpeningHoursSpecification", validFrom: "2026-12-25", validThrough: "2026-12-25", opens: "00:00", closes: "00:00" },
    { "@type": "OpeningHoursSpecification", validFrom: "2027-01-01", validThrough: "2027-01-01", opens: "00:00", closes: "00:00" },
  ],
  sameAs: [SITE.instagram, "https://www.google.com/maps?cid=2934478219342070329"],
  hasMap: "https://www.google.com/maps?cid=2934478219342070329",
  knowsAbout: [
    "Teste de VO₂máx",
    "Ventilometria esportiva",
    "Limiares ventilatórios",
    "Zonas de treino",
    "Avaliação física",
    "Composição corporal",
    "Biomecânica da corrida",
    "Atestado médico de aptidão física para TAF",
    "Eletrocardiograma",
    "Emagrecimento",
    "Saúde metabólica e hormonal",
    "Avaliação médica para a prática esportiva",
  ],
  employee: [{ "@id": `${SITE.url}/#denise` }, { "@id": `${SITE.url}/#andre` }],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@0,700;0,800;1,800&family=Inter:wght@400;500;600;700;800&family=Playfair+Display:ital,wght@0,700;0,800;1,700;1,800&display=swap"
        />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
