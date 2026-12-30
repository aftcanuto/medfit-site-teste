// ============================================================
// NOVO SITE (identidade com as barras de zonas)
// O visual de cada página fica em src/redesign/pages/<pagina>.html,
// gerado por scripts/redesign/convert.py a partir do protótipo.
// Aqui ficam os metadados (Google, redes sociais) e os dados
// estruturados (schema.org) que Google, ChatGPT e Claude leem.
// ============================================================
import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { SITE } from "@/config/content";
import META from "./meta.json";

export type PageKey = keyof typeof META;
const ORG_ID = `${SITE.url}/#medfit`;

export const HOME_TITLE = "MedFit — Medicina, Avaliação Física e Performance em BH";
export const HOME_DESCRIPTION =
  "Medicina e fisiologia do exercício na Pampulha, BH: consulta médica, emagrecimento, atestado para TAF com ECG, teste de VO₂máx e avaliação física completa.";

export function pageMetadata(key: PageKey): Metadata {
  const m = META[key];
  const isHome = key === "home";
  const title = isHome ? HOME_TITLE : m.title;
  const description = isHome ? HOME_DESCRIPTION : m.description;
  const full = isHome ? HOME_TITLE : `${m.title} | ${SITE.name}`;
  const image = { url: `/og/${key}.jpg`, width: 1200, height: 630, alt: full };
  return {
    title: isHome ? { absolute: HOME_TITLE } : title,
    description,
    alternates: { canonical: m.route },
    openGraph: {
      title: full,
      description,
      url: m.route,
      siteName: SITE.fullName,
      locale: "pt_BR",
      type: "website",
      images: [image],
    },
    twitter: { card: "summary_large_image", title: full, description, images: [image.url] },
  };
}

const abs = (route: string) => `${SITE.url}${route}`;

type MetaEntry = { route: string; title: string; description: string; faq: string[][]; article?: boolean; parent?: string };
const entry = (key: PageKey) => META[key] as MetaEntry;

function breadcrumb(key: PageKey) {
  const m = entry(key);
  const items = [{ name: "Início", route: "/" }];
  if (m.parent) items.push({ name: "Artigos", route: entry(m.parent as PageKey).route });
  items.push({ name: m.title, route: m.route });
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: abs(it.route) })),
  };
}

function articleSchema(key: PageKey) {
  const m = entry(key);
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: m.title,
    description: m.description,
    url: abs(m.route),
    mainEntityOfPage: abs(m.route),
    inLanguage: "pt-BR",
    image: abs(`/og/${key}.jpg`),
    datePublished: key === "artigo-taf-mg" ? "2026-12-30" : key.startsWith("artigo-taf-") ? "2026-12-28" : "2026-12-22",
    dateModified: key === "artigo-taf-mg" ? "2026-12-30" : key.startsWith("artigo-taf-") ? "2026-12-28" : "2026-12-22",
    author: { "@id": `${SITE.url}/#andre` },
    publisher: { "@id": ORG_ID },
  };
}

function faqPage(key: PageKey) {
  const faq = entry(key).faq;
  if (!faq.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map(([q, a]) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}

const PROVIDERS: Partial<Record<PageKey, string[]>> = {
  medicina: ["denise"],
  emagrecimento: ["denise"],
  taf: ["denise", "andre"],
  atestado: ["denise"],
  performance: ["andre", "denise"],
  vo2: ["andre"],
  avaliacao: ["andre"],
};

function service(key: PageKey, name: string, serviceType: string) {
  const m = META[key];
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    serviceType,
    description: m.description,
    url: abs(m.route),
    areaServed: { "@type": "City", name: "Belo Horizonte" },
    provider: [{ "@id": ORG_ID }, ...(PROVIDERS[key] ?? []).map((p) => ({ "@id": `${SITE.url}/#${p}` }))],
  };
}

export const DENISE = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE.url}/#denise`,
  name: "Denise Nunes Lacerda",
  honorificPrefix: "Dra.",
  jobTitle: "Médica",
  identifier: { "@type": "PropertyValue", propertyID: "CRM-MG", value: "109474" },
  worksFor: { "@id": ORG_ID },
  sameAs: ["https://www.doctoralia.com.br/perfil/denise-nunes-lacerda"],
};
export const ANDRE = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE.url}/#andre`,
  name: "André Felipe Teixeira Canuto",
  alternateName: "André Canuto",
  jobTitle: "Profissional de Educação Física",
  identifier: { "@type": "PropertyValue", propertyID: "CREF-MG", value: "063968-G/MG" },
  worksFor: { "@id": ORG_ID },
  sameAs: ["https://instagram.com/canuto.saude"],
  hasCredential: [
    { "@type": "EducationalOccupationalCredential", name: "Antropometrista ISAK nível 1", credentialCategory: "certificate" },
    { "@type": "EducationalOccupationalCredential", name: "Bacharel em Educação Física", credentialCategory: "degree" },
  ],
  knowsAbout: ["Fisiologia do exercício", "Avaliação física", "Teste de VO₂máx", "Biomecânica da corrida", "Antropometria ISAK", "Preparação física para TAF"],
};

const SERVICES: Partial<Record<PageKey, [string, string]>> = {
  medicina: ["Consulta médica e atestados", "Consulta médica"],
  emagrecimento: ["Emagrecimento com acompanhamento médico", "Acompanhamento médico para emagrecimento"],
  performance: ["Avaliação de performance esportiva", "Avaliação física esportiva"],
  atestado: ["Atestado de aptidão física com ECG", "Atestado médico de aptidão física"],
  taf: ["Atestado médico para TAF e treinamento para TAF", "Atestado médico de aptidão física e preparação física para concursos"],
  vo2: ["Teste de VO₂máx com ventilometria esportiva", "Teste de VO₂máx"],
  avaliacao: ["Avaliação física completa", "Avaliação física"],
};

function articleList() {
  const keys = (Object.keys(META) as PageKey[]).filter((k) => entry(k).parent === "artigos");
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: entry("artigos" as PageKey).title,
    description: entry("artigos" as PageKey).description,
    url: abs(entry("artigos" as PageKey).route),
    inLanguage: "pt-BR",
    publisher: { "@id": ORG_ID },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: keys.map((k, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: abs(entry(k).route),
        name: entry(k).title,
      })),
    },
  };
}

export function schemas(key: PageKey): object[] {
  const out: object[] = [];
  if (key === ("artigos" as PageKey)) out.push(articleList());
  if (key !== "home") out.push(breadcrumb(key));
  const s = SERVICES[key];
  if (s) out.push(service(key, s[0], s[1]));
  if (entry(key).article) out.push(articleSchema(key), ANDRE);
  if (key === "sobre") out.push(DENISE, ANDRE);
  else if (PROVIDERS[key]) PROVIDERS[key]!.forEach((p) => out.push(p === "denise" ? DENISE : ANDRE));
  const f = faqPage(key);
  if (f) out.push(f);
  return out;
}

export function RedesignPage({ name, replace }: { name: PageKey; replace?: Record<string, string> }) {
  let html = fs.readFileSync(path.join(process.cwd(), "src/redesign/pages", `${name}.html`), "utf8");
  for (const [k, v] of Object.entries(replace ?? {})) html = html.split(k).join(v);
  return (
    <>
      {schemas(name).map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
      <div id="medfit" dangerouslySetInnerHTML={{ __html: html }} />
    </>
  );
}
