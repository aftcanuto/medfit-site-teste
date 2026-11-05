// ============================================================
// QR CODES MEDFIT — tipos compartilhados
// Os dados ficam no Edge Config da Vercel, na chave "qrcodes".
// As chaves são curtas de propósito: o Edge Config do plano
// gratuito tem limite de tamanho total.
// ============================================================

export type DotType =
  | "square"
  | "dots"
  | "rounded"
  | "extra-rounded"
  | "classy"
  | "classy-rounded";

export type CornerSquareType = "square" | "dot" | "extra-rounded";
export type CornerDotType = "square" | "dot";
export type ErrorLevel = "L" | "M" | "Q" | "H";

/** Estilo visual salvo junto com o QR code (formato compacto). */
export interface QrStyle {
  /** formato dos pontos */
  d: DotType;
  /** formato dos quadrados dos cantos */
  cs: CornerSquareType;
  /** formato do ponto interno dos cantos */
  cd: CornerDotType;
  /** cor principal */
  fg: string;
  /** segunda cor (ativa o degradê) */
  fg2?: string;
  /** tipo de degradê */
  gt?: "linear" | "radial";
  /** cor dos cantos (se diferente da principal) */
  cc?: string;
  /** cor de fundo ou "transparent" */
  bg: string;
  /** logo no centro: nenhum ou o ícone da MedFit */
  lg: "none" | "medfit";
  /** tamanho do logo (0.2 a 0.45) */
  ls?: number;
  /** margem ao redor do código, em % do tamanho (0 a 10) */
  m: number;
  /** nível de correção de erro */
  ec: ErrorLevel;
}

export interface QrEntry {
  /** nome interno (só você vê) */
  n: string;
  /** URL de destino */
  u: string;
  /** ativo? */
  a: boolean;
  /** criado em (AAAA-MM-DD) */
  c: string;
  /** estilo salvo */
  s?: QrStyle;
}

export type QrStore = Record<string, QrEntry>;

export const STORE_KEY = "qrcodes";

/** Limite de tamanho do Edge Config (Global Config) no plano Hobby: 1 MB. */
export const STORE_LIMIT_BYTES = 1024 * 1024;

export const DEFAULT_STYLE: QrStyle = {
  d: "rounded",
  cs: "extra-rounded",
  cd: "dot",
  fg: "#155C47",
  bg: "#FFFFFF",
  lg: "medfit",
  ls: 0.3,
  m: 4,
  ec: "H",
};

export const SLUG_RE = /^[a-z0-9](?:[a-z0-9-]{0,38}[a-z0-9])?$/;

/** Caminhos que não podem ser usados como código. */
export const RESERVED_SLUGS = ["indisponivel", "admin", "api", "login"];
