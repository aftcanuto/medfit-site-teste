"use client";

// ============================================================
// QR CODES MEDFIT — painel de gestão
// ============================================================

import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import clsx from "clsx";
import {
  Check,
  Copy,
  ExternalLink,
  LogOut,
  Palette,
  Pencil,
  Plus,
  QrCode,
  Search,
  Trash2,
  X,
} from "lucide-react";
import {
  createAction,
  deleteAction,
  logoutAction,
  saveStyleAction,
  updateAction,
  type ActionResult,
} from "./actions";
import QrDesigner from "./QrDesigner";
import { slugify } from "@/lib/qr/slug";
import { STORE_LIMIT_BYTES, type QrEntry, type QrStore, type QrStyle } from "@/lib/qr/types";

type Props = {
  initialStore: QrStore;
  loadError: string | null;
  publicBase: string;
  adminSlug: string;
};

export default function AdminPanel({ initialStore, loadError, publicBase }: Props) {
  const router = useRouter();
  const [store, setStore] = useState<QrStore>(initialStore);
  const [error, setError] = useState<string | null>(loadError);
  const [toast, setToast] = useState<string | null>(null);
  const [showNew, setShowNew] = useState(false);
  const [designing, setDesigning] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [, startTransition] = useTransition();

  const used = useMemo(() => new TextEncoder().encode(JSON.stringify(store)).length, [store]);
  const usedPct = Math.min(100, Math.round((used / STORE_LIMIT_BYTES) * 100));

  const entries = useMemo(() => {
    const q = query.trim().toLowerCase();
    return Object.entries(store)
      .filter(([slug, e]) => !q || slug.includes(q) || e.n.toLowerCase().includes(q) || e.u.toLowerCase().includes(q))
      .sort((a, b) => (b[1].c || "").localeCompare(a[1].c || "") || a[1].n.localeCompare(b[1].n));
  }, [store, query]);

  const total = Object.keys(store).length;
  const active = Object.values(store).filter((e) => e.a).length;

  const linkFor = (slug: string) => `${publicBase}${slug}/`;

  function flash(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(null), 2200);
  }

  async function run(p: Promise<ActionResult<QrStore>>, okMsg?: string): Promise<boolean> {
    const res = await p;
    if (res.ok) {
      if (res.data) setStore(res.data);
      setError(null);
      if (okMsg) flash(okMsg);
      return true;
    }
    setError(res.error);
    if (res.error.includes("Sessão expirada")) router.refresh();
    return false;
  }

  function logout() {
    startTransition(async () => {
      await logoutAction();
      router.refresh();
    });
  }

  const designingEntry = designing ? store[designing] : null;

  return (
    <div className="min-h-screen bg-bege-light">
      {/* Topo */}
      <header className="sticky top-0 z-30 border-b border-ink-border bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-verde-deep text-white">
              <QrCode size={18} />
            </span>
            <div>
              <h1 className="font-display text-lg leading-tight text-ink">QR Codes</h1>
              <p className="text-[11px] uppercase tracking-[0.16em] text-ink-faint">MedFit · painel privado</p>
            </div>
          </div>
          <button
            onClick={logout}
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm text-ink-muted transition hover:bg-ink-ghost hover:text-ink"
          >
            <LogOut size={16} /> <span className="hidden sm:inline">Sair</span>
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8">
        {/* Resumo */}
        <div className="mb-6 grid grid-cols-3 gap-3">
          <Stat label="QR codes" value={String(total)} />
          <Stat label="Ativos" value={String(active)} />
          <div className="rounded-xl border border-ink-border bg-white px-4 py-3">
            <p className="text-[11px] uppercase tracking-wider text-ink-faint">Espaço usado</p>
            <p className="font-display text-2xl text-ink">{usedPct}%</p>
            <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-bege-mid">
              <div
                className={clsx("h-full rounded-full", usedPct > 85 ? "bg-amber-500" : "bg-verde")}
                style={{ width: `${Math.max(2, usedPct)}%` }}
              />
            </div>
          </div>
        </div>

        {error && (
          <div role="alert" className="mb-5 flex items-start justify-between gap-3 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
            <span>{error}</span>
            <button onClick={() => setError(null)} aria-label="Fechar aviso">
              <X size={16} />
            </button>
          </div>
        )}

        {/* Ações */}
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <label className="flex flex-1 items-center gap-2 rounded-full border border-ink-border bg-white px-4 py-2.5 sm:max-w-xs">
            <Search size={16} className="text-ink-faint" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar"
              className="w-full bg-transparent text-sm outline-none"
            />
          </label>
          <button
            onClick={() => setShowNew(true)}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-verde px-5 py-2.5 text-sm font-medium text-white transition hover:bg-verde-dark"
          >
            <Plus size={17} /> Novo QR code
          </button>
        </div>

        {showNew && (
          <NewForm
            publicBase={publicBase}
            onCancel={() => setShowNew(false)}
            onCreate={async (input) => {
              const ok = await run(createAction(input), "QR code criado");
              if (ok) {
                setShowNew(false);
                const slug = input.slug || slugify(input.name);
                setDesigning(slug);
              }
              return ok;
            }}
          />
        )}

        {/* Lista */}
        {entries.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-bege-dark bg-white/60 px-6 py-14 text-center">
            <QrCode size={32} className="mx-auto mb-3 text-bege-dark" />
            <p className="text-ink-muted">
              {total === 0 ? "Nenhum QR code ainda. Crie o primeiro." : "Nada encontrado nessa busca."}
            </p>
          </div>
        ) : (
          <ul className="space-y-3">
            {entries.map(([slug, entry]) => (
              <QrCard
                key={slug}
                slug={slug}
                entry={entry}
                link={linkFor(slug)}
                onCopy={() => {
                  navigator.clipboard.writeText(linkFor(slug));
                  flash("Link copiado");
                }}
                onToggle={() =>
                  run(updateAction(slug, { active: !entry.a }), entry.a ? "QR code desativado" : "QR code ativado")
                }
                onEdit={(patch) => run(updateAction(slug, patch), "Alterações salvas")}
                onDelete={() => run(deleteAction(slug), "QR code excluído")}
                onDesign={() => setDesigning(slug)}
              />
            ))}
          </ul>
        )}

        <p className="mt-10 text-center text-xs leading-relaxed text-ink-faint">
          Alterações de destino e de status levam alguns segundos para valer em todos os acessos.
        </p>
      </main>

      {designing && designingEntry && (
        <QrDesigner
          key={designing}
          name={designingEntry.n}
          link={linkFor(designing)}
          initialStyle={designingEntry.s}
          onClose={() => setDesigning(null)}
          onSave={(style: QrStyle | null) => run(saveStyleAction(designing, style), style ? undefined : "Estilo padrão restaurado")}
        />
      )}

      {toast && (
        <div className="fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 rounded-full bg-verde-deep px-4 py-2 text-sm text-white shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
}

// ---------- componentes ----------

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-ink-border bg-white px-4 py-3">
      <p className="text-[11px] uppercase tracking-wider text-ink-faint">{label}</p>
      <p className="font-display text-2xl text-ink">{value}</p>
    </div>
  );
}

function NewForm({
  publicBase,
  onCancel,
  onCreate,
}: {
  publicBase: string;
  onCancel: () => void;
  onCreate: (input: { name: string; url: string; slug?: string }) => Promise<boolean>;
}) {
  const [name, setName] = useState("");
  const [url, setUrl] = useState("");
  const [slug, setSlug] = useState("");
  const [slugTouched, setSlugTouched] = useState(false);
  const [pending, setPending] = useState(false);

  const effectiveSlug = slugTouched ? slug : slugify(name);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setPending(true);
    await onCreate({ name, url, slug: effectiveSlug || undefined });
    setPending(false);
  }

  return (
    <form onSubmit={submit} className="mb-6 rounded-2xl border border-verde-border bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-display text-lg text-ink">Novo QR code</h2>
        <button type="button" onClick={onCancel} className="text-ink-faint hover:text-ink" aria-label="Cancelar">
          <X size={18} />
        </button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Nome (só você vê)">
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ex.: Cartão de visita"
            className={inputCls}
            maxLength={60}
            autoFocus
          />
        </Field>
        <Field label="Link de destino">
          <input
            required
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://..."
            className={inputCls}
            inputMode="url"
          />
        </Field>
        <Field label="Código no link" className="sm:col-span-2">
          <div className="flex items-stretch overflow-hidden rounded-lg border border-ink-border bg-surface-subtle focus-within:border-verde focus-within:ring-2 focus-within:ring-verde/20">
            <span className="hidden items-center pl-3 text-sm text-ink-faint sm:flex">
              {publicBase.replace(/^https?:\/\//, "")}
            </span>
            <input
              value={effectiveSlug}
              onChange={(e) => {
                setSlugTouched(true);
                setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ""));
              }}
              placeholder="cartao-de-visita"
              className="w-full bg-transparent px-3 py-2.5 text-sm text-ink outline-none sm:pl-0"
              maxLength={40}
            />
          </div>
          <p className="mt-1.5 text-[11px] text-ink-faint">
            Não dá para trocar o código depois de impresso. O destino você muda quando quiser.
          </p>
        </Field>
      </div>
      <div className="mt-5 flex justify-end gap-2">
        <button type="button" onClick={onCancel} className="rounded-full px-4 py-2.5 text-sm text-ink-muted hover:text-ink">
          Cancelar
        </button>
        <button
          type="submit"
          disabled={pending}
          className="rounded-full bg-verde px-5 py-2.5 text-sm font-medium text-white transition hover:bg-verde-dark disabled:opacity-60"
        >
          {pending ? "Criando…" : "Criar e personalizar"}
        </button>
      </div>
    </form>
  );
}

function QrCard({
  slug,
  entry,
  link,
  onCopy,
  onToggle,
  onEdit,
  onDelete,
  onDesign,
}: {
  slug: string;
  entry: QrEntry;
  link: string;
  onCopy: () => void;
  onToggle: () => Promise<boolean>;
  onEdit: (patch: { name?: string; url?: string }) => Promise<boolean>;
  onDelete: () => Promise<boolean>;
  onDesign: () => void;
}) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(entry.n);
  const [url, setUrl] = useState(entry.u);
  const [busy, setBusy] = useState(false);
  const [confirmDel, setConfirmDel] = useState(false);

  async function act(fn: () => Promise<boolean>) {
    setBusy(true);
    const ok = await fn();
    setBusy(false);
    return ok;
  }

  return (
    <li
      className={clsx(
        "rounded-2xl border bg-white p-4 transition sm:p-5",
        entry.a ? "border-ink-border" : "border-dashed border-bege-dark bg-white/60"
      )}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 flex-1">
          <div className="mb-1 flex items-center gap-2">
            <span
              className={clsx(
                "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium",
                entry.a ? "bg-verde-light text-verde-dark" : "bg-bege-mid text-ink-muted"
              )}
            >
              <span className={clsx("h-1.5 w-1.5 rounded-full", entry.a ? "bg-verde" : "bg-ink-faint")} />
              {entry.a ? "Ativo" : "Desativado"}
            </span>
            {entry.c && <span className="text-[11px] text-ink-faint">criado em {formatDate(entry.c)}</span>}
          </div>

          {editing ? (
            <div className="mt-2 space-y-3">
              <Field label="Nome">
                <input value={name} onChange={(e) => setName(e.target.value)} className={inputCls} maxLength={60} />
              </Field>
              <Field label="Link de destino">
                <input value={url} onChange={(e) => setUrl(e.target.value)} className={inputCls} inputMode="url" />
              </Field>
              <div className="flex gap-2">
                <button
                  disabled={busy}
                  onClick={async () => {
                    if (await act(() => onEdit({ name, url }))) setEditing(false);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-verde px-4 py-2 text-sm font-medium text-white hover:bg-verde-dark disabled:opacity-60"
                >
                  <Check size={15} /> Salvar
                </button>
                <button
                  onClick={() => {
                    setEditing(false);
                    setName(entry.n);
                    setUrl(entry.u);
                  }}
                  className="rounded-full px-4 py-2 text-sm text-ink-muted hover:text-ink"
                >
                  Cancelar
                </button>
              </div>
            </div>
          ) : (
            <>
              <h3 className="truncate text-base font-medium text-ink">{entry.n}</h3>
              <button
                onClick={onCopy}
                className="group mt-1 flex max-w-full items-center gap-1.5 text-sm text-verde-dark"
                title="Copiar link do QR code"
              >
                <span className="truncate">{link.replace(/^https?:\/\//, "")}</span>
                <Copy size={13} className="shrink-0 opacity-50 group-hover:opacity-100" />
              </button>
              <p className="mt-1.5 flex min-w-0 items-center gap-1.5 text-sm text-ink-muted">
                <span className="shrink-0 text-ink-faint">→</span>
                <a href={entry.u} target="_blank" rel="noreferrer" className="truncate hover:text-ink hover:underline">
                  {entry.u}
                </a>
              </p>
            </>
          )}
        </div>

        {!editing && (
          <div className="flex flex-wrap items-center gap-1.5 sm:justify-end">
            <IconBtn onClick={onDesign} label="Personalizar e baixar" primary>
              <Palette size={16} />
              <span className="text-xs">QR code</span>
            </IconBtn>
            <IconBtn onClick={() => setEditing(true)} label="Editar">
              <Pencil size={16} />
            </IconBtn>
            <IconBtn onClick={() => window.open(link, "_blank")} label="Testar link">
              <ExternalLink size={16} />
            </IconBtn>
            <button
              role="switch"
              aria-checked={entry.a}
              aria-label={entry.a ? "Desativar" : "Ativar"}
              title={entry.a ? "Desativar" : "Ativar"}
              disabled={busy}
              onClick={() => act(onToggle)}
              className={clsx(
                "relative mx-1 h-6 w-11 rounded-full transition disabled:opacity-50",
                entry.a ? "bg-verde" : "bg-bege-dark"
              )}
            >
              <span
                className={clsx(
                  "absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all",
                  entry.a ? "left-[22px]" : "left-0.5"
                )}
              />
            </button>
            {confirmDel ? (
              <span className="flex items-center gap-1 rounded-full bg-red-50 py-1 pl-3 pr-1 text-xs text-red-700">
                Excluir?
                <button
                  disabled={busy}
                  onClick={() => act(onDelete)}
                  className="rounded-full bg-red-600 px-2.5 py-1 font-medium text-white hover:bg-red-700"
                >
                  Sim
                </button>
                <button onClick={() => setConfirmDel(false)} className="rounded-full px-2 py-1 hover:bg-red-100">
                  Não
                </button>
              </span>
            ) : (
              <IconBtn onClick={() => setConfirmDel(true)} label="Excluir" danger>
                <Trash2 size={16} />
              </IconBtn>
            )}
          </div>
        )}
      </div>
      {confirmDel && (
        <p className="mt-3 text-xs text-red-700">
          Excluir apaga o código para sempre: QR codes já impressos com <strong>{slug}</strong> param de funcionar. Se
          quiser só pausar, use o botão de ativar/desativar.
        </p>
      )}
    </li>
  );
}

function IconBtn({
  children,
  onClick,
  label,
  primary,
  danger,
}: {
  children: React.ReactNode;
  onClick: () => void;
  label: string;
  primary?: boolean;
  danger?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      title={label}
      aria-label={label}
      className={clsx(
        "inline-flex h-9 items-center gap-1.5 rounded-full px-3 transition",
        primary && "bg-verde-light text-verde-dark hover:bg-verde hover:text-white",
        danger && "text-ink-faint hover:bg-red-50 hover:text-red-600",
        !primary && !danger && "text-ink-muted hover:bg-ink-ghost hover:text-ink"
      )}
    >
      {children}
    </button>
  );
}

function Field({ label, children, className }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <label className={clsx("block", className)}>
      <span className="mb-1.5 block text-xs text-ink-muted">{label}</span>
      {children}
    </label>
  );
}

const inputCls =
  "w-full rounded-lg border border-ink-border bg-surface-subtle px-3 py-2.5 text-sm text-ink outline-none transition focus:border-verde focus:bg-white focus:ring-2 focus:ring-verde/20";

function formatDate(iso: string) {
  const [y, m, d] = iso.split("-");
  return d && m && y ? `${d}/${m}/${y}` : iso;
}
