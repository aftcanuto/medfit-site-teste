import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Link indisponível",
  robots: { index: false, follow: false },
  alternates: { canonical: null },
};

export default function QrIndisponivel() {
  return (
    <main className="min-h-screen bg-bege-light flex items-center justify-center px-6">
      <div className="max-w-sm w-full text-center">
        <Image
          src="/logo.png"
          alt="MedFit"
          width={160}
          height={62}
          className="mx-auto mb-10 h-auto w-40"
          priority
        />
        <h1 className="font-display text-3xl text-ink mb-3">Link indisponível</h1>
        <p className="text-ink-muted leading-relaxed mb-8">
          Este QR code não está ativo no momento.
        </p>
        <a
          href="/"
          className="inline-flex items-center justify-center rounded-full bg-verde px-6 py-3 text-sm font-medium text-white transition hover:bg-verde-dark"
        >
          Ir para o site da MedFit
        </a>
      </div>
    </main>
  );
}
