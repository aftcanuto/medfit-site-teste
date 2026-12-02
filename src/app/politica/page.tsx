import Link from "next/link";
import { MessageCircle, FileDown, ArrowRight } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingWhatsApp from "@/components/ui/FloatingWhatsApp";
import { POLITICA } from "@/config/content-politica";
import { SITE } from "@/config/content";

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

const ZONAS = ["#9AA8A2", "#3E8EC0", "#1D9E75", "#E09A2E", "#C8513A"];

function LinhaZonas() {
  return (
    <div className="flex h-[5px]" aria-hidden="true">
      {ZONAS.map((c) => (
        <span key={c} className="flex-1" style={{ background: c }} />
      ))}
    </div>
  );
}

export default function Page() {
  const d = POLITICA;

  return (
    <>
      <Header />
      <main>
        {/* HERO */}
        <section className="relative bg-bege overflow-hidden">
          <div className="absolute inset-0 dot-grid opacity-20 pointer-events-none" />
          <div className="wrap relative pt-28 pb-12 lg:pt-36 lg:pb-16">
            <p className="eyebrow mb-4">{d.eyebrow}</p>
            <h1 className="font-display text-display-lg text-ink leading-[1.12] tracking-[-0.015em] mb-5 max-w-3xl">
              {d.title}
            </h1>
            <div className="w-10 h-[3px] bg-verde rounded-full mb-6" />
            <p className="text-ink-muted text-lg leading-relaxed max-w-2xl mb-2">{d.subtitle}</p>
            <p className="text-ink-faint text-sm mb-8">{d.vigencia}</p>
            <a href={d.pdf} target="_blank" rel="noopener noreferrer"
               className="btn-ghost inline-flex items-center gap-2">
              <FileDown size={16} /> Baixar em PDF
            </a>
          </div>
        </section>
        <LinhaZonas />

        {/* CONTEÚDO */}
        <section className="bg-white">
          <div className="wrap py-14 lg:py-20">
            <div className="max-w-3xl">
              {d.secoes.map((s, i) => (
                <div key={s.titulo} className="py-7 border-b border-ink-border last:border-b-0">
                  <h2 className="font-display text-display-sm text-verde-dark flex items-center gap-3 mb-4">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-verde
                                     text-white text-sm font-semibold font-sans shrink-0">
                      {i + 1}
                    </span>
                    {s.titulo}
                  </h2>

                  {s.intro && <p className="text-ink-muted text-[15px] leading-relaxed mb-4">{s.intro}</p>}

                  {s.mostrarPrazos && (
                    <div className="grid gap-3 mb-5">
                      {d.prazos.map((p) => (
                        <div key={p.prazo}
                             className="grid sm:grid-cols-[200px_1fr] gap-2 sm:gap-5 items-center
                                        bg-bege-light rounded-2xl px-5 py-4 border-l-[6px]"
                             style={{ borderLeftColor: p.cor }}>
                          <div>
                            <p className="font-semibold text-ink">{p.prazo}</p>
                            <p className="text-ink-faint text-xs">{p.detalhe}</p>
                          </div>
                          <p className="text-ink-mid text-[15px] leading-relaxed">{p.regra}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="space-y-3">
                    {s.itens.map((t) => (
                      <p key={t.slice(0, 40)} className="text-ink-mid text-[15px] leading-relaxed">{t}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-bege">
          <LinhaZonas />
          <div className="wrap py-14 lg:py-16 text-center">
            <h2 className="font-display text-display-sm text-ink mb-3">Ficou com alguma dúvida?</h2>
            <p className="text-ink-muted text-[15px] mb-7 max-w-xl mx-auto">
              Fale com a gente pelo WhatsApp antes de confirmar o seu horário.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer"
                 className="btn-verde inline-flex items-center gap-2">
                <MessageCircle size={16} /> Falar no WhatsApp
              </a>
              <Link href="/" className="btn-ghost inline-flex items-center gap-2">
                Conheça a MedFit <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
