/**
 * Sistema visual do Simulab.
 *
 * As paletas NAO foram inventadas: sao a traducao das variaveis CSS de
 * `public/styles.css` (o `:root` e o `[data-theme="dark"]`). O acento verde
 * esmeralda, o `radius: 14px`, os tres niveis de sombra e os gradientes do
 * topo e da barra de tempo vem de la. Antes o app usava um azul inventado, que
 * nao conversava com a identidade da versao base.
 *
 * Os NOMES dos tokens sao os que o codigo ja usava (`textMuted`, `onPrimary`,
 * `successSurface`, ...), nao os do CSS legado (`--muted`, `--primary-contrast`,
 * `--success-soft`). Trocar de nome agora quebraria ~24 linhas de
 * `primitives.tsx` sem ganho visual nenhum. Os dois vocabularios dizem a mesma
 * coisa; manter o que ja existe e o caminho barato.
 *
 * O nome do arquivo e as cores vem do legado. Duas paletas porque a
 * alternancia claro/escuro e funcionalidade, nao enfeite: o site original
 * tinha um toggle.
 */

/** Alfa de um hex de 6 digitos, sem o `#`. Devolve `rgba(r, g, b, a)`. */
export function rgba(hex: string, alfa: number): string {
  const limpo = hex.replace('#', '');
  const r = parseInt(limpo.slice(0, 2), 16);
  const g = parseInt(limpo.slice(2, 4), 16);
  const b = parseInt(limpo.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alfa})`;
}

/** Sombra de tres niveis, no formato que as tres plataformas entendem. */
export type Sombra = {
  cor: string;
  raio: number;
  deslocamentoY: number;
};

export type Tema = {
  nome: 'claro' | 'escuro';

  bg: string;
  surface: string;
  surfaceAlt: string;
  border: string;
  /** O legado tem `--border-strong`, usado onde o contorno precisa pesar mais. */
  borderForte: string;
  text: string;
  textForte: string;
  textMuted: string;
  textFaint: string;

  primary: string;
  primaryStrong: string;
  /** Cor do texto/icone sobre `primary`. No CSS: `--primary-contrast`. */
  onPrimary: string;
  primarySuave: string;

  success: string;
  /** O legado nao define um `--success-soft`; este e o verde-50 equivalente. */
  successSurface: string;
  danger: string;
  dangerStrong: string;
  dangerSurface: string;
  warning: string;
  warningSurface: string;

  /** Par de cores do gradiente do topo e da barra de tempo. */
  gradTopo: [string, string];
  gradBarra: [string, string];

  sombraSm: Sombra;
  sombraMd: Sombra;
  sombraLg: Sombra;
};

export const TEMA_CLARO: Tema = {
  nome: 'claro',

  bg: '#f4f7fb',
  surface: '#ffffff',
  surfaceAlt: '#f8fafc',
  border: '#e6ecf3',
  borderForte: '#d3dce8',
  text: '#1b2436',
  textForte: '#111827',
  textMuted: '#667085',
  textFaint: '#94a3b8',

  primary: '#059669',
  primaryStrong: '#047857',
  onPrimary: '#ffffff',
  primarySuave: '#ecfdf5',

  success: '#16a34a',

  successSurface: '#f0fdf4',
  danger: '#dc2626',
  dangerStrong: '#b91c1c',
  dangerSurface: '#fef2f2',
  warning: '#d97706',
  warningSurface: '#fffbeb',

  gradTopo: ['#064e3b', '#059669'],
  gradBarra: ['#10b981', '#34d399'],

  sombraSm: { cor: 'rgba(16, 24, 40, 0.05)', raio: 2, deslocamentoY: 1 },
  sombraMd: { cor: 'rgba(16, 24, 40, 0.08)', raio: 24, deslocamentoY: 8 },
  sombraLg: { cor: 'rgba(16, 24, 40, 0.12)', raio: 40, deslocamentoY: 16 },
};

export const TEMA_ESCURO: Tema = {
  nome: 'escuro',

  bg: '#0b1120',
  surface: '#0f172a',
  surfaceAlt: '#131e33',
  border: '#1e293b',
  borderForte: '#2b3a52',
  text: '#e2e8f0',
  textForte: '#f8fafc',
  textMuted: '#94a3b8',
  textFaint: '#64748b',

  primary: '#34d399',
  primaryStrong: '#6ee7b7',
  onPrimary: '#042f2a',
  primarySuave: 'rgba(52, 211, 153, 0.12)',

  success: '#34d399',


  successSurface: 'rgba(52, 211, 153, 0.12)',
  danger: '#f87171',
  dangerStrong: '#ef4444',
  dangerSurface: 'rgba(248, 113, 113, 0.12)',
  warning: '#fbbf24',
  warningSurface: 'rgba(251, 191, 36, 0.12)',

  gradTopo: ['#04302a', '#065f46'],
  gradBarra: ['#10b981', '#34d399'],

  sombraSm: { cor: 'rgba(0, 0, 0, 0.35)', raio: 2, deslocamentoY: 1 },
  sombraMd: { cor: 'rgba(0, 0, 0, 0.45)', raio: 24, deslocamentoY: 8 },
  sombraLg: { cor: 'rgba(0, 0, 0, 0.5)', raio: 40, deslocamentoY: 16 },
};

export const TEMAS: Record<Tema['nome'], Tema> = {
  claro: TEMA_CLARO,
  escuro: TEMA_ESCURO,
};

/**
 * Paleta ativa padrao.
 *
 * `primitives.tsx` e as telas usavam `color.*` em nivel de modulo, antes de
 * existir contexto de tema. Enquanto nao migradas, este exporto continua
 * resolvendo para o escuro -- que e o padrao do app -- e evita uma quebra em
 * massa. A fonte de verdade e `TEMA_ESCURO`.
 */
export const color = TEMA_ESCURO;

// ---------------------------------------------------------------------------
// Medidas
// ---------------------------------------------------------------------------

/** Espacamento. Mantem o nome `space` porque ja e importado assim. */
export const space = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  xxxl: 48,
} as const;

/**
 * Cantos arredondados. O legado define `--radius: 14px` e `--radius-sm: 10px`,
 * e usa 999 no formato pilula. Os cards da base sao bem mais arredondados que os
 * 6px que eu tinha inventado.
 */
export const radius = {
  sm: 10,
  md: 12,
  lg: 14,
  pill: 999,
} as const;

export const font = {
  size: {
    xs: 12,
    sm: 13,
    md: 15,
    lg: 17,
    xl: 21,
    xxl: 27,
  },
  weight: {
    regular: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
  },
  /** O legado usa `line-height: 1.55` no corpo. */
  lineHeight: {
    normal: 1.55,
    apertado: 1.25,
  },
} as const;

/** Altura maxima do conteudo, para o layout nao virar uma tira em telas largas. */
export const contentMaxWidth = 760;

/** Abaixo desta largura a paleta vai para baixo da questao, ao lado acima. */
export const BREAKPOINT_LARGO = 900;

/** Gradientes determinísticos para avatares de iniciais. Leem bem sobre o gradTopo escuro. */
export const GRADIENTES_AVATAR: [string, string][] = [
  ['#6366f1', '#8b5cf6'],
  ['#0ea5e9', '#22d3ee'],
  ['#059669', '#34d399'],
  ['#f59e0b', '#f97316'],
  ['#e11d48', '#f43f5e'],
  ['#0f172a', '#334155'],
  ['#8b5cf6', '#ec4899'],
  ['#14b8a6', '#06b6d4'],
];