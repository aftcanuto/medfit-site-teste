// ============================================================
// QR CODES MEDFIT — conversão do estilo salvo para as opções
// da biblioteca qr-code-styling (usada só no navegador).
// ============================================================

import type { Options } from "qr-code-styling";
import type { QrStyle } from "./types";

export const MEDFIT_LOGO = "/brand/medfit-icone.png";

export function buildQrOptions(
  style: QrStyle,
  data: string,
  size: number,
  type: "svg" | "canvas",
  customLogo?: string | null
): Options {
  const transparent = style.bg === "transparent";
  const image = customLogo || (style.lg === "medfit" ? MEDFIT_LOGO : undefined);

  const dotsColor = style.fg2
    ? {
        gradient: {
          type: style.gt || "linear",
          rotation: style.gt === "radial" ? 0 : Math.PI / 4,
          colorStops: [
            { offset: 0, color: style.fg },
            { offset: 1, color: style.fg2 },
          ],
        },
      }
    : { color: style.fg };

  const cornerColor = style.cc || (style.fg2 ? undefined : style.fg);
  const cornerFill = cornerColor ? { color: cornerColor } : dotsColor;

  return {
    type,
    width: size,
    height: size,
    data,
    margin: Math.round((size * Math.min(10, Math.max(0, style.m))) / 100),
    image,
    qrOptions: { errorCorrectionLevel: image ? "H" : style.ec },
    imageOptions: {
      hideBackgroundDots: true,
      imageSize: style.ls ?? 0.3,
      margin: Math.round(size / 100),
      crossOrigin: "anonymous",
    },
    dotsOptions: { type: style.d, ...dotsColor },
    cornersSquareOptions: { type: style.cs, ...cornerFill },
    cornersDotOptions: { type: style.cd, ...cornerFill },
    backgroundOptions: { color: transparent ? "rgba(0,0,0,0)" : style.bg },
  };
}

// ---------- contraste ----------

function luminance(hex: string) {
  const n = hex.replace("#", "");
  const rgb = [0, 2, 4].map((i) => parseInt(n.slice(i, i + 2), 16) / 255);
  const lin = rgb.map((c) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)));
  return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
}

/** Razão de contraste entre a cor mais clara dos pontos e o fundo. */
export function contrastRatio(style: QrStyle): number {
  const bg = style.bg === "transparent" ? "#FFFFFF" : style.bg;
  const colors = [style.fg, style.fg2, style.cc].filter(Boolean) as string[];
  const lb = luminance(bg);
  return Math.min(
    ...colors.map((c) => {
      const lc = luminance(c);
      const [hi, lo] = lc > lb ? [lc, lb] : [lb, lc];
      return (hi + 0.05) / (lo + 0.05);
    })
  );
}

/** Leitores de QR esperam pontos escuros sobre fundo claro. */
export function isInverted(style: QrStyle): boolean {
  const bg = style.bg === "transparent" ? "#FFFFFF" : style.bg;
  return luminance(style.fg) > luminance(bg);
}
