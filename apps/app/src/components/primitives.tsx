/**
 * Primitivas visuais. E o unico arquivo autorizado a ler `theme/tokens`.
 *
 * Se uma tela precisar de uma cor nova e nao houver aqui, o motivo costuma ser
 * que a hierarquia visual precisa ser repensada, e nao que falta um hex. Fora
 * deste arquivo, so `theme/tokens`.
 *
 * NENHUMA COR EM NIVEL DE MODULO. Todo componente pega a paleta com `useCores()`
 * e monta os estilos em `useMemo` (via `useEstilos`). O motivo e tecnico e
 * nao estetico: `StyleSheet.create` estatico e avaliado uma vez, no import, e
 * captura a cor daquele instante. Com ele, trocar o tema nao redesenha nada e o
 * app fica preso no escuro (que e o que o exporto `color` de `tokens` faz, e
 * por isso ele nao e importado aqui).
 *
 * Os numeros de medida -- raio 14, `padding: 16px 18px` do cartao, chip de
 * `7px 13px`, a barra de 3px com gradiente, o anel de 2px na paleta -- vem de
 * `public/styles.css`, o `:root` e o `[data-theme="dark"]`. Onde o legado e
 * mais caracteristico que o conveniente, o legado manda.
 */

import { LinearGradient } from 'expo-linear-gradient';
import { useMemo, useState, type ReactNode } from 'react';
import {
  ActivityIndicator,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  type ViewStyle,
} from 'react-native';

import { contentMaxWidth, font, radius, rgba, space, type Tema } from '@/theme/tokens';
import { sombra, useCores } from '@/theme/tema';
import { Icone } from './Icone';

/**
 * Estado de um `Pressable`, com o `hovered` que falta no tipo publico.
 *
 * O react-native-web entrega `hovered` em runtime, mas o
 * `PressableStateCallbackType` do React Native nao o declara -- usar direto da
 * erro de compilacao. Declarar o parametro com este tipo mais largo resolve:
 * o objeto real sempre tem `pressed`, e `hovered` aparece so no web, onde faz
 * sentido.
 */
export type EstadoPressable = { pressed: boolean; hovered?: boolean };

/**
 * `--primary-ring`: o contorno que marca selecao e foco.
 *
 * O CSS usa 0.32 no claro e 0.40 no escuro. Aqui sai um alfa unico derivado de
 * `primary` em vez de um `cores.nome === 'claro'` repetido em tres lugares --
 * 0.08 de alfa nao muda a leitura de um contorno, e o codigo fica com uma
 * fonte so.
 */
function anel(cores: Tema): string {
  return rgba(cores.primary, 0.32);
}

/**
 * `<primary-glow>`: o halo verde do botao primario (`0 4px 12px` no legado) e
 * do chip ativo (`0 3px 10px`).
 *
 * `sombra()` de `theme/tema` nao serve aqui: ela le um `Sombra` do token, e o
 * halo tem cor derivada do acento. Esta repete o que `sombra()` faz -- as tres
 * plataformas de uma vez -- com a cor que o CSS usaria.
 */
function halo(cores: Tema, deslocamentoY: number, raio: number, elevacao: number): ViewStyle {
  const cor = rgba(cores.primary, 0.16);
  return {
    boxShadow: `0px ${deslocamentoY}px ${raio}px ${cor}`,
    shadowColor: cor,
    shadowOffset: { width: 0, height: deslocamentoY },
    shadowOpacity: 1,
    shadowRadius: raio,
    elevation: elevacao,
  };
}

/**
 * `0 0 0 Npx var(--primary-ring)`: o anel de foco/selecao.
 *
 * Nao e sombra, e contorno -- no web e exatamente isso. No nativo nao existe
 * `spread`, entao o mais proximo e um `shadowRadius` sem deslocamento.
 */
function contorno(cores: Tema, espessura: number): ViewStyle {
  const cor = anel(cores);
  return {
    boxShadow: `0px 0px 0px ${espessura}px ${cor}`,
    shadowColor: cor,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: espessura,
    elevation: 0,
  };
}

/**
 * Fonte do relogio: `Consolas, "Courier New", monospace` no legado.
 *
 * O nome generico `monospace` e valido no CSS e no Android, mas no iOS ele cai
 * na fonte padrao -- e ai precisa de uma familia de verdade.
 */
const MONOESPACADA = Platform.select({
  ios: 'Courier New',
  default: 'monospace',
});

// ---------------------------------------------------------------------------
// Estilos por tema
// ---------------------------------------------------------------------------

/**
 * Todos os estilos do arquivo, montados a partir de uma paleta.
 *
 * Uma funcao, nao um `StyleSheet.create` de modulo: e a paleta que entra na
 * dependencia, e nao o inverso.
 */
function criarEstilos(cores: Tema) {
  const ring = anel(cores);
  const sombraCard = sombra(cores.sombraSm, 1);
  const sombraHover = sombra(cores.sombraMd, 3);

  return StyleSheet.create({
    // Layout
    tela: { flex: 1, backgroundColor: cores.bg },
    scrollConteudo: { flexGrow: 1, alignItems: 'center' },
    coluna: {
      width: '100%',
      maxWidth: contentMaxWidth,
      paddingTop: space.xl,
      paddingHorizontal: space.xl,
      // O legado termina o container com `padding-bottom: 72px`, para o ultimo
      // bloco nao encostar na barra do navegador.
      paddingBottom: space.xxxl + space.xl,
      gap: space.md,
    },

    titulo: {
      color: cores.text,
      fontSize: font.size.xl,
      fontWeight: '700',
      letterSpacing: -0.2,
    },
    subtitulo: { color: cores.textMuted, fontSize: font.size.md, lineHeight: 24 },
    corpo: { color: cores.text, fontSize: font.size.md, lineHeight: 24 },
    mudo: { color: cores.textMuted, fontSize: font.size.sm, lineHeight: 20 },

    row: { flexDirection: 'row', alignItems: 'center', gap: space.sm, flexWrap: 'wrap' },
    divisor: { height: 1, backgroundColor: cores.border },

    // Cartao: `.sim-card` / `.panel` do legado.
    card: {
      backgroundColor: cores.surface,
      borderRadius: radius.lg,
      borderWidth: 1,
      borderColor: cores.border,
      paddingVertical: 16,
      paddingHorizontal: 18,
      gap: space.sm,
      // A sombra e a mudanca de identidade mais visivel: sem ela o cartao
      // vira um retangulo branco sobre fundo quase branco no tema claro.
      ...sombraCard,
    },
    cardPressionado: { backgroundColor: cores.surfaceAlt },
    // `.sim-card:hover` troca a sombra por `--shadow-md` e o contorno pelo anel.
    cardHover: { borderColor: ring, ...sombraHover },

    // Pill: `.badge` do legado (`--primary-soft` sobre `--primary-strong`,
    // borda no anel, 11px/700).
    pill: {
      alignSelf: 'flex-start',
      borderRadius: radius.pill,
      paddingVertical: 3,
      paddingHorizontal: 10,
      borderWidth: 1,
      borderColor: ring,
      backgroundColor: cores.primarySuave,
    },
    pillTexto: { fontSize: 11, fontWeight: '700' },
    pillFundo_neutro: { backgroundColor: cores.surfaceAlt, borderColor: cores.border },
    pillFundo_primario: { backgroundColor: cores.primarySuave, borderColor: ring },
    pillFundo_sucesso: { backgroundColor: cores.successSurface, borderColor: ring },
    pillFundo_perigo: {
      backgroundColor: cores.dangerSurface,
      borderColor: rgba(cores.danger, 0.35),
    },
    pillFundo_atencao: {
      backgroundColor: cores.warningSurface,
      borderColor: rgba(cores.warning, 0.5),
    },
    pillTexto_neutro: { color: cores.textMuted },
    pillTexto_primario: { color: cores.primaryStrong },
    pillTexto_sucesso: { color: cores.success },
    pillTexto_perigo: { color: cores.danger },
    pillTexto_atencao: { color: cores.warning },

    // Botoes: `.btn` do legado (raio 10, `surface`, 14px/600).
    botao: {
      minHeight: 44,
      paddingHorizontal: 18,
      paddingVertical: 10,
      borderRadius: radius.sm,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 1,
    },
    botao_primario: {
      backgroundColor: cores.primary,
      borderColor: cores.primary,
      ...halo(cores, 4, 12, 3),
    },
    botao_secundario: { backgroundColor: cores.surface, borderColor: cores.border },
    botao_fantasma: { backgroundColor: 'transparent', borderColor: 'transparent' },
    botaoInativo: { opacity: 0.45 },
    botaoPressionado: { opacity: 0.9 },
    botaoHover: { borderColor: cores.primary },
    // `.btn.primary:hover` cresce o halo e troca o fundo pelo `--primary-hover`.
    botaoPrimarioHover: {
      backgroundColor: cores.primaryStrong,
      ...halo(cores, 6, 18, 4),
    },
    botaoTexto: { fontSize: 14, fontWeight: '600' },
    botaoTexto_primario: { color: cores.onPrimary },
    botaoTexto_secundario: { color: cores.text },
    botaoTexto_fantasma: { color: cores.textMuted },

    // Estados
    estado: { alignItems: 'center', gap: space.sm, paddingVertical: space.xxxl },
    estadoTitulo: {
      color: cores.text,
      fontSize: font.size.lg,
      fontWeight: '600',
      textAlign: 'center',
    },
    estadoTexto: {
      color: cores.textMuted,
      fontSize: font.size.sm,
      textAlign: 'center',
      lineHeight: 20,
    },
    estadoBotao: { marginTop: space.sm },

    // Aviso: painel de 14px com a faixa tinted do `--warning-soft`.
    aviso: {
      borderRadius: radius.lg,
      borderWidth: 1,
      paddingVertical: 14,
      paddingHorizontal: 18,
      gap: space.xs,
    },
    avisoAtencao: {
      backgroundColor: cores.warningSurface,
      borderColor: rgba(cores.warning, 0.5),
    },
    avisoNeutro: {
      backgroundColor: cores.surface,
      borderColor: cores.border,
      ...sombraCard,
    },
    avisoTitulo: { color: cores.text, fontSize: font.size.sm, fontWeight: '700' },
    avisoTexto: { color: cores.textMuted, fontSize: font.size.xs, lineHeight: 18 },

    // Busca
    buscaCaixa: { gap: space.xs },
    buscaRotulo: { color: cores.textMuted, fontSize: font.size.sm, fontWeight: '600' },
    buscaLinha: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: space.sm,
      minHeight: 46,
      paddingHorizontal: space.md,
      borderRadius: radius.sm,
      borderWidth: 1,
      borderColor: cores.border,
      backgroundColor: cores.surface,
    },
    buscaIcone: { color: cores.textMuted, fontSize: font.size.lg },
    buscaEntrada: {
      flex: 1,
      color: cores.text,
      fontSize: font.size.md,
      // `minHeight` em vez de `height`: o react-native-web usa isso para
      // dimensionar a caixa, e sem ele o campo fica achatado.
      minHeight: 44,
      paddingVertical: space.sm,
    },
    // O legado marca foco com `border-color: var(--primary)` mais o anel de 3px.
    buscaLinhaFocada: { borderColor: cores.primary, ...contorno(cores, 3) },
    buscaLimpar: {
      width: 28,
      height: 28,
      borderRadius: radius.pill,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: cores.surfaceAlt,
    },
    buscaLimparPressionado: { backgroundColor: cores.border },
    buscaLimparHover: { backgroundColor: cores.border },
    buscaLimparTexto: { color: cores.textMuted, fontSize: font.size.lg, lineHeight: 22 },

    // Chips: `padding: 7px 13px`, raio 999, 13px/600.
    chipsTrilho: { gap: space.sm, paddingVertical: space.xs, paddingRight: space.sm },
    chip: {
      // `minHeight` e um acréscimo sobre os ~30px que o padding do legado da:
      // alvo de toque menor que isso é intolerance no celular.
      minHeight: 32,
      justifyContent: 'center',
      paddingHorizontal: 13,
      paddingVertical: 7,
      borderRadius: radius.pill,
      borderWidth: 1,
      borderColor: cores.border,
      backgroundColor: cores.surface,
    },
    chipAtivo: {
      backgroundColor: cores.primary,
      borderColor: cores.primary,
      ...halo(cores, 3, 10, 2),
    },
    chipHover: { borderColor: cores.primary },
    chipPressionado: { backgroundColor: cores.surfaceAlt },
    chipTexto: { color: cores.text, fontSize: font.size.sm, fontWeight: '600' },
    chipTextoAtivo: { color: cores.onPrimary },

    // Barra de tempo: `.timebar` de 3px com trilho no `--border` e o
    // `--grad-bar` no preenchimento.
    tempoCaixa: { gap: space.xs },
    tempoTopo: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    tempoRotulo: { color: cores.textMuted, fontSize: font.size.sm },
    // Mesma receita do `.timer` do legado (monoespacada, `--primary-strong`
    // sobre `--primary-soft`, borda no anel, raio 12), um tamanho abaixo para
    // nao disputar com o relogio grande da tela de pratica.
    tempoValor: {
      color: cores.primaryStrong,
      backgroundColor: cores.primarySuave,
      borderWidth: 1,
      borderColor: ring,
      borderRadius: radius.md,
      paddingVertical: 9,
      paddingHorizontal: 18,
      fontFamily: MONOESPACADA,
      fontSize: font.size.lg,
      fontWeight: '800',
      letterSpacing: 1,
    },
    tempoValorUrgente: {
      color: cores.warning,
      backgroundColor: cores.warningSurface,
      borderColor: rgba(cores.warning, 0.5),
    },
    tempoTrilho: {
      height: 3,
      backgroundColor: cores.border,
      overflow: 'hidden',
    },
    tempoPreenchimento: { height: '100%' },

    // Paleta: `.palette button` de 34px, raio 9, 13px.
    paletaCaixa: { gap: space.sm },
    paletaTopo: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    paletaTitulo: { color: cores.text, fontSize: font.size.sm, fontWeight: '700' },
    paletaContagem: {
      color: cores.textMuted,
      fontSize: font.size.xs,
      fontVariant: ['tabular-nums'],
    },
    paletaGrade: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
    paletaItem: {
      width: 34,
      height: 34,
      borderRadius: 9,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 1,
      borderColor: cores.border,
      backgroundColor: cores.surface,
    },
    // Respondida: o legado nao preenche de verde solido, usa o verde do acento
    // a 16% com a borda no anel.
    paletaRespondida: {
      backgroundColor: rgba(cores.primary, 0.16),
      borderColor: ring,
    },
    paletaMarcada: {
      backgroundColor: cores.warningSurface,
      borderColor: rgba(cores.warning, 0.5),
    },
    // Atual: na base o destaque da posicao atual e o anel de 2px, nao o fundo
    // cheio -- por isso a pergunta exibida se distingue da respondida.
    paletaAtual: { borderColor: cores.primary, ...contorno(cores, 2) },
    paletaNaoCarregada: {
      borderColor: cores.borderForte,
      backgroundColor: 'transparent',
      borderStyle: 'dashed',
    },
    paletaHover: { borderColor: cores.primary },
    paletaPressionado: { opacity: 0.7 },
    paletaNumero: { color: cores.text, fontSize: font.size.sm, fontWeight: '600' },
    paletaNumeroRespondida: { color: cores.primaryStrong, fontWeight: '700' },
    paletaNumeroMarcada: { color: cores.warning, fontWeight: '700' },
    paletaNumeroAtual: { color: cores.primaryStrong, fontWeight: '700' },
    paletaNumeroNaoCarregada: { color: cores.textFaint },
    paletaLegenda: { color: cores.textMuted, fontSize: font.size.xs, lineHeight: 17 },

    // Desempenho por dominio: `.dom-row` com a `.bar` de 10px e o `--grad-bar`.
    dominioCaixa: {
      gap: 9,
      backgroundColor: cores.surface,
      borderRadius: radius.lg,
      borderWidth: 1,
      borderColor: cores.border,
      paddingVertical: 14,
      paddingHorizontal: 18,
      ...sombraCard,
    },
    dominioTopo: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    dominioRotulo: { color: cores.text, fontSize: font.size.sm, fontWeight: '600' },
    dominioValor: {
      color: cores.textMuted,
      fontSize: font.size.sm,
      fontVariant: ['tabular-nums'],
    },
    dominioPct: { color: cores.textFaint },
    dominioTrilho: {
      height: 10,
      borderRadius: radius.pill,
      backgroundColor: cores.border,
      overflow: 'hidden',
    },
    dominioAcerto: { height: '100%' },

    // Paginacao
    paginacaoContainer: {
      flexDirection: 'column',
      alignItems: 'center',
      gap: space.md,
      paddingVertical: space.lg,
      paddingHorizontal: space.md,
    },
    paginacaoInfo: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      alignItems: 'center',
      justifyContent: 'center',
      gap: space.md,
    },
    paginacaoTexto: {
      color: cores.textMuted,
      fontSize: font.size.sm,
      fontWeight: '500',
    },
    paginacaoTamanho: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: space.xs,
    },
    paginacaoTamanhoRotulo: {
      color: cores.textMuted,
      fontSize: font.size.xs,
      fontWeight: '600',
    },
    paginacaoTamanhoOpcoes: {
      flexDirection: 'row',
      gap: space.xs,
    },
    paginacaoTamanhoBotao: {
      minHeight: 32,
      minWidth: 36,
      paddingHorizontal: space.xs,
      paddingVertical: 2,
      borderRadius: radius.sm,
      borderWidth: 1,
      borderColor: cores.border,
      backgroundColor: cores.surface,
      alignItems: 'center',
      justifyContent: 'center',
    },
    paginacaoTamanhoBotaoAtivo: {
      backgroundColor: cores.primary,
      borderColor: cores.primary,
    },
    paginacaoTamanhoBotaoPressionado: { opacity: 0.7 },
    paginacaoTamanhoBotaoTexto: {
      color: cores.text,
      fontSize: font.size.xs,
      fontWeight: '600',
    },
    paginacaoTamanhoBotaoTextoAtivo: { color: cores.onPrimary },
    paginacaoControles: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: space.xs,
      flexWrap: 'wrap',
      justifyContent: 'center',
    },
    paginacaoBotao: {
      minWidth: 36,
      minHeight: 36,
      paddingHorizontal: space.sm,
      borderRadius: radius.sm,
      borderWidth: 1,
      borderColor: cores.border,
      backgroundColor: cores.surface,
      alignItems: 'center',
      justifyContent: 'center',
    },
    paginacaoBotaoDesabilitado: { opacity: 0.4 },
    paginacaoBotaoHover: { borderColor: cores.primary },
    paginacaoBotaoPressionado: { opacity: 0.85 },
    paginacaoBotaoNumero: {
      minWidth: 36,
      minHeight: 36,
    },
    paginacaoBotaoAtivo: {
      backgroundColor: cores.primary,
      borderColor: cores.primary,
    },
    paginacaoBotaoNumeroTexto: {
      color: cores.text,
      fontSize: font.size.sm,
      fontWeight: '600',
    },
    paginacaoBotaoNumeroTextoAtivo: { color: cores.onPrimary },
    paginacaoElipses: {
      color: cores.textMuted,
      fontSize: font.size.sm,
      fontWeight: '600',
      paddingHorizontal: space.xs,
    },

    // Modal de confirmacao
    modalOverlay: {
      flex: 1,
      backgroundColor: rgba('#000000', 0.5),
      justifyContent: 'center',
      alignItems: 'center',
      padding: space.lg,
    },
    modalContainer: {
      width: '100%',
      maxWidth: 480,
      backgroundColor: cores.surface,
      borderRadius: radius.lg,
      borderWidth: 1,
      borderColor: cores.border,
      ...sombra(cores.sombraMd, 8),
      overflow: 'hidden',
    },
    modalConteudo: {
      paddingVertical: space.lg,
      paddingHorizontal: space.xl,
      gap: space.md,
    },
    modalTitulo: {
      color: cores.text,
      fontSize: font.size.lg,
      fontWeight: '700',
      letterSpacing: -0.2,
    },
    modalMensagem: {
      color: cores.textMuted,
      fontSize: font.size.md,
      lineHeight: 24,
    },
    modalAcoes: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'flex-end',
      gap: space.sm,
      paddingVertical: space.md,
      paddingHorizontal: space.xl,
      borderTopWidth: 1,
      borderTopColor: cores.border,
      backgroundColor: cores.surfaceAlt,
    },
  });
}

type Estilos = ReturnType<typeof criarEstilos>;

/**
 * Cache de estilos por paleta.
 *
 * O provider memoiza a `Tema`, entao a referencia so muda quando o tema muda --
 * o cache tem no maximo duas entradas (claro e escuro) e os componentes
 * compartilham a mesma folha de estilos em vez de criar uma por instancia.
 */
const estilosPorTema = new Map<Tema, Estilos>();

/**
 * Estilos do componente, dependentes do tema ativo.
 *
 * Este e o unico lugar onde a paleta entra nos estilos. Todo componente que
 * precisar de cor chama `useEstilos()`; quem so precisa das cores para um
 * `ActivityIndicator` ou um `placeholderTextColor` chama `useCores()` direto.
 */
function useEstilos(): Estilos {
  const cores = useCores();
  return useMemo(() => {
    const jaExiste = estilosPorTema.get(cores);
    if (jaExiste) return jaExiste;
    const criado = criarEstilos(cores);
    estilosPorTema.set(cores, criado);
    return criado;
  }, [cores]);
}

// ---------------------------------------------------------------------------
// Layout
// ---------------------------------------------------------------------------

/**
 * Container de tela: fundo, area segura e coluna com largura maxima.
 *
 * A largura maxima existe por legibilidade, nao por layout: um enunciado de
 * prova em 2560px tem ~140 caracteres por linha e ninguem le isso. O legado
 * usa 1080px, que e o limite para as telas de catalogo e de resultado; o token
 * `contentMaxWidth` mantem o app mais estreito de proposito.
 */
export function Screen({ children, scroll = true }: { children: ReactNode; scroll?: boolean }) {
  const s = useEstilos();
  const conteudo = <View style={s.coluna}>{children}</View>;

  if (!scroll) {
    return <View style={s.tela}>{conteudo}</View>;
  }
  return (
    <ScrollView
      style={s.tela}
      contentContainerStyle={s.scrollConteudo}
      keyboardShouldPersistTaps="handled"
    >
      {conteudo}
    </ScrollView>
  );
}

export function Title({ children }: { children: ReactNode }) {
  const s = useEstilos();
  return <Text style={s.titulo}>{children}</Text>;
}

export function Subtitle({ children }: { children: ReactNode }) {
  const s = useEstilos();
  return <Text style={s.subtitulo}>{children}</Text>;
}

export function Body({ children }: { children: ReactNode }) {
  const s = useEstilos();
  return <Text style={s.corpo}>{children}</Text>;
}

export function Muted({ children }: { children: ReactNode }) {
  const s = useEstilos();
  return <Text style={s.mudo}>{children}</Text>;
}

export function Row({ children, style }: { children: ReactNode; style?: object }) {
  const s = useEstilos();
  return <View style={[s.row, style]}>{children}</View>;
}

export function Divider() {
  const s = useEstilos();
  return <View style={s.divisor} />;
}

// ---------------------------------------------------------------------------
// Superficies
// ---------------------------------------------------------------------------

/**
 * Cartao. Com `onPress` vira alvo de toque, com realimentacao de hover no web.
 *
 * O `hovered` so existe no react-native-web; nos other plataformas a propriedade
 * fica `false` e o estilo nao aplica, sem erro.
 */
export function Card({
  children,
  onPress,
  style,
}: {
  children: ReactNode;
  onPress?: () => void;
  style?: object;
}) {
  const s = useEstilos();

  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        style={({ pressed, hovered }: EstadoPressable) => [
          s.card,
          style,
          pressed && s.cardPressionado,
          hovered ? s.cardHover : null,
        ]}
      >
        {children}
      </Pressable>
    );
  }
  return <View style={[s.card, style]}>{children}</View>;
}

type Tone = 'neutro' | 'primario' | 'sucesso' | 'perigo' | 'atencao';

export function Pill({ children, tone = 'neutro' }: { children: ReactNode; tone?: Tone }) {
  const s = useEstilos();
  return (
    <View style={[s.pill, s[`pillFundo_${tone}`]]}>
      <Text style={[s.pillTexto, s[`pillTexto_${tone}`]]}>{children}</Text>
    </View>
  );
}

// ---------------------------------------------------------------------------
// Botoes
// ---------------------------------------------------------------------------

export function Button({
  label,
  onPress,
  variant = 'primario',
  disabled,
  loading,
  accessibilityHint,
  testID,
}: {
  label: string;
  onPress: () => void;
  variant?: 'primario' | 'secundario' | 'fantasma';
  disabled?: boolean;
  loading?: boolean;
  /** Complemento do `label` para leitores de tela. */
  accessibilityHint?: string;
  testID?: string;
}) {
  const s = useEstilos();
  const cores = useCores();
  const inativo = disabled || loading;
  return (
    <Pressable
      onPress={onPress}
      disabled={inativo}
      testID={testID}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled: !!inativo, busy: !!loading }}
      style={({ pressed, hovered }: EstadoPressable) => [
        s.botao,
        s[`botao_${variant}`],
        inativo && s.botaoInativo,
        pressed && !inativo ? s.botaoPressionado : null,
        hovered && !inativo
          ? variant === 'primario'
            ? s.botaoPrimarioHover
            : s.botaoHover
          : null,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'primario' ? cores.onPrimary : cores.primary} />
      ) : (
        <Text style={[s.botaoTexto, s[`botaoTexto_${variant}`]]}>{label}</Text>
      )}
    </Pressable>
  );
}

// ---------------------------------------------------------------------------
// Estados
// ---------------------------------------------------------------------------

export function Loading({ texto = 'Carregando...' }: { texto?: string }) {
  const s = useEstilos();
  const cores = useCores();
  return (
    <View style={s.estado}>
      <ActivityIndicator color={cores.primary} />
      <Text style={s.estadoTexto}>{texto}</Text>
    </View>
  );
}

export function ErrorState({
  mensagem,
  detalhe,
  onTentarNovamente,
}: {
  mensagem: string;
  detalhe?: string;
  onTentarNovamente?: () => void;
}) {
  const s = useEstilos();
  return (
    <View style={s.estado}>
      <Text style={s.estadoTitulo}>{mensagem}</Text>
      {detalhe ? <Text style={s.estadoTexto}>{detalhe}</Text> : null}
      {onTentarNovamente ? (
        <View style={s.estadoBotao}>
          <Button
            label="Tentar de novo"
            onPress={onTentarNovamente}
            variant="secundario"
          />
        </View>
      ) : null}
    </View>
  );
}

export function EmptyState({ mensagem }: { mensagem: string }) {
  const s = useEstilos();
  return (
    <View style={s.estado}>
      <Text style={s.estadoTexto}>{mensagem}</Text>
    </View>
  );
}

/**
 * Modal de confirmacao reutilizavel.
 *
 * Usado onde o `Alert.alert` do React Native falha no web -- o modal funciona
 * nos dois runtimes e permite controle preciso dos botoes.
 */
export function ConfirmacaoModal({
  visivel,
  titulo,
  mensagem,
  textoCancelar = 'Cancelar',
  textoConfirmar = 'Confirmar',
  varianteConfirmar = 'primario',
  noCancelar,
  noConfirmar,
  children,
}: {
  visivel: boolean;
  titulo: string;
  mensagem?: string;
  textoCancelar?: string;
  textoConfirmar?: string;
  varianteConfirmar?: 'primario' | 'secundario' | 'fantasma' | 'perigo';
  noCancelar?: () => void;
  noConfirmar?: () => void;
  children?: ReactNode;
}) {
  const s = useEstilos();

  const corBotaoConfirmar = varianteConfirmar === 'perigo' ? 'primario' : varianteConfirmar;

  return (
    <Modal
      visible={visivel}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={() => noCancelar?.()}
    >
      <Pressable style={s.modalOverlay} onPress={noCancelar}>
        <Pressable style={s.modalContainer} onPress={(e) => e.stopPropagation()}>
          <View style={s.modalConteudo}>
            <Text style={s.modalTitulo}>{titulo}</Text>
            {mensagem ? <Text style={s.modalMensagem}>{mensagem}</Text> : null}
            {children}
          </View>
          <View style={s.modalAcoes}>
            {noCancelar ? <Button label={textoCancelar} onPress={noCancelar} variant="secundario" /> : null}
            {noConfirmar ? (
              <Button label={textoConfirmar} onPress={noConfirmar} variant={corBotaoConfirmar as any} />
            ) : null}
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

/**
 * Faixa de aviso. Existe para os pontos onde a UI precisa ser honesta sobre
 * uma limitacao -- hoje, a autoavaliacao do modo pratica.
 */
export function Notice({
  titulo,
  children,
  tone = 'atencao',
}: {
  titulo: string;
  children?: ReactNode;
  tone?: 'atencao' | 'neutro';
}) {
  const s = useEstilos();
  return (
    <View style={[s.aviso, tone === 'atencao' ? s.avisoAtencao : s.avisoNeutro]}>
      <Text style={s.avisoTitulo}>{titulo}</Text>
      {children ? <Text style={s.avisoTexto}>{children}</Text> : null}
    </View>
  );
}

// ---------------------------------------------------------------------------
// Controle de sessao (busca, filtros, cronometro, navegacao)
// ---------------------------------------------------------------------------

/**
 * Campo de busca com rotulo visivel e botao de limpar.
 *
 * O icone e um componente `Icone` (wrappers de `@expo/vector-icons/Ionicons`),
 * centralizado em `src/components/Icone.tsx`. Isso evita duplicar fontes e
 * garante consistencia visual. `TextInput` puro garante o mesmo comportamento
 * nos dois runtimes -- nada de CSS.
 */
export function Busca({
  valor,
  aoMudar,
  placeholder,
}: {
  valor: string;
  aoMudar: (v: string) => void;
  placeholder?: string;
}) {
  const s = useEstilos();
  const cores = useCores();
  const texto = valor ?? '';
  // Foco marcado pela borda do container, e nao por `outlineStyle: 'none'`: o
  // `TextStyle` do React Native so aceita os valores de outline nativos, e
  // indicator de foco que existe nos dois runtimes vale mais que o contorno
  // padrao do navegador -- que so apareceria no web.
  const [focado, setFocado] = useState(false);

  return (
    <View style={s.buscaCaixa}>
      <Text style={s.buscaRotulo}>Buscar</Text>
      <View style={[s.buscaLinha, focado && s.buscaLinhaFocada]}>
        <Icone nome="busca" tamanho={18} cor={cores.textMuted} />
        <TextInput
          value={texto}
          onChangeText={aoMudar}
          onFocus={() => setFocado(true)}
          onBlur={() => setFocado(false)}
          placeholder={placeholder ?? 'Buscar...'}
          placeholderTextColor={cores.textFaint}
          autoCorrect={false}
          autoCapitalize="none"
          returnKeyType="search"
          accessibilityLabel={placeholder ?? 'Buscar'}
          style={s.buscaEntrada}
        />
        {texto.length > 0 ? (
          <Pressable
            onPress={() => aoMudar('')}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel="Limpar busca"
            style={({ pressed, hovered }: EstadoPressable) => [
              s.buscaLimpar,
              pressed && s.buscaLimparPressionado,
              hovered ? s.buscaLimparHover : null,
            ]}
          >
            <Icone nome="fechar" tamanho={18} cor={cores.textMuted} />
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

/**
 * Filtros em chip, com rolagem horizontal.
 *
 * `selecionado = null` e "nenhum filtro" -- nenhuma opcao de filtro esta
 * escolhida, e o `null` que o primitivo devolve ao toque num chip ja ativo e o
 * "desfazer o filtro". Quem chama decide se existe a opcao "Todas": nao ha
 * rotulo fixo aqui, porque quem filtra (certificadora, area, situacao) sabe o
 * que faz sentido chamar a lista inteira.
 *
 * `chave: null` marca a opcao que significa "sem filtro" (o chip "Todas"). Com
 * ela, o `null` de `selecionado` acende esse chip sem sentinela -- antes era
 * preciso inventar uma chave tipo `'*'` so porque `null === '*'` nunca daria,
 * e o chamador ainda tinha que traduzir o `null` de volta para a sentinela. O
 * `chave === selecionado` abaixo ja trata os dois casos: `null === null` acende
 * o "Todas", e uma chave de verdade so acende o chip dela. Quem usava a
 * sentinela continua funcionando -- a comparacao e a mesma de sempre.
 */
export function Chips({
  opcoes,
  selecionado,
  aoSelecionar,
}: {
  opcoes: { chave: string | null; rotulo: string; contagem?: number }[];
  selecionado: string | null;
  aoSelecionar: (chave: string | null) => void;
}) {
  const s = useEstilos();

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={s.chipsTrilho}
    >
      {opcoes.map((opcao, indice) => {
        // Unico ponto onde a semantica de "nenhuma opcao escolhida" e de
        // "nenhuma opcao visivel" se encontram: a chave nula e a "Todas".
        const ativo = selecionado === opcao.chave;
        return (
          <Pressable
            key={opcao.chave ?? `nenhuma-${indice}`}
            onPress={() => aoSelecionar(ativo ? null : opcao.chave)}
            accessibilityRole="button"
            accessibilityState={{ selected: ativo }}
            accessibilityLabel={
              opcao.contagem == null
                ? opcao.rotulo
                : `${opcao.rotulo}, ${opcao.contagem}`
            }
            style={({ pressed, hovered }: EstadoPressable) => [
              s.chip,
              ativo && s.chipAtivo,
              !ativo && hovered ? s.chipHover : null,
              pressed && !ativo ? s.chipPressionado : null,
            ]}
          >
            <Text style={[s.chipTexto, ativo && s.chipTextoAtivo]}>
              {opcao.rotulo}
              {opcao.contagem == null ? '' : ` (${opcao.contagem})`}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

/** `ms` -> `mm:ss` (ou `h:mm:ss` acima de uma hora). Arredonda para cima. */
function formatarRelogio(ms: number): string {
  const segundos = Math.max(0, Math.ceil(ms / 1000));
  const h = Math.floor(segundos / 3600);
  const m = Math.floor((segundos % 3600) / 60);
  const s = segundos % 60;
  const dois = (n: number) => String(n).padStart(2, '0');
  return h > 0 ? `${h}:${dois(m)}:${dois(s)}` : `${dois(m)}:${dois(s)}`;
}

/**
 * Barra de tempo restante, proporcional ao orcamento.
 *
 * Some quando `restanteMs` e `null` (sem limite) -- uma barra parada em 0%
 * seria mentira. O `totalMs` unknown cai para `restanteMs`, para o componente
 * nunca dividir por zero quando so o cronometro foi informado.
 *
 * O preenchimento e o `--grad-bar` da base, nao uma cor solida: e o gradiente
 * que faz a barra parecer a do legado. Nos ultimos 60s o gradiente vira ambar
 * (mesma virada de `warning` de sempre), derivado de `warning` para nao
 * inventar um par de cores novo no token.
 */
export function BarraTempo({
  restanteMs,
  totalMs,
}: {
  restanteMs: number | null;
  totalMs: number | null;
}) {
  const s = useEstilos();
  const cores = useCores();

  if (restanteMs == null) return null;

  const total = totalMs != null && totalMs > 0 ? totalMs : restanteMs;
  const proporcao = Math.max(0, Math.min(1, restanteMs / total));
  const urgente = restanteMs <= 60_000;
  const gradiente: [string, string] = urgente
    ? [rgba(cores.warning, 0.55), cores.warning]
    : cores.gradBarra;

  return (
    <View
      style={s.tempoCaixa}
      accessibilityRole="progressbar"
      accessibilityLabel={`Tempo restante: ${formatarRelogio(restanteMs)}`}
      accessibilityValue={{ min: 0, max: 100, now: Math.round(proporcao * 100) }}
    >
      <View style={s.tempoTopo}>
        <Text style={s.tempoRotulo}>Tempo restante</Text>
        <Text style={[s.tempoValor, urgente && s.tempoValorUrgente]}>
          {formatarRelogio(restanteMs)}
        </Text>
      </View>
      <View style={s.tempoTrilho}>
        <LinearGradient
          colors={gradiente}
          // Horizontal: `linear-gradient(90deg, ...)`. Sem isto, o padrao do
          // componente e de cima para baixo e a barra sai com as cores
          // empilhadas.
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[s.tempoPreenchimento, { width: `${proporcao * 100}%` }]}
        />
      </View>
    </View>
  );
}

/**
 * Paleta de navegacao entre as questoes da prova.
 *
 * CONVENCAO DE BASE, e o ponto mais facil de quebrar deste arquivo: os dados
 * sao base 0 (`indices`, `indiceAtual`, `aoIrPara`) e a tela e base 1. A
 * conversao acontece em um unico lugar, em `numeroDe`, que devolve
 * `indice + 1`. Se aparecer outro `+ 1` nesta grade, ele esta errado.
 *
 * `indices` sao as posicoes carregadas e podem ser menos que `total` (o
 * "carregar mais" da pratica). A grade vai ate `total`, e o que nao foi
 * carregado aparece desabilitado: mostrar so as carregadas daria ao aluno a
 * impressao de que a prova tem 20 questoes. Como nao ha questionId para uma
 * posicao nao carregada, esses botoes ficam com legenda "nao carregada" e nao
 * chamam `aoIrPara` -- se chamassem, o indice cairia numa posicao inexistente.
 */
/**
 * Paleta de questoes: grade numerada com estado por questao.
 *
 * `position` e ABSOLUTO no servidor: `?limite=2&offset=20` devolve `position`
 * 20 e 21, nao 0 e 1. Entao o indice do array local nao identifica uma
 * questao -- quando o aluno carrega mais paginas, o mesmo `position` muda de
 * linha. E por isso que o estado e recuperado por `position -> id`, e nao por
 * `String(posicao)`: os sets chegam com os `questionId` que a API devolve, e
 * um id de posicao so funcionaria enquanto a lista completa coubesse em tela.
 *
 * Os sets de entrada sao `Set` de `questionId`. Os ids das questoes ainda nao
 * carregadas simplesmente nao aparecem, porque nao ha como saber se foram
 * respondidas -- e fingir que nao foram e o comportamento correto aqui.
 */
export function Paleta({
  questoes,
  total,
  indiceAtual,
  respondidas,
  marcadas,
  aoIrPara,
}: {
  questoes: { id: string; position: number }[];
  total: number;
  indiceAtual: number;
  respondidas: ReadonlySet<string>;
  marcadas: ReadonlySet<string>;
  aoIrPara: (posicao: number) => void;
}) {
  const s = useEstilos();

  const idPorPosicao = new Map(questoes.map((q) => [q.position, q.id]));
  let quantidade = Math.max(total, indiceAtual + 1);

  let respondidasCarregadas = 0;
  for (const [posicao, id] of idPorPosicao) {
    if (respondidas.has(id)) respondidasCarregadas += 1;
    if (posicao >= quantidade) quantidade = posicao + 1;
  }

  return (
    <View style={s.paletaCaixa}>
      <View style={s.paletaTopo}>
        <Text style={s.paletaTitulo}>Paleta de questões</Text>
        <Text style={s.paletaContagem}>
          {respondidasCarregadas}/{quantidade} {quantidade === 1 ? 'respondida' : 'respondidas'}
        </Text>
      </View>
      <View style={s.paletaGrade}>
        {Array.from({ length: quantidade }, (_, posicao) => {
          // Unico ponto do arquivo onde base 0 vira base 1 na tela.
          const numero = posicao + 1;
          const id = idPorPosicao.get(posicao);
          const carregada = id !== undefined;
          const atual = posicao === indiceAtual;
          const respondida = id !== undefined && respondidas.has(id);
          const marcada = id !== undefined && marcadas.has(id);

          const rotulo = [
            `Questão ${numero}`,
            atual ? 'atual' : null,
            carregada ? null : 'ainda não carregada',
            respondida ? 'respondida' : null,
            marcada ? 'marcada para revisão' : null,
          ]
            .filter(Boolean)
            .join(', ');

          return (
            <Pressable
              key={numero}
              onPress={() => aoIrPara(posicao)}
              disabled={!carregada}
              accessibilityRole="button"
              accessibilityState={{ disabled: !carregada, selected: atual }}
              accessibilityLabel={rotulo}
              style={({ pressed, hovered }: EstadoPressable) => [
                s.paletaItem,
                respondida && s.paletaRespondida,
                marcada && s.paletaMarcada,
                atual && s.paletaAtual,
                !carregada && s.paletaNaoCarregada,
                carregada && hovered && !atual ? s.paletaHover : null,
                pressed && carregada ? s.paletaPressionado : null,
              ]}
            >
              <Text
                style={[
                  s.paletaNumero,
                  respondida && s.paletaNumeroRespondida,
                  marcada && s.paletaNumeroMarcada,
                  atual && s.paletaNumeroAtual,
                  !carregada && s.paletaNumeroNaoCarregada,
                ]}
              >
                {numero}
              </Text>
            </Pressable>
          );
        })}
      </View>
      <Text style={s.paletaLegenda}>
        Anel verde: atual · fundo esverdeado: respondida · âmbar: marcada para revisão
      </Text>
    </View>
  );
}

/**
 * Barra de desempenho por dominio, com percentual.
 *
 * `acertos` vem da avaliacao que o proprio aluno faz (ou do backend, em prova
 * finalizada) -- nenhuma delas vem de gabarito guardado aqui. A barra usa o
 * gradiente do acento na parte acertada sobre o trilho da borda, e o percentual
 * e rotulado com "de" porque sem o total ele nao quer dizer nada.
 */
export function BarraDominio({
  rotulo,
  acertos,
  total,
}: {
  rotulo: string;
  acertos: number;
  total: number;
}) {
  const s = useEstilos();
  const cores = useCores();

  const respondidas = Math.max(0, Math.min(total, acertos));
  const proporcao = total > 0 ? respondidas / total : 0;
  const pct = Math.round(proporcao * 100);

  return (
    <View
      style={s.dominioCaixa}
      accessibilityRole="progressbar"
      accessibilityLabel={`${rotulo}: ${respondidas} de ${total}, ${pct}%`}
      accessibilityValue={{ min: 0, max: 100, now: pct }}
    >
      <View style={s.dominioTopo}>
        <Text style={s.dominioRotulo}>{rotulo}</Text>
        <Text style={s.dominioValor}>
          {respondidas}/{total}
          <Text style={s.dominioPct}>{` · ${pct}%`}</Text>
        </Text>
      </View>
      <View style={s.dominioTrilho}>
        <LinearGradient
          colors={cores.gradBarra}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[s.dominioAcerto, { width: `${proporcao * 100}%` }]}
        />
      </View>
    </View>
  );
}

/**
 * Paginação responsiva.
 *
 * Mostra: "Mostrando X–Y de Z" + botões Anterior/Próxima + números de página.
 * No mobile colapsa para só Anterior/Próxima + página atual.
 * O número máximo de botões de página antes de usar elipses é 5.
 */
export function Pagination({
  paginaAtual,
  totalPaginas,
  onMudarPagina,
  itensPorPagina,
  totalItens,
  onMudarItensPorPagina,
  opcoesItensPorPagina = [8, 12, 24, 48],
}: {
  paginaAtual: number;
  totalPaginas: number;
  onMudarPagina: (pagina: number) => void;
  itensPorPagina: number;
  totalItens: number;
  onMudarItensPorPagina?: (limite: number) => void;
  opcoesItensPorPagina?: number[];
}) {
  const s = useEstilos();
  const cores = useCores();

  if (totalPaginas <= 1 && (!onMudarItensPorPagina || opcoesItensPorPagina.length <= 1)) {
    return null;
  }

  const primeiroItem = Math.min((paginaAtual - 1) * itensPorPagina + 1, totalItens);
  const ultimoItem = Math.min(paginaAtual * itensPorPagina, totalItens);

  // Gerar páginas visíveis com elipses
  const maxVisiveis = 5;
  const paginasVisiveis: (number | 'ellipsis')[] = [];

  if (totalPaginas <= maxVisiveis) {
    for (let i = 1; i <= totalPaginas; i++) paginasVisiveis.push(i);
  } else {
    paginasVisiveis.push(1);
    if (paginaAtual > 3) paginasVisiveis.push('ellipsis');
    const inicio = Math.max(2, paginaAtual - 1);
    const fim = Math.min(totalPaginas - 1, paginaAtual + 1);
    for (let i = inicio; i <= fim; i++) paginasVisiveis.push(i);
    if (paginaAtual < totalPaginas - 2) paginasVisiveis.push('ellipsis');
    paginasVisiveis.push(totalPaginas);
  }

  return (
    <View style={s.paginacaoContainer}>
      {/* Info + seletor de itens por página */}
      <View style={s.paginacaoInfo}>
        <Text style={s.paginacaoTexto}>
          {totalItens === 0
            ? 'Nenhum resultado'
            : `Mostrando ${primeiroItem}–${ultimoItem} de ${totalItens}`}
        </Text>
        {onMudarItensPorPagina && opcoesItensPorPagina.length > 1 && (
          <View style={s.paginacaoTamanho}>
            <Text style={s.paginacaoTamanhoRotulo}>Itens por página:</Text>
            <View style={s.paginacaoTamanhoOpcoes}>
              {opcoesItensPorPagina.map((opcao) => (
                <Pressable
                  key={opcao}
                  onPress={() => onMudarItensPorPagina(opcao)}
                  accessibilityRole="button"
                  accessibilityState={{ selected: itensPorPagina === opcao }}
                  style={({ pressed }: EstadoPressable) => [
                    s.paginacaoTamanhoBotao,
                    itensPorPagina === opcao && s.paginacaoTamanhoBotaoAtivo,
                    pressed && s.paginacaoTamanhoBotaoPressionado,
                  ]}
                >
                  <Text
                    style={[
                      s.paginacaoTamanhoBotaoTexto,
                      itensPorPagina === opcao && s.paginacaoTamanhoBotaoTextoAtivo,
                    ]}
                  >
                    {opcao}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>
        )}
      </View>

      {/* Controles de página */}
      <View style={s.paginacaoControles}>
        <Pressable
          onPress={() => paginaAtual > 1 && onMudarPagina(paginaAtual - 1)}
          disabled={paginaAtual <= 1}
          accessibilityRole="button"
          accessibilityLabel="Página anterior"
          style={({ pressed, hovered }: EstadoPressable) => [
            s.paginacaoBotao,
            paginaAtual <= 1 && s.paginacaoBotaoDesabilitado,
            hovered && !pressed && paginaAtual > 1 ? s.paginacaoBotaoHover : null,
            pressed && paginaAtual > 1 ? s.paginacaoBotaoPressionado : null,
          ]}
        >
          <Icone nome="chevron-back" tamanho={20} cor={paginaAtual <= 1 ? cores.textMuted : cores.text} />
        </Pressable>

        {paginasVisiveis.map((item, idx) => (
          item === 'ellipsis' ? (
            <Text key={`ellipsis-${idx}`} style={s.paginacaoElipses}>
              …
            </Text>
          ) : (
            <Pressable
              key={item}
              onPress={() => onMudarPagina(item)}
              disabled={item === paginaAtual}
              accessibilityRole="button"
              accessibilityLabel={`Página ${item}`}
              accessibilityState={{ selected: item === paginaAtual }}
              style={({ pressed, hovered }: EstadoPressable) => [
                s.paginacaoBotao,
                s.paginacaoBotaoNumero,
                item === paginaAtual && s.paginacaoBotaoAtivo,
                hovered && item !== paginaAtual ? s.paginacaoBotaoHover : null,
                pressed && item !== paginaAtual ? s.paginacaoBotaoPressionado : null,
              ]}
            >
              <Text
                style={[
                  s.paginacaoBotaoNumeroTexto,
                  item === paginaAtual && s.paginacaoBotaoNumeroTextoAtivo,
                ]}
              >
                {item}
              </Text>
            </Pressable>
          )
        ))}

        <Pressable
          onPress={() => paginaAtual < totalPaginas && onMudarPagina(paginaAtual + 1)}
          disabled={paginaAtual >= totalPaginas}
          accessibilityRole="button"
          accessibilityLabel="Próxima página"
          style={({ pressed, hovered }: EstadoPressable) => [
            s.paginacaoBotao,
            paginaAtual >= totalPaginas && s.paginacaoBotaoDesabilitado,
            hovered && !pressed && paginaAtual < totalPaginas ? s.paginacaoBotaoHover : null,
            pressed && paginaAtual < totalPaginas ? s.paginacaoBotaoPressionado : null,
          ]}
        >
          <Icone nome="chevron-forward" tamanho={20} cor={paginaAtual >= totalPaginas ? cores.textMuted : cores.text} />
        </Pressable>
      </View>
    </View>
  );
}