import Link from "next/link";
import {
  MessageCircle, ArrowRight, FileDown, CalendarCheck, CalendarClock, CalendarX,
  type LucideIcon,
} from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingWhatsApp from "@/components/ui/FloatingWhatsApp";
import SubPageCTA from "@/components/subpage/SubPageCTA";
import { POLITICA } from "@/config/content-politica";

import type { Metadata } from "next";

const TITLE = "Política de Agendamento e Cancelamento";
const DESCRIPTION =
  "Regras da MedFit para reserva de horário, cancelamento, remarcação e devolução de valores de consultas e avaliações.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/politica/" },
  openGraph: {
    title: `${TITLE} | MedFit`,
    description: DESCRIPTION,
    url: "/politica/",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "MedFit Saúde e Bem-estar" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} | MedFit`,
    description: DESCRIPTION,
    images: ["/og.png"],
  },
};

const BREADCRUMB = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Início", item: "https://www.medfit.med.br/" },
    { "@type": "ListItem", position: 2, name: TITLE, item: "https://www.medfit.med.br/politica/" },
  ],
};

const ICONS: Record<string, LucideIcon> = {
  check: CalendarCheck,
  clock: CalendarClock,
  x: CalendarX,
};

export default function Page() {
  const d = POLITICA;

  return (
    <>
      <Header />
      <main>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB) }} />

        {/* ── HERO ─────────────────────────────────────────── */}
        <section className="relative bg-bege overflow-hidden">
          <div className="absolute inset-0 dot-grid opacity-20 pointer-events-none" />
          <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full
                          bg-verde-light blur-[80px] opacity-40 translate-x-1/3 -translate-y-1/4 pointer-events-none" />

          <div className="wrap relative pt-28 pb-14 md:pb-20 lg:pt-36 lg:pb-24">
            <div className="grid lg:grid-cols-[1fr_400px] gap-12 items-center">

              {/* Texto */}
              <div>
                <p className="eyebrow mb-4">{d.eyebrow}</p>
                <h1 className="font-display text-display text-ink leading-[1.08] tracking-[-0.02em] mb-5">
                  {d.title}
                  <br /><span className="text-verde italic">{d.titleAccent}</span>
                </h1>
                <div className="w-10 h-[3px] bg-verde rounded-full mb-6" />
                <p className="text-ink-muted text-[15px] leading-relaxed max-w-md mb-2">{d.subtitle}</p>
                <p className="text-ink-faint text-[13px] mb-10">{d.vigencia}</p>
                <div className="flex flex-wrap items-center gap-3">
                  <Link href={d.cta.href} target="_blank" rel="noopener noreferrer"
                        className="btn-verde gap-2.5 group text-[14px] px-7 py-4">
                    <MessageCircle size={17} />
                    {d.cta.label}
                    <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
                  </Link>
                  <a href={d.pdf} target="_blank" rel="noopener noreferrer"
                     className="btn-ghost gap-2 text-[14px] px-6 py-4">
                    <FileDown size={16} />
                    Baixar em PDF
                  </a>
                </div>
              </div>

              {/* DESKTOP: card flutuante com o resumo */}
              <div className="hidden lg:block">
                <div className="bg-white rounded-5xl p-3 shadow-float">
                  <div className="rounded-4xl bg-bege-light p-7">
                    <p className="eyebrow mb-5">Resumo</p>
                    <div className="space-y-4">
                      {d.prazos.map((p) => {
                        const Icon = ICONS[p.icon];
                        return (
                          <div key={p.prazo} className="flex gap-3.5">
                            <div className="flex-shrink-0 w-9 h-9 rounded-xl bg-white flex items-center justify-center">
                              <Icon size={17} className="text-verde" />
                            </div>
                            <div>
                              <p className="text-ink text-[14px] font-semibold leading-snug">{p.prazo}</p>
                              <p className="text-ink-muted text-[13px] leading-snug">{p.regra}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ── PRAZOS ───────────────────────────────────────── */}
        <section className="py-10 md:py-14 border-t border-bege-mid" style={{ background: "#F5EFE6" }}>
          <div className="wrap">
            <div className="mb-8 pb-6 border-b border-bege-dark/40">
              <p className="eyebrow mb-3">{d.resumo.eyebrow}</p>
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
                <h2 className="font-display text-display-lg text-ink">{d.resumo.title}</h2>
                <p className="text-ink-muted text-[14px] leading-relaxed max-w-sm lg:text-right">
                  {d.resumo.body}
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {d.prazos.map((p) => {
                const Icon = ICONS[p.icon];
                return (
                  <div key={p.prazo}
                       className="group bg-white rounded-2xl border border-ink-border p-6
                                  hover:border-verde/25 hover:shadow-card hover:-translate-y-0.5
                                  transition-all duration-200">
                    <div className="w-10 h-10 rounded-xl bg-verde-light flex items-center justify-center mb-5
                                    group-hover:bg-verde transition-colors duration-300">
                      <Icon size={18} className="text-verde group-hover:text-white transition-colors duration-300" />
                    </div>
                    <h3 className="font-display text-[1.2rem] font-medium text-ink leading-snug">{p.prazo}</h3>
                    <p className="text-ink-faint text-[12px] mb-3">{p.detalhe}</p>
                    <p className="text-ink-muted text-[14px] leading-relaxed">{p.regra}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── REGRAS COMPLETAS ─────────────────────────────── */}
        <section className="sec-py border-t border-ink-border bg-white">
          <div className="wrap">
            <div className="mb-8 pb-6 border-b border-ink-border">
              <p className="eyebrow mb-3">{d.regras.eyebrow}</p>
              <h2 className="font-display text-display-lg text-ink">{d.regras.title}</h2>
            </div>
            <div>
              {d.secoes.map((s, i) => {
                const n = String(i + 1).padStart(2, "0");
                return (
                  <div key={s.titulo}
                       className="group relative flex gap-6 lg:gap-10 py-7 border-b border-ink-border last:border-0">
                    <span className="hidden md:block absolute right-0 top-6 font-display font-normal
                                     leading-none select-none pointer-events-none text-[5rem]"
                          style={{ color: "rgba(0,0,0,0.04)" }} aria-hidden="true">
                      {n}
                    </span>
                    <div className="flex-shrink-0 w-8 pt-0.5">
                      <span className="font-display text-sm font-semibold text-verde">{n}</span>
                    </div>
                    <div className="flex-1 max-w-2xl">
                      <h3 className="font-display text-[1.2rem] font-medium text-ink mb-2.5 leading-snug
                                     group-hover:text-verde transition-colors duration-300">
                        {s.titulo}
                      </h3>
                      <div className="space-y-2.5">
                        {s.itens.map((t) => (
                          <p key={t.slice(0, 40)} className="text-ink-muted text-[14px] leading-relaxed">{t}</p>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <SubPageCTA {...d.final} />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
