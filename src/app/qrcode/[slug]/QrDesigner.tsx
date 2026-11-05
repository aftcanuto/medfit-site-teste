"use client";

// ============================================================
// QR CODES MEDFIT — personalização e download do QR code
// ============================================================

import { useEffect, useMemo, useRef, useState } from "react";
import type QRCodeStylingType from "qr-code-styling";
import { AlertTriangle, Download, ImagePlus, RotateCcw, Save, X } from "lucide-react";
import clsx from "clsx";
import { buildQrOptions, contrastRatio, isInverted } from "@/lib/qr/render";
import { DEFAULT_STYLE, type QrStyle } from "@/lib/qr/types";

type Props = {
  name: string;
  link: string;
  initialStyle?: QrStyle;
  onSave: (style: QrStyle | null) => Promise<boolean>;
  onClose: () => void;
};

const DOTS: { v: QrStyle["d"]; label: string }[] = [
  { v: "square", label: "Quadrado" },
  { v: "rounded", label: "Arredondado" },
  { v: "extra-rounded", label: "Bem redondo" },
  { v: "dots", label: "Pontos" },
  { v: "classy", label: "Elegante" },
  { v: "classy-rounded", label: "Elegante redondo" },
];

const CORNERS: { v: QrStyle["cs"]; label: string }[] = [
  { v: "square", label: "Quadrado" },
  { v: "extra-rounded", label: "Arredondado" },
  { v: "dot", label: "Círculo" },
];

const CORNER_DOTS: { v: QrStyle["cd"]; label: string }[] = [
  { v: "square", label: "Quadrado" },
  { v: "dot", label: "Círculo" },
];

const PRESETS: { label: string; style: QrStyle }[] = [
  { label: "MedFit verde", style: DEFAULT_STYLE },
  {
    label: "Degradê MedFit",
    style: { ...DEFAULT_STYLE, fg: "#0C1A14", fg2: "#1D9E75", gt: "linear", cc: "#1D9E75" },
  },
  {
    label: "Fundo bege",
    style: { ...DEFAULT_STYLE, fg: "#155C47", bg: "#F0EAE0", d: "dots", cs: "extra-rounded" },
  },
  {
    label: "Preto clássico",
    style: { d: "square", cs: "square", cd: "square", fg: "#000000", bg: "#FFFFFF", lg: "none", m: 4, ec: "M" },
  },
];

const SIZES = [512, 1024, 2048, 4096];

export default function QrDesigner({ name, link, initialStyle, onSave, onClose }: Props) {
  const [style, setStyle] = useState<QrStyle>(initialStyle ?? DEFAULT_STYLE);
  const [customLogo, setCustomLogo] = useState<string | null>(null);
  const [size, setSize] = useState(2048);
  const [saving, setSaving] = useState(false);
  const [savedFlash, setSavedFlash] = useState(false);
  const previewRef = useRef<HTMLDivElement>(null);
  const qrRef = useRef<QRCodeStylingType | null>(null);
  const libRef = useRef<typeof QRCodeStylingType | null>(null);

  const set = <K extends keyof QrStyle>(k: K, v: QrStyle[K]) =>
    setStyle((s) => ({ ...s, [k]: v }));

  // Fecha com Esc
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  // Pré-visualização
  useEffect(() => {
    let cancelled = false;
    (async () => {
      if (!libRef.current) {
        libRef.current = (await import("qr-code-styling")).default;
      }
      if (cancelled || !previewRef.current) return;
      const opts = buildQrOptions(style, link, 320, "svg", customLogo);
      if (!qrRef.current) {
        qrRef.current = new libRef.current(opts);
        previewRef.current.innerHTML = "";
        qrRef.current.append(previewRef.current);
      } else {
        qrRef.current.update(opts);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [style, link, customLogo]);

  const contrast = useMemo(() => contrastRatio(style), [style]);
  const inverted = useMemo(() => isInverted(style), [style]);
  const transparent = style.bg === "transparent";
  const hasLogo = style.lg === "medfit" || !!customLogo;

  async function download(ext: "png" | "svg" | "jpeg") {
    const Lib = libRef.current ?? (await import("qr-code-styling")).default;
    // JPEG não tem transparência: usa fundo branco
    const s = ext === "jpeg" && transparent ? { ...style, bg: "#FFFFFF" } : style;
    const qr = new Lib(buildQrOptions(s, link, size, ext === "svg" ? "svg" : "canvas", customLogo));
    await qr.download({ name: `qrcode-${fileSafe(name)}`, extension: ext });
  }

  async function save(reset = false) {
    setSaving(true);
    const ok = await onSave(reset ? null : style);
    setSaving(false);
    if (ok) {
      if (reset) setStyle(DEFAULT_STYLE);
      setSavedFlash(true);
      setTimeout(() => setSavedFlash(false), 1800);
    }
  }

  function onLogoFile(file: File | undefined) {
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      alert("Imagem muito grande. Use uma de até 2 MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setCustomLogo(String(reader.result));
    reader.readAsDataURL(file);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-verde-deep/50 backdrop-blur-sm sm:items-center sm:p-6"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="flex max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden rounded-t-2xl bg-white shadow-2xl sm:rounded-2xl">
        {/* Cabeçalho */}
        <div className="flex items-center justify-between border-b border-ink-border px-5 py-4">
          <div className="min-w-0">
            <p className="text-xs uppercase tracking-[0.16em] text-ink-faint">Personalizar</p>
            <h2 className="truncate font-display text-xl text-ink">{name}</h2>
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-2 text-ink-muted transition hover:bg-ink-ghost hover:text-ink"
            aria-label="Fechar"
          >
            <X size={20} />
          </button>
        </div>

        <div className="grid flex-1 overflow-y-auto md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
          {/* Pré-visualização + download */}
          <div className="flex flex-col items-center gap-5 bg-bege-light p-6 md:sticky md:top-0 md:self-start">
            <div
              className={clsx(
                "rounded-xl p-3 shadow-sm",
                transparent ? "bg-[conic-gradient(#eee_25%,#fff_0_50%,#eee_0_75%,#fff_0)] bg-[length:16px_16px]" : "bg-white"
              )}
            >
              <div ref={previewRef} className="h-[260px] w-[260px] [&>svg]:h-full [&>svg]:w-full" />
            </div>
            <p className="max-w-[280px] break-all text-center text-xs text-ink-muted">{link}</p>

            {(contrast < 3 || inverted) && (
              <div className="flex max-w-[300px] gap-2 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-800">
                <AlertTriangle size={16} className="mt-0.5 shrink-0" />
                <span>
                  {inverted
                    ? "Pontos claros sobre fundo escuro: alguns celulares não leem. Prefira pontos escuros sobre fundo claro."
                    : "Contraste baixo entre os pontos e o fundo: o QR code pode falhar na leitura. Teste antes de imprimir."}
                </span>
              </div>
            )}

            <div className="w-full max-w-[300px]">
              <p className="mb-2 text-xs font-medium uppercase tracking-wider text-ink-faint">Tamanho do arquivo</p>
              <div className="mb-4 grid grid-cols-4 gap-1.5">
                {SIZES.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    className={chip(size === s)}
                  >
                    {s}px
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-3 gap-2">
                <button onClick={() => download("png")} className={dlBtn(true)}>
                  <Download size={15} /> PNG
                </button>
                <button onClick={() => download("svg")} className={dlBtn(false)} title="Vetor: ideal para gráfica">
                  <Download size={15} /> SVG
                </button>
                <button onClick={() => download("jpeg")} className={dlBtn(false)}>
                  <Download size={15} /> JPG
                </button>
              </div>
              <p className="mt-2 text-[11px] leading-snug text-ink-faint">
                Para gráfica e impressão grande, prefira SVG. Teste a leitura com o celular antes de imprimir.
              </p>
            </div>
          </div>

          {/* Controles */}
          <div className="space-y-6 p-6">
            <Section title="Modelos prontos">
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {PRESETS.map((p) => (
                  <button
                    key={p.label}
                    onClick={() => {
                      setStyle(p.style);
                      if (p.style.lg === "none") setCustomLogo(null);
                    }}
                    className="rounded-lg border border-ink-border px-2 py-2 text-xs text-ink-mid transition hover:border-verde hover:text-verde-dark"
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </Section>

            <Section title="Formato dos pontos">
              <div className="grid grid-cols-3 gap-1.5">
                {DOTS.map((o) => (
                  <button key={o.v} onClick={() => set("d", o.v)} className={chip(style.d === o.v)}>
                    {o.label}
                  </button>
                ))}
              </div>
            </Section>

            <Section title="Cantos">
              <p className="mb-1.5 text-xs text-ink-muted">Moldura</p>
              <div className="mb-3 grid grid-cols-3 gap-1.5">
                {CORNERS.map((o) => (
                  <button key={o.v} onClick={() => set("cs", o.v)} className={chip(style.cs === o.v)}>
                    {o.label}
                  </button>
                ))}
              </div>
              <p className="mb-1.5 text-xs text-ink-muted">Centro</p>
              <div className="grid grid-cols-3 gap-1.5">
                {CORNER_DOTS.map((o) => (
                  <button key={o.v} onClick={() => set("cd", o.v)} className={chip(style.cd === o.v)}>
                    {o.label}
                  </button>
                ))}
              </div>
            </Section>

            <Section title="Cores">
              <div className="grid gap-3 sm:grid-cols-2">
                <ColorField label="Cor principal" value={style.fg} onChange={(v) => set("fg", v)} />
                <div>
                  <Toggle
                    label="Degradê"
                    checked={!!style.fg2}
                    onChange={(on) =>
                      setStyle((s) =>
                        on ? { ...s, fg2: "#1D9E75", gt: s.gt || "linear" } : { ...s, fg2: undefined, gt: undefined }
                      )
                    }
                  />
                  {style.fg2 && (
                    <div className="mt-2 space-y-2">
                      <ColorField label="Segunda cor" value={style.fg2} onChange={(v) => set("fg2", v)} />
                      <div className="grid grid-cols-2 gap-1.5">
                        <button onClick={() => set("gt", "linear")} className={chip(style.gt !== "radial")}>
                          Diagonal
                        </button>
                        <button onClick={() => set("gt", "radial")} className={chip(style.gt === "radial")}>
                          Do centro
                        </button>
                      </div>
                    </div>
                  )}
                </div>
                <div>
                  <Toggle
                    label="Cantos em outra cor"
                    checked={!!style.cc}
                    onChange={(on) => set("cc", on ? "#1D9E75" : undefined)}
                  />
                  {style.cc && (
                    <div className="mt-2">
                      <ColorField label="Cor dos cantos" value={style.cc} onChange={(v) => set("cc", v)} />
                    </div>
                  )}
                </div>
                <div>
                  <Toggle
                    label="Fundo transparente"
                    checked={transparent}
                    onChange={(on) => set("bg", on ? "transparent" : "#FFFFFF")}
                  />
                  {!transparent && (
                    <div className="mt-2">
                      <ColorField label="Fundo" value={style.bg} onChange={(v) => set("bg", v)} />
                    </div>
                  )}
                </div>
              </div>
            </Section>

            <Section title="Logo no centro">
              <div className="mb-3 grid grid-cols-3 gap-1.5">
                <button
                  onClick={() => {
                    set("lg", "none");
                    setCustomLogo(null);
                  }}
                  className={chip(style.lg === "none" && !customLogo)}
                >
                  Sem logo
                </button>
                <button
                  onClick={() => {
                    set("lg", "medfit");
                    setCustomLogo(null);
                  }}
                  className={chip(style.lg === "medfit" && !customLogo)}
                >
                  MedFit
                </button>
                <label className={clsx(chip(!!customLogo), "flex cursor-pointer items-center justify-center gap-1")}>
                  <ImagePlus size={14} /> Outra
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/svg+xml,image/webp"
                    className="hidden"
                    onChange={(e) => onLogoFile(e.target.files?.[0])}
                  />
                </label>
              </div>
              {customLogo && (
                <p className="mb-3 text-[11px] text-ink-faint">
                  A imagem enviada vale só para este download; ela não fica salva no estilo.
                </p>
              )}
              {hasLogo && (
                <Range
                  label="Tamanho do logo"
                  min={20}
                  max={45}
                  value={Math.round((style.ls ?? 0.3) * 100)}
                  suffix="%"
                  onChange={(v) => set("ls", v / 100)}
                />
              )}
            </Section>

            <Section title="Ajustes finos">
              <Range
                label="Margem"
                min={0}
                max={10}
                value={style.m}
                suffix="%"
                onChange={(v) => set("m", v)}
              />
              <p className="mb-1.5 mt-4 text-xs text-ink-muted">
                Correção de erros {hasLogo && <span className="text-ink-faint">(fixa em H com logo)</span>}
              </p>
              <div className="grid grid-cols-4 gap-1.5">
                {(["L", "M", "Q", "H"] as const).map((l) => (
                  <button
                    key={l}
                    disabled={hasLogo}
                    onClick={() => set("ec", l)}
                    className={clsx(chip((hasLogo ? "H" : style.ec) === l), "disabled:cursor-not-allowed disabled:opacity-60")}
                  >
                    {l}
                  </button>
                ))}
              </div>
              <p className="mt-2 text-[11px] leading-snug text-ink-faint">
                Níveis mais altos aguentam sujeira, dobras e logo, mas deixam o código mais denso.
              </p>
            </Section>
          </div>
        </div>

        {/* Rodapé */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ink-border px-5 py-3">
          <button
            onClick={() => save(true)}
            disabled={saving}
            className="inline-flex items-center gap-1.5 text-sm text-ink-muted transition hover:text-ink disabled:opacity-50"
          >
            <RotateCcw size={15} /> Voltar ao padrão
          </button>
          <div className="flex items-center gap-3">
            {savedFlash && <span className="text-sm text-verde-dark">Estilo salvo</span>}
            <button
              onClick={() => save(false)}
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-full bg-verde px-5 py-2.5 text-sm font-medium text-white transition hover:bg-verde-dark disabled:opacity-60"
            >
              <Save size={15} /> {saving ? "Salvando…" : "Salvar estilo"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------- peças de UI ----------

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h3 className="mb-2.5 text-xs font-medium uppercase tracking-wider text-ink-faint">{title}</h3>
      {children}
    </section>
  );
}

function ColorField({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  const [text, setText] = useState(value);
  useEffect(() => setText(value), [value]);
  return (
    <label className="flex items-center gap-2.5 rounded-lg border border-ink-border px-2.5 py-2">
      <input
        type="color"
        value={value}
        onChange={(e) => onChange(e.target.value.toUpperCase())}
        className="h-8 w-8 shrink-0 cursor-pointer rounded border-0 bg-transparent p-0"
      />
      <span className="min-w-0 flex-1">
        <span className="block text-[11px] text-ink-faint">{label}</span>
        <input
          value={text}
          onChange={(e) => {
            const v = e.target.value.toUpperCase();
            setText(v);
            if (/^#[0-9A-F]{6}$/.test(v)) onChange(v);
          }}
          className="w-full bg-transparent font-mono text-sm text-ink outline-none"
          maxLength={7}
        />
      </span>
    </label>
  );
}

function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="flex w-full items-center justify-between rounded-lg border border-ink-border px-3 py-2.5 text-sm text-ink-mid"
    >
      {label}
      <span className={clsx("relative h-5 w-9 rounded-full transition", checked ? "bg-verde" : "bg-bege-dark")}>
        <span
          className={clsx(
            "absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-all",
            checked ? "left-[18px]" : "left-0.5"
          )}
        />
      </span>
    </button>
  );
}

function Range({
  label,
  min,
  max,
  value,
  suffix,
  onChange,
}: {
  label: string;
  min: number;
  max: number;
  value: number;
  suffix?: string;
  onChange: (v: number) => void;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 flex justify-between text-xs text-ink-muted">
        {label}
        <span className="font-mono text-ink">
          {value}
          {suffix}
        </span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-[#1D9E75]"
      />
    </label>
  );
}

function chip(active: boolean) {
  return clsx(
    "rounded-lg border px-2 py-2 text-xs transition",
    active
      ? "border-verde bg-verde-light font-medium text-verde-dark"
      : "border-ink-border text-ink-mid hover:border-verde/50"
  );
}

function dlBtn(primary: boolean) {
  return clsx(
    "inline-flex items-center justify-center gap-1.5 rounded-full py-2.5 text-sm font-medium transition",
    primary ? "bg-verde-deep text-white hover:bg-ink" : "border border-ink-border bg-white text-ink hover:border-verde"
  );
}

function fileSafe(s: string) {
  return (
    s
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "medfit"
  );
}
