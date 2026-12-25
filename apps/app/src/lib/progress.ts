import AsyncStorage from '@react-native-async-storage/async-storage';

export const CHAVE_PROGRESSO = 'simulab.pratica.v1';

/** Prefixo das chaves. Tudo que comeca com isso e nosso. */
const PREFIXO = `${CHAVE_PROGRESSO}:`;
function chaveLegada(slug: string): string {
  return `${PREFIXO}${slug}`;
}

/** Verdadeiro para a chave no formato antigo, sem escopo. */
function eLegada(chave: string): boolean {
  return !chave.slice(PREFIXO.length).includes(':');
}

// Mantém a chave das sessões locais, sem acessar dados das antigas contas.
const prefixo = PREFIXO + 'anon:';
function chaveDe(slug: string) {
  return prefixo + slug;
}
export type ProgressoPratica = {
  slug: string;
  indice: number;
  /** questionId -> chave da alternativa escolhida pelo aluno. */
  respostas: Record<string, string | null>;
  /** questionIds marcados para revisão. */
  marcadas: string[];
  /** Orçamento do cronômetro em ms, ou null = sem limite. */
  limiteMs: number | null;
  /** Quanto restava no momento em que foi salvo, em ms, ou null = sem limite. */
  restanteMs: number | null;
  finalizado: boolean;
  /** ISO 8601 do momento do save. */
  salvoEm: string;
};
/** `Date.parse` como numero, ou `null` quando a data nao e parseavel. */
function epochDe(iso: string): number | null {
  const ms = Date.parse(iso);
  return Number.isNaN(ms) ? null : ms;
}

/** `number | null`, mas so aceitando numero finito de verdade. */
function numeroOuNulo(valor: unknown): number | null {
  return typeof valor === 'number' && Number.isFinite(valor) ? valor : null;
}

/**
 * Converte o JSON bruto em `ProgressoPratica`, ou `null` se ele nao serve.
 *
 * Validar aqui, e nao no consumidor, e o que mantem `carregarProgresso` com a
 * promessa de nunca devolver lixo: quem chama pode usar `p.respostas[id]` sem
 * guarda. Os campos de identidade (`slug`, `salvoEm`, `respostas`, `marcadas`)
 * precisam existir; os de estado sao normalizados, porque um registro escrito
 * por uma versao anterior do app ainda e progresso aproveitavel.
 */
function analisar(cru: string): ProgressoPratica | null {
  let dados: unknown;
  try {
    dados = JSON.parse(cru);
  } catch {
    return null;
  }

  if (typeof dados !== 'object' || dados === null) return null;
  const r = dados as Record<string, unknown>;

  if (typeof r.slug !== 'string' || !r.slug) return null;
  if (typeof r.salvoEm !== 'string') return null;
  if (typeof r.respostas !== 'object' || r.respostas === null || Array.isArray(r.respostas)) {
    return null;
  }
  if (!Array.isArray(r.marcadas)) return null;

  const respostas: Record<string, string> = {};
  for (const [id, alternativa] of Object.entries(r.respostas as Record<string, unknown>)) {
    if (typeof alternativa === 'string') respostas[id] = alternativa;
  }

  return {
    slug: r.slug,
    indice: numeroOuNulo(r.indice) ?? 0,
    respostas,
    marcadas: r.marcadas.filter((id): id is string => typeof id === 'string'),
    limiteMs: numeroOuNulo(r.limiteMs),
    restanteMs: numeroOuNulo(r.restanteMs),
    finalizado: r.finalizado === true,
    salvoEm: r.salvoEm,
  };
}

export async function salvarProgresso(
  p: ProgressoPratica,
): Promise<void> {
  try {
    await AsyncStorage.setItem(chaveDe(p.slug), JSON.stringify(p));
  } catch {
    // Sem SAVE e melhor do que tela quebrada: o aluno perde o ao fechar, nao a
    // sessao atual.
  }
}

export async function carregarProgresso(slug: string): Promise<ProgressoPratica | null> {
  const chaves = [chaveDe(slug), chaveLegada(slug)];
  for (const chave of chaves) {
    let cru: string | null = null;
    try {
      cru = await AsyncStorage.getItem(chave);
    } catch {
      // Falha de leitura e como registro ausente: tenta a chave antiga.
      continue;
    }
    if (cru == null) continue;

    const progresso = analisar(cru);
    if (progresso) return progresso;

    // Registro corrompido: apagar, em vez de deixar um JSON invalido derrubar a
    // tela na proxima montagem -- e para o `listarProgressos` nao oferecer como
    // sessao retomavel.
    try {
      await AsyncStorage.removeItem(chave);
    } catch {
      // Idem: apagar e o melhor esforco.
    }
  }
  return null;
}

export async function limparProgresso(slug: string): Promise<void> {
  const chaves = [chaveDe(slug), chaveLegada(slug)];

  try {
    await AsyncStorage.multiRemove(chaves);
  } catch {
    // Idem.
  }
}

export async function listarProgressos(): Promise<ProgressoPratica[]> {
  let chaves: readonly string[] = [];
  try {
    const todas = await AsyncStorage.getAllKeys();
    chaves = todas.filter(
      (chave) => chave.startsWith(prefixo) || (chave.startsWith(PREFIXO) && eLegada(chave)),
    );
  } catch {
    return [];
  }
  if (chaves.length === 0) return [];

  let entradas: readonly (readonly [string, string | null])[];
  try {
    entradas = await AsyncStorage.multiGet(chaves);
  } catch {
    return [];
  }

  const emAndamento: ProgressoPratica[] = [];
  const corrompidas: string[] = [];

  for (const [chave, cru] of entradas) {
    if (cru == null) continue;
    const progresso = analisar(cru);
    if (!progresso) {
      corrompidas.push(chave);
      continue;
    }
    if (!progresso.finalizado) emAndamento.push(progresso);
  }

  // Uma passada so de limpeza, para a lista nao repetir o parse de lixo a cada
  // montagem da tela.
  if (corrompidas.length > 0) {
    try {
      await AsyncStorage.multiRemove(corrompidas);
    } catch {
      // Idem.
    }
  }

  return emAndamento.sort((a, b) => (epochDe(b.salvoEm) ?? 0) - (epochDe(a.salvoEm) ?? 0));
}
export function recalcularRestante(p: ProgressoPratica): number | null {
  if (p.restanteMs == null) return null;

  const salvoEm = epochDe(p.salvoEm);
  // `salvoEm` ilegivel: nao da para saber quanto passou, entao assume que nada
  // passou. Perder o cronometro e melhor do que perder a prova.
  const decorrido = salvoEm == null ? 0 : Math.max(0, Date.now() - salvoEm);

  return Math.max(0, p.restanteMs - decorrido);
}