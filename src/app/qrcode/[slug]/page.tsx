// ============================================================
// QR CODES MEDFIT — painel oculto
// Só existe no caminho definido em QR_ADMIN_SLUG.
// Qualquer outro caminho em /qrcode/* é tratado pelo middleware.
// ============================================================

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isAuthenticated } from "@/lib/qr/auth";
import { readStoreFresh } from "@/lib/qr/store";
import type { QrStore } from "@/lib/qr/types";
import LoginForm from "./LoginForm";
import AdminPanel from "./AdminPanel";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  title: { absolute: "MedFit" },
  description: "",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
  alternates: { canonical: null },
  openGraph: null,
  twitter: null,
};

export default async function QrAdminPage({ params }: { params: { slug: string } }) {
  const adminSlug = (process.env.QR_ADMIN_SLUG || "").toLowerCase();
  if (!adminSlug || params.slug.toLowerCase() !== adminSlug) notFound();

  if (!isAuthenticated()) {
    return <LoginForm />;
  }

  let store: QrStore = {};
  let loadError: string | null = null;
  try {
    store = await readStoreFresh();
  } catch (err) {
    loadError = err instanceof Error ? err.message : "Erro ao carregar os QR codes.";
  }

  const base = (process.env.QR_PUBLIC_BASE || "https://www.medfit.med.br/qrcode/").replace(/\/?$/, "/");

  return (
    <AdminPanel
      initialStore={store}
      loadError={loadError}
      publicBase={base}
      adminSlug={adminSlug}
    />
  );
}
