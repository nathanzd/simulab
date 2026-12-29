import { carregarImportado } from '@/lib/importacao';
import { setStringAsync } from 'expo-clipboard';
import { Loading } from '@/components/primitives';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
  type ViewStyle,
} from 'react-native';

import {
  BarraDominio,
  BarraTempo,
  Body,
  Button,
  Card,
  Chips,
  ConfirmacaoModal,
  Divider,
  EmptyState,
  type EstadoPressable,
  Muted,
  Notice,
  Paleta,
  Pill,
  Row,
  Screen,
  Subtitle,
  Title,
} from '@/components/primitives';
import { provas, corrigir, relatorio, type PraticaQuestao, type PraticaSimulado } from '@/lib/catalogo';
import {
  type ProgressoPratica,
  carregarProgresso,
  limparProgresso,
  recalcularRestante,
  salvarProgresso,
} from '@/lib/progress';
import { font, radius, rgba, space, type Tema } from '@/theme/tokens';
import { sombra, useCores } from '@/theme/tema';

/** Intervalo do tick do cronometro, o mesmo do legado. */
const TICK_MS = 500;

/** Minutos de prova oferecidos no painel inicial, alem do recomendado. */
const MINUTOS_FIXOS = [15, 30, 45, 60, 90, 120] as const;

/** Chave do chip "Sem limite". Nao pode ser um numero: 0 min nao e opcao. */
const SEM_LIMITE = 'sem-limite';

/** Rotulo do grupo de questoes cujo `area_label` veio nulo. */
const SEM_DOMINIO = 'Sem domínio';

/**
 * Abaixo disso o `.timer` do legado vira vermelho (`.timer.warn`).
 *
 * O legado so anima por CSS; em RN nao ha `animation`, e o valor continua
 * aparecendo -- o que e o essencial, porque e ele que avisa que a prova esta
 * acabando.
 */
const AVISO_MS = 60_000;

/**
 * `Consolas, "Courier New", monospace` do legado.
 *
 * O nome generico `monospace` e valido no CSS e no Android, mas no iOS ele cai
 * na fonte padrao -- e ai precisa de uma familia de verdade. Duplicado de
 * `primitives.tsx` porque aquele arquivo nao exporta a constante, e exportar
 * exigiria mexer num arquivo fora do escopo desta tarefa.
 */
const MONOESPACADA = Platform.select({
  ios: 'Courier New',
  default: 'monospace',
});

type Fase = 'inicio' | 'respondendo' | 'revisando';

export type Sessao = {
  /** `position` (absoluto) da questao exibida, base 0. */
  posicao: number;
  /** questionId -> alternativa escolhida. */
  respostas: Record<string, string | null>;
  /** questionIds marcados para revisao. */
  marcadas: string[];
  /** Orcamento do cronometro em ms, ou null = sem limite. */
  limiteMs: number | null;
  /** Deadline absoluto (epoch ms) reconstituido ao retomar. */
  deadlineMs: number | null;
};

const SESSAO_VAZIA: Sessao = {
  posicao: 0,
  respostas: {},
  marcadas: [],
  limiteMs: null,
  deadlineMs: null,
};

export default function PraticaScreen() {
  const { slug: rota, id } = useLocalSearchParams<{ slug: string; id?: string }>();
  const slug = rota === 'local' ? id ?? '' : rota;
  return <TelaDePratica key={slug} rota={rota} slug={slug} />;
}

function TelaDePratica({ rota, slug }: { rota: string; slug: string }) {
  const [local, setLocal] = useState<PraticaSimulado | null>();
  useEffect(() => {
    if (rota !== 'local') return;
    let ativo = true;
    carregarImportado(slug).catch(() => null).then(p => { if (ativo) setLocal(p); });
    return () => { ativo = false; };
  }, [rota, slug]);
  const router = useRouter();
  const s = useEstilos();
  const simulado = rota === 'local' ? local : provas.find(p => p.slug === slug);
  const questoes = simulado?.questions ?? [];
  const [fase, setFase] = useState<Fase>('inicio');
  const [sessao, setSessao] = useState<Sessao>(SESSAO_VAZIA);
  const [finalizado, setFinalizado] = useState(false);

  /** Sessao salva lida do armazenamento, oferecida no painel inicial. */
  const [salvo, setSalvo] = useState<ProgressoPratica | null>(null);
  /** Chave do chip de duracao selecionada. */
  const [duracao, setDuracao] = useState<string | null>(null);

  // -------------------------------------------------------------------------
  // Relogio
  // -------------------------------------------------------------------------

  /**
   * `Date.now()` do ultimo tick. Estado separado do `deadlineMs` para que o
   * tick nao precise reescrever a sessao -- so o relogio, e sem novo save.
   */
  const [agora, setAgora] = useState(() => Date.now());

  /** Quanto falta do orcamento agora; null = sem limite. */
  const restanteMs = useMemo(() => restanteDe(sessao.deadlineMs, agora), [sessao.deadlineMs, agora]);

  /**
   * Espelhos de `sessao` e `finalizado` para uso dentro de callbacks.
   *
   * `sessaoRef` e atualizado em `aplicar`, e nao num efeito: dois toques no
   * mesmo evento (marcar e responder, por exemplo) podem chegar antes do
   * proximo render, e o callback do segundo leria o estado velho. Escrever o ref
   * junto com o `setState` fecha essa janela. Invariante: TODA mutacao da
   * sessao passa por `aplicar`.
   */
  const sessaoRef = useRef(sessao);
  const finalizadoRef = useRef(finalizado);
  useEffect(() => {
    if (!slug) return;
    let vivo = true;
    void carregarProgresso(slug)
      .then((p) => {
        if (vivo) setSalvo(p != null && !p.finalizado ? p : null);
      })
      .catch(() => {
        if (vivo) setSalvo(null);
      });
    return () => {
      vivo = false;
    };
  }, [slug]);
  // -------------------------------------------------------------------------
  // Derivados
  // -------------------------------------------------------------------------

  /**
   * `position` -> questao. A identidade de POSICAO e secundaria: quem
   * identifica a questao em `respostas`/`marcadas` e o `id`, que e o que o
   * `Paleta` casa. Este mapa existe para achar a questao exibida sem depender
   * da ordem do array.
   */
  const porPosicao = useMemo(() => {
    const mapa = new Map<number, PraticaQuestao>();
    for (const questao of questoes) mapa.set(questao.position, questao);
    return mapa;
  }, [questoes]);

  /** Posicoes carregadas, em ordem. Navegacao sequencial e "posicao atual". */
  const posicoes = useMemo(() => [...porPosicao.keys()].sort((a, b) => a - b), [porPosicao]);

  const total = simulado?.total_available ?? questoes.length;

  const respondidas = useMemo(
    () => new Set(Object.keys(sessao.respostas).filter((k) => sessao.respostas[k] != null)),
    [sessao.respostas],
  );
  const marcadas = useMemo(() => new Set(sessao.marcadas), [sessao.marcadas]);

  const atual = porPosicao.get(sessao.posicao) ?? null;
  const iAtual = posicoes.indexOf(sessao.posicao);
  const podeAnterior = iAtual > 0;
  const podeProxima = iAtual >= 0 && iAtual < posicoes.length - 1;

  // -------------------------------------------------------------------------
  // Persistencia
  // -------------------------------------------------------------------------

  /**
   * Grava a sessao. Silencioso por design: `salvarProgresso` ja engole falha de
   * armazenamento, e perder o save e um incmodo, perder a prova e um fim de prova.
   *
   * `restanteMs` e calculado de `deadlineMs` no instante do save, e nao lido do
   * estado do render: o valor do render pode ter alguns milissegundos a mais (o
   * ultimo tick), e o `salvoEm` gravado logo abaixo fecha o par de qualquer jeito.
   *
   */
  const gravar = useCallback(
    async (estado: Sessao) => {
      if (!slug || finalizadoRef.current) return;
      await salvarProgresso({
        slug,
        indice: estado.posicao,
        respostas: estado.respostas,
        marcadas: estado.marcadas,
        limiteMs: estado.limiteMs,
        restanteMs: restanteDe(estado.deadlineMs, Date.now()),
        finalizado: false,
        salvoEm: new Date().toISOString(),
      });
    },
    [slug],
  );

  /** Ponto unico de mutacao: estado + ref + save. */
  const aplicar = useCallback(
    (proximo: Sessao) => {
      sessaoRef.current = proximo;
      setSessao(proximo);
      void gravar(proximo);
    },
    [gravar],
  );


  const finalizar = useCallback(() => {
    if (finalizadoRef.current) return;
    finalizadoRef.current = true;
    setMostrarConfirmacao(false);
    setFinalizado(true);
    setFase('revisando');
    setSalvo(null);
    void limparProgresso(slug);
  }, [slug]);

  /** Zera a sessao para uma prova nova. Tambem reabilita o save e o tick. */
  const reiniciar = useCallback(() => {
    finalizadoRef.current = false;
    setFinalizado(false);
  }, []);

  // -------------------------------------------------------------------------
  // Cronometro
  // -------------------------------------------------------------------------

  /**
   * Tick de 500ms, como no legado.
   *
   * So roda com deadline e enquanto a prova nao acabou. Nao existe tick para
   * "sem limite": `BarraTempo` e `Cronometro` ja somem quando `restanteMs` e
   * null, e um timer parado seria mentira visual.
   *
   * A virada para a cor de alerta nos ultimos 60s e do `Cronometro` (o
   * `.timer.warn`) e do `BarraTempo`: os dois comparam `restanteMs <= 60_000`.
   */
  useEffect(() => {
    if (finalizado || sessao.deadlineMs == null) return;
    setAgora(Date.now());
    const id = setInterval(() => setAgora(Date.now()), TICK_MS);
    return () => clearInterval(id);
  }, [finalizado, sessao.deadlineMs]);

  /**
   * Tempo esgotado -> finalizar sozinho.
   *
   * O legado fazia isso dentro do tick (`stopTick(); submit();`). Aqui o tick so
   * atualiza o relogio e a virada e observada: se o aluno voltar da revisao para
   * as questoes com o tempo zerado, o efeito ve `finalizado === true` e nao
   * dispara de novo -- o que, escrito dentro do tick, o faria cultural voltar
   * entre as duas telas sozinho.
   */
  useEffect(() => {
    if (finalizado || restanteMs == null || restanteMs > 0) return;
    void finalizar();
  }, [finalizado, restanteMs, finalizar]);

  // -------------------------------------------------------------------------
  // Acoes
  // -------------------------------------------------------------------------

  /** Chips de duracao: o recomendado quando vem, mais os fixos e "sem limite". */
  const opcoesDuracao = useMemo(() => {
    const recomendado = simulado?.recommended_minutes ?? null;
    const chaves = new Set<number>();
    if (recomendado != null && recomendado > 0) chaves.add(recomendado);
    for (const m of MINUTOS_FIXOS) chaves.add(m);
    return [
      ...[...chaves].map((m) => ({
        chave: String(m),
        rotulo: m === recomendado ? `${m} min (recomendado)` : `${m} min`,
      })),
      { chave: SEM_LIMITE, rotulo: 'Sem limite' },
    ];
  }, [simulado?.recommended_minutes]);

  /** Minutos escolhidos -> ms, ou null = sem limite. */
  const minutosEscolhidos = useMemo(() => {
    const chave = duracao ?? String(simulado?.recommended_minutes ?? SEM_LIMITE);
    if (chave === SEM_LIMITE) return null;
    const minutos = Number(chave);
    return Number.isFinite(minutos) && minutos > 0 ? minutos : null;
  }, [duracao, simulado?.recommended_minutes]);

  const iniciar = useCallback(
    (limiteMs: number | null) => {
      const agoraMs = Date.now();
      reiniciar();
      setFase('respondendo');
      setAgora(agoraMs);
      aplicar(sessaoIniciada(limiteMs, agoraMs));
    },
    [aplicar, reiniciar],
  );

  /**
   * Retoma a sessao salva.
   *
   * O deadline absoluto e RECONSTITUIDO a partir do que sobrava no ultimo save:
   * `recalcularRestante` ja desconta o tempo corrido desde `salvoEm`, e sem
   * limite o `null` atravessa inteiro (nada de tick, nada de barra).
   */
  const continuar = useCallback(() => {
    if (!salvo) return;
    const agoraMs = Date.now();
    reiniciar();
    setFase('respondendo');
    setAgora(agoraMs);
    aplicar(sessaoRetomada(salvo, agoraMs, posicoes));
  }, [aplicar, reiniciar, salvo, posicoes]);

  const descartar = useCallback(async () => {
    if (slug) await limparProgresso(slug);
    setSalvo(null);
  }, [slug]);

  const responder = useCallback(
    (id: string, alternativa: string) => {
      aplicar(comResposta(sessaoRef.current, id, alternativa));
    },
    [aplicar],
  );

  const alternarMarca = useCallback(
    (id: string) => {
      aplicar(comMarcaAlternada(sessaoRef.current, id));
    },
    [aplicar],
  );

  /** `Paleta.aoIrPara`: recebe um `position` absoluto, nao um indice. */
  const irPara = useCallback(
    (posicao: number) => {
      // Defesa contra `position` fora da janela carregada: o `Paleta` ja
      // desabilita esses botoes, mas chegar aqui com uma posicao inexistente
      // deixaria a tela sem questao nenhuma.
      if (!porPosicao.has(posicao)) return;
      if (posicao === sessaoRef.current.posicao) return;
      aplicar(comPosicao(sessaoRef.current, posicao));
    },
    [aplicar, porPosicao],
  );

  /**
   * "Finalizar prova" fica disponivel em qualquer questao, nao so na ultima.
   *
   * Nao ha motivo para obrigar o aluno a percorrer as 65 para chegar no botao: a
   * paleta ja permite voltar a qualquer uma, e quem quer deixar em branco esta
   * answeredindo errado ou pulando de proposito. A unica coisa que a confirmacao
   * protege e o esquecimento -- e por isso que ela so aparece quando sobrou
   * alguma questao sem resposta.
   */
  const [mostrarConfirmacao, setMostrarConfirmacao] = useState(false);
  const [pendentesFinalizar, setPendentesFinalizar] = useState<number[]>([]);

  const confirmarFinalizacao = useCallback(() => {
    if (finalizadoRef.current) return;

    const pendentes = posicoes.filter((p) => {
      const questao = porPosicao.get(p);
      return questao != null && sessaoRef.current.respostas[questao.id] == null;
    });

    // Nada em branco: finaliza direto. Um "tem certeza?" sobre uma prova
    // completa so atrasa o aluno.
    if (pendentes.length === 0) {
      void finalizar();
      return;
    }

    setPendentesFinalizar(pendentes.map(p => p + 1));
    setMostrarConfirmacao(true);
  }, [finalizar, posicoes, porPosicao]);

  const cancelarFinalizacao = useCallback(() => {
    setMostrarConfirmacao(false);
    setPendentesFinalizar([]);
  }, []);

  const confirmarFinalizacaoDireta = useCallback(() => {
    setMostrarConfirmacao(false);
    void finalizar();
    setPendentesFinalizar([]);
  }, [finalizar]);


  if (rota === 'local' && local === undefined) return <Loading />;
  if (!simulado) return (
    <Screen>
      <EmptyState mensagem="Simulado não encontrado." />
      <Button label="Ver simulados" onPress={() => router.replace('/simulados')} />
    </Screen>
  );
  const titulo = fase === 'inicio' ? 'Simulado' : fase === 'respondendo' ? 'Prática' : 'Revisão';

  return (
    <Screen key={fase}>
      <Stack.Screen options={{ title: titulo }} />

      {fase === 'inicio' ? (
        <PainelInicial
          simulado={simulado}
          total={total}
          carregadas={questoes.length}
          salvo={salvo}
          opcoesDuracao={opcoesDuracao}
          duracaoSelecionada={duracao ?? String(simulado.recommended_minutes ?? SEM_LIMITE)}
          aoEscolherDuracao={setDuracao}
          aoIniciar={() => iniciar(minutosEscolhidos == null ? null : minutosEscolhidos * 60_000)}
          aoContinuar={continuar}
          aoDescartar={() => void descartar()}
        />
      ) : fase === 'respondendo' ? (
        atual === null ? (
          <EmptyState mensagem="A questão salva não está entre as carregadas." />
        ) : (
          <>
            {/*
              `.exam-top` do legado: o progresso a esquerda, o relogio a
              direita. O `flexWrap` cobre o `@media (max-width: 600px)` do CSS,
              que empilha a coluna -- no RN nao existe media query, e sem o wrap
              o relogio de 27px espremeria o texto em tela de celular.
            */}
            <View style={s.provaTopo}>
              <Muted>{`${respondidas.size} de ${total} ${total === 1 ? 'respondida' : 'respondidas'}`}</Muted>
              <Cronometro restanteMs={restanteMs} />
            </View>

            <BarraTempo restanteMs={restanteMs} totalMs={sessao.limiteMs} />

            <Pergunta
              questao={atual}
              posicao={sessao.posicao}
              total={total}
              selecionada={sessao.respostas[atual.id] ?? undefined}
              marcada={marcadas.has(atual.id)}
              bloqueada={finalizado}
              onSelecionar={(key) => responder(atual.id, key)}
              onAlternarMarca={() => alternarMarca(atual.id)}
              podeAnterior={podeAnterior}
              onAnterior={() => irPara(posicoes[iAtual - 1])}
              podeProxima={podeProxima}
              onProxima={() => irPara(posicoes[iAtual + 1])}
              aoFinalizar={confirmarFinalizacao}
            />

            <Paleta
              questoes={questoes}
              total={total}
              indiceAtual={sessao.posicao}
              respondidas={respondidas}
              marcadas={marcadas}
              aoIrPara={irPara}
            />
          </>
        )
      ) : (
        <Revisao
          simulado={simulado}
          respostas={sessao.respostas}
          aoRecomecar={() => iniciar(sessaoRef.current.limiteMs)}
        />
      )}

      <ConfirmacaoModal
        visivel={mostrarConfirmacao}
        titulo={`${pendentesFinalizar.length === 1 ? "Falta" : "Faltam"} ${pendentesFinalizar.length} ${pendentesFinalizar.length === 1 ? 'questão' : 'questões'}`}
        mensagem={
          pendentesFinalizar.length === 0
            ? undefined
            : `Você ainda não respondeu: ${pendentesFinalizar.length > 12 ? `${pendentesFinalizar.slice(0, 12).join(', ')}…` : pendentesFinalizar.join(', ')}.\n\nElas não pontuam.`
        }
        textoCancelar="Continuar respondendo"
        textoConfirmar="Finalizar assim mesmo"
        varianteConfirmar="perigo"
        noCancelar={cancelarFinalizacao}
        noConfirmar={confirmarFinalizacaoDireta}
      />
    </Screen>
  );
}

// ---------------------------------------------------------------------------
// Painel inicial
// ---------------------------------------------------------------------------

/**
 * Configuracao da prova: o que e, quantas questoes, quanto tempo, e de onde
 * retomar.
 */
export function PainelInicial({
  simulado,
  total,
  carregadas,
  salvo,
  opcoesDuracao,
  duracaoSelecionada,
  aoEscolherDuracao,
  aoIniciar,
  aoContinuar,
  aoDescartar,
}: {
  simulado: PraticaSimulado;
  total: number;
  carregadas: number;
  salvo: ProgressoPratica | null;
  opcoesDuracao: { chave: string; rotulo: string }[];
  duracaoSelecionada: string;
  aoEscolherDuracao: (chave: string) => void;
  aoIniciar: () => void;
  aoContinuar: () => void;
  aoDescartar: () => void;
}) {
  const s = useEstilos();
  const respondidasSalvas = salvo ? Object.keys(salvo.respostas).length : 0;
  const marcadasSalvas = salvo ? salvo.marcadas.length : 0;
  // Aplicado na hora de renderizar, e nao o `restanteMs` do save: o tempo
  // continua correndo enquanto o painel esta aberto na tela.
  const restante = salvo ? recalcularRestante(salvo) : null;
  const esgotou = restante !== null && restante <= 0;

  return (
    <>
      <View>
        <Title>{simulado.title}</Title>
        <Row style={{ marginTop: space.sm }}>
          <Pill tone="primario">{simulado.exam_code}</Pill>
          {simulado.exam_name ? <Muted>{simulado.exam_name}</Muted> : null}
        </Row>
      </View>

      {/* `.panel` do legado: `surface`, borda de 1px, raio 14, sombra-sm. */}
      <View style={s.painel}>
        <Muted>{`${total} ${total === 1 ? 'questão' : 'questões'}`}</Muted>
        {simulado.recommended_minutes != null ? (
          <Muted>{`${simulado.recommended_minutes} min sugeridos para estudar`}</Muted>
        ) : null}
      </View>

      {/*
        A retomada vem antes da duracao: quem tem sessao salva quer voltar a
        responder, e escolher de novo quanto tempo tem e perda de tempo. O
        orcamento tambem ja esta gravado -- de outro modo a prova voltaria com
        outro tempo, e as respostas antigas valeriam como resposta de outra prova.

        A moldura e a do `.resume-banner` do legado (fundo `--warning-soft`,
        borda ambar translucida, raio 14): e a unica caixa da tela que pede
        atencao antes de comecar.
      */}
      {salvo ? (
        <View style={s.bannerSessao}>
          <View style={s.bannerSessaoTopo}>
            <Text style={s.bannerTitulo}>Sessão salva</Text>
            <Muted>
              {`${respondidasSalvas} de ${total} ${total === 1 ? 'respondida' : 'respondidas'}`}
              {marcadasSalvas > 0 ? ` · ${marcadasSalvas} marcadas para revisão` : ''}
            </Muted>
          </View>
          {restante === null ? (
            <Muted>Sem limite de tempo.</Muted>
          ) : esgotou ? (
            <Muted>O tempo desta sessão já acabou. Retomar abre a revisão.</Muted>
          ) : (
            <>
              <BarraTempo restanteMs={restante} totalMs={salvo.limiteMs} />
              <Muted>{`Restante: ${formatarRelogio(restante)} de ${formatarRelogio(salvo.limiteMs)}`}</Muted>
            </>
          )}
          <Row>
            <Button label="Continuar de onde parei" onPress={aoContinuar} />
            <Button label="Descartar progresso" onPress={aoDescartar} variant="secundario" />
          </Row>
        </View>
      ) : null}

      {/* `.setup-panel` do legado: o mesmo painel, com `padding: 18px 22px`. */}
      <View style={s.painelConfig}>
        <View style={{ gap: space.xs }}>
          <Muted>Duração</Muted>
          <Chips
            opcoes={opcoesDuracao}
            selecionado={duracaoSelecionada}
            // `Chips` devolve `null` quando o aluno toca no chip JA ativo, com a
            // intencao de "desfazer o filtro". Aqui nao ha filtro para desfazer e
            // "sem limite" nao tem um estado desligado, entao o toque e ignorado.
            aoSelecionar={(chave) => {
              if (chave != null) aoEscolherDuracao(chave);
            }}
          />
        </View>
        {!salvo && <Button label="Iniciar" onPress={aoIniciar} />}
        {salvo ? (
          <Button
            label="Começar de novo, descartando a sessão salva"
            onPress={aoIniciar}
            variant="secundario"
          />
        ) : null}
      </View>


      <Notice titulo="Correção automática">
        Ao finalizar ou esgotar o tempo, confira o gabarito e as explicações.
        Questões em branco não pontuam. O resultado é para estudo.
      </Notice>
    </>
  );
}

// ---------------------------------------------------------------------------
// Prova
// ---------------------------------------------------------------------------

/**
 * O relogio do cabecalho da prova: o `.timer` do legado, medida por medida.
 *
 * E a unica peuca grande da tela, e o que faz a prova parecer a da base: uma
 * fonte monoespacada de 27px em 800 sobre `--primary-soft`, com borda no anel do
 * acento, raio 12 e `--shadow-sm`. Nos ultimos 60s entra o `.timer.warn`, que
 * troca tudo para `--danger-soft` -- no legado isso vinha acompanhado de um
 * `pulse` de CSS que nao existe em RN.
 *
 * Some quando `restanteMs` e `null`: prova sem limite nao tem relogio, e um
 * `--:--` parado seria mentira visual. Depois de finalizar ele continua
 * aparecendo em `00:00`, que e o que o `restanteDe` clampa -- e a leitura certa
 * de "acabou".
 */
export function Cronometro({ restanteMs }: { restanteMs: number | null }) {
  const s = useEstilos();
  if (restanteMs == null) return null;

  const urgente = restanteMs <= AVISO_MS;

  return (
    <View
      style={[s.cronometro, urgente && s.cronometroAviso]}
      accessibilityRole="timer"
      accessibilityLabel={`Tempo restante: ${formatarRelogio(restanteMs)}`}
    >
      <Text style={[s.cronometroTexto, urgente && s.cronometroTextoAviso]}>
        {formatarRelogio(restanteMs)}
      </Text>
    </View>
  );
}

export function Pergunta({
  questao,
  posicao,
  total,
  selecionada,
  marcada,
  bloqueada,
  onSelecionar,
  onAlternarMarca,
  podeAnterior,
  onAnterior,
  podeProxima,
  onProxima,
  aoFinalizar,
}: {
  questao: PraticaQuestao;
  posicao: number;
  total: number;
  selecionada: string | undefined;
  marcada: boolean;
  bloqueada: boolean;
  onSelecionar: (alternativa: string) => void;
  onAlternarMarca: () => void;
  podeAnterior: boolean;
  onAnterior: () => void;
  podeProxima: boolean;
  onProxima: () => void;
  aoFinalizar: () => void;
}) {
  const s = useEstilos();
  // `area_label` e o rotulo legivel e vem preenchido; `area_code` vem nulo na
  // pratica. A queda para `area_code` e por precaution, caso um simulado
  // ingerido por outra via traga so o codigo.
  const area = questao.area_label ?? questao.area_code;

  return (
    <>
      {/* `.question-area` do legado: a questao mora numa caixa, e nao solta no
          fundo da tela. O `gap` de 12px e o que separa enunciado, alternativas
          e marca. */}
      <View style={s.questaoArea}>
        <View>
          <Row>
            <Pill tone="primario">{`${posicao + 1} / ${total}`}</Pill>
            {area ? <Text style={s.dominio}>{area}</Text> : null}
            {marcada ? <Pill tone="atencao">Marcada</Pill> : null}
          </Row>
          <BarraDeProgresso valor={posicao + 1} total={total} />
        </View>

        <Body>{questao.text}</Body>

        {selecionada ? null : <Muted>Você ainda não respondeu esta questão.</Muted>}

        <View style={s.opcoes}>
          {questao.options.map((opcao) => (
            <Opcao
              key={opcao.key}
              alternativa={opcao.key}
              texto={opcao.text}
              selecionada={selecionada === opcao.key}
              bloqueada={bloqueada}
              onPress={() => onSelecionar(opcao.key)}
            />
          ))}
        </View>

        {/*
          "Marcar" fica junto das alternativas, e nao no rodape de navegacao,
          porque e uma anotacao da QUESTAO -- e a paleta usa o mesmo id. Um botao
          ao lado de "Proxima" pareceria valer para a proxima questao.
        */}
        <BotaoMarca
          rotulo={marcada ? 'Desmarcar para revisão' : 'Marcar para revisão'}
          ativo={marcada}
          tom="marca"
          onPress={onAlternarMarca}
        />
      </View>

      <Row>
          <Button
            label="Anterior"
            onPress={onAnterior}
            variant="secundario"
            disabled={!podeAnterior}
          />
          {/*
            Avancar nunca e bloqueado por falta de resposta: com 65 questoes e a
            paleta para voltar, obrigar a responder e atrito sem ganho -- quem
            pula de proposito tem como voltar. O aviso "voce ainda nao
            respondeu" e o que cobre o esquecimento.
          */}
          {podeProxima ? <Button label="Próxima" onPress={onProxima} /> : null}
        </Row>

        {/*
          Fica numa linha propria, e nao na navegacao, por dois motivos: e uma
          acao que encerra a prova -- nao um passo para a proxima questao -- e
          precisa ficar visivel nas 65 posicoes, nao so na ultima. `bloqueada`
          evita o toque depois do envio, em que a prova ja foi corrigida.
        */}
        <Button
          label="Finalizar prova"
          onPress={aoFinalizar}
          variant="secundario"
          disabled={bloqueada}
          accessibilityHint="Encerra a prova e abre a revisão. Perguntas em branco não pontuam."
        />
      </>
    );
}

/**
 * Alternativa da questao: o `.option` do legado.
 *
 * A peca mais caracteristica da base esta no estado selecionado: borda no
 * `--primary`, fundo no `--primary-soft` e um anel de 3px em `--primary-ring`
 * por fora (`box-shadow: 0 0 0 3px`). O anel e o que faz a alternativa escolhida
 * ser reconhecida de longe -- no react-native e um `boxShadow` sem deslocamento,
 * porque `spread` de verdade so existe no web.
 *
 * A letra vai num quadrado proprio: o legado so a pintava de `--primary-strong`,
 * e o texto do quadrado precisa inverter (`onPrimary`) quando ele e preenchido,
 * senao o verde do acento sobre verde do acento fica ilegivel no escuro.
 */
function Opcao({
  alternativa,
  texto,
  selecionada,
  bloqueada,
  onPress,
}: {
  alternativa: string;
  texto: string;
  selecionada: boolean;
  bloqueada: boolean;
  onPress: () => void;
}) {
  const s = useEstilos();

  return (
    <Pressable
      onPress={onPress}
      disabled={bloqueada}
      accessibilityRole="radio"
      // `checked`, e nao `selected`: o papel ARIA e `radio`, e quem responde e
      // `aria-checked`. Vale no nativo; no web o react-native-web descarta
      // `accessibilityState` inteiro, e quem anuncia a selecao la e o ",
      // selecionada" do rotulo abaixo.
      accessibilityState={{ checked: selecionada, disabled: bloqueada }}
      accessibilityLabel={`${alternativa}. ${texto}${selecionada ? ', selecionada' : ''}`}
      style={({ pressed, hovered }: EstadoPressable) => [
        s.opcao,
        selecionada && s.opcaoSelecionada,
        bloqueada && s.opcaoBloqueada,
        pressed && !bloqueada && !selecionada ? s.opcaoPressionada : null,
        hovered && !selecionada && !bloqueada ? s.opcaoHover : null,
      ]}
    >
      <View style={[s.letra, selecionada && s.letraSelecionada]}>
        <Text style={[s.letraTexto, selecionada && s.letraTextoSelecionada]}>{alternativa}</Text>
      </View>
      <Body>{texto}</Body>
    </Pressable>
  );
}

// ---------------------------------------------------------------------------
// Revisao
// ---------------------------------------------------------------------------


const resultados = {
  correta: { cor: '#047857', nome: 'Correta' },
  incorreta: { cor: '#b91c1c', nome: 'Incorreta' },
  branca: { cor: '#626b77', nome: 'Em branco' },
};

function Revisao({ simulado, respostas, aoRecomecar }: {
  simulado: PraticaSimulado;
  respostas: Sessao['respostas'];
  aoRecomecar: () => void;
}) {
  const router = useRouter();
  const cores = useCores();
  const [filtro, setFiltro] = useState('todas');
  const questoes = simulado.questions;
  const [aviso, setAviso] = useState('');
  async function exportar() {
    setAviso('');
    try {
      const json = JSON.stringify(relatorio(simulado, respostas), null, 2);
      if (Platform.OS !== 'web') {
        if (!await setStringAsync(json)) throw new Error();
        setAviso('Resultado copiado para a área de transferência.');
        return;
      }
      const url = URL.createObjectURL(new Blob([json], { type: 'application/json;charset=utf-8' }));
      const link = document.createElement('a');
      try {
        link.href = url;
        link.download = `simulab-${simulado.exam_code.replace(/[^a-z0-9_-]/gi, '-')}-${Date.now()}.json`;
        document.body.appendChild(link);
        link.click();
      } finally {
        link.remove();
        setTimeout(() => URL.revokeObjectURL(url), 30000);
      }
    } catch {
      setAviso('Não foi possível exportar o resultado. Tente novamente.');
    }
  }
  const [indice, setIndice] = useState(0);
  const inicioQuestao = useRef<View>(null);
  function irPara(destino: number) {
    setIndice(destino);
    if (Platform.OS === 'web') {
      requestAnimationFrame(() => {
        const elemento = inicioQuestao.current as unknown as HTMLElement | null;
        elemento?.scrollIntoView({ block: 'start' });
      });
    }
  }
  const { acertos, erros, brancas, dominios } = corrigir(questoes, respostas);
  const lista = questoes.filter(q => {
    if (filtro === 'acertos') return respostas[q.id] === q.correctAnswer;
    if (filtro === 'brancas') return !respostas[q.id];
    if (filtro === 'erros') return respostas[q.id] && respostas[q.id] !== q.correctAnswer;
    return true;
  });
  const atual = lista[indice];
  const escolha = atual && respostas[atual.id];
  const percentual = (100 * acertos / questoes.length).toLocaleString('pt-BR', { maximumFractionDigits: 1 });
  return (
    <>
      <Title>{percentual}% de acerto · {acertos}/{questoes.length}</Title>
      <Body>{erros} {erros === 1 ? "incorreta" : "incorretas"} · {brancas} em branco</Body>
      <Button variant="secundario" onPress={exportar}
        label={Platform.OS === 'web' ? 'Baixar resultado em JSON' : 'Copiar resultado em JSON'} />
      <Muted>Compartilhe o JSON com uma IA para identificar o que revisar. Ele inclui todas as questões, suas respostas e o gabarito comentado. Nada é enviado automaticamente.</Muted>
      {!!aviso && <Text accessibilityLiveRegion="polite" style={{ color: cores.text }}>{aviso}</Text>}
      <Subtitle>Desempenho por domínio</Subtitle>
      {[...dominios].map(([nome, grupo]) => (
        <BarraDominio key={nome} rotulo={nome} {...grupo} />
      ))}
      <Divider />
      <Subtitle>Revisão comentada</Subtitle>
      <Chips selecionado={filtro} aoSelecionar={valor => {
        setFiltro(valor ?? 'todas');
        setIndice(0);
      }} opcoes={[
        { chave: 'todas', rotulo: 'Todas' },
        { chave: 'acertos', rotulo: 'Corretas' },
        { chave: 'erros', rotulo: 'Incorretas' },
        { chave: 'brancas', rotulo: 'Em branco' },
      ]} />
      {atual && (
        <>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 14 }}>
            {Object.values(resultados).map(({ cor, nome }) => (
              <View key={nome} style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <View style={{ backgroundColor: cor, width: 12, height: 12, borderRadius: 3 }} />
                <Muted>{nome}</Muted>
              </View>
            ))}
          </View>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 5 }}>
            {lista.map((q, i) => {
              const resposta = respostas[q.id];
              const resultado = !resposta ? resultados.branca
                : resposta === q.correctAnswer ? resultados.correta : resultados.incorreta;
              const numero = q.position + 1;
              return (
                <Pressable key={q.id} accessibilityRole="button"
                  accessibilityLabel={`Questão ${numero}, ${resultado.nome}`}
                  accessibilityState={{ selected: i === indice }}
                  onPress={() => irPara(i)}
                  style={({ pressed, hovered }: EstadoPressable) => ({
                    minWidth: 44, height: 44, padding: 2, borderWidth: 2, borderRadius: 9,
                    borderColor: i === indice ? cores.text : hovered ? cores.textMuted : 'transparent',
                    opacity: pressed ? 0.75 : 1,
                  })}>
                  <View style={{ backgroundColor: resultado.cor, flex: 1, borderRadius: 5,
                    alignItems: 'center', justifyContent: 'center', paddingHorizontal: 4 }}>
                    <Text style={{ color: '#fff', fontWeight: '700', fontSize: 14 }}>{numero}</Text>
                  </View>
                </Pressable>
              );
            })}
          </View>
        </>
      )}
      <View ref={inicioQuestao} />
      {atual ? (
        <Card>
          <Muted>Questão {atual.position + 1} · {atual.area_label}</Muted>
          <Body>{atual.text}</Body>
          {atual.options.map(o => {
            const correta = o.key === atual.correctAnswer;
            const marcada = o.key === escolha;
            const indicador = correta
              ? (marcada ? 'Você acertou' : 'Correta')
              : (marcada ? 'Sua resposta' : null);
            const sucesso = cores.nome === 'claro' ? cores.primaryStrong : cores.success;
            const erro = cores.nome === 'claro' ? cores.dangerStrong : cores.danger;
            const cor = correta ? sucesso : erro;
            return (
              <View key={o.key} style={{
                flexDirection: 'row', alignItems: 'center', gap: 10, padding: 10,
                borderRadius: 8, borderLeftWidth: 3, borderLeftColor: indicador ? cor : cores.border,
                backgroundColor: correta ? cores.successSurface : marcada ? cores.dangerSurface : 'transparent',
              }}>
                <View style={{ flex: 1, minWidth: 0 }}>
                  <Body>{o.key}. {o.text}</Body>
                </View>
                {indicador && (
                  <Text accessibilityLabel={correta ? indicador : 'Sua resposta, incorreta'}
                    style={{ color: cor, fontWeight: '700', fontSize: 14, lineHeight: 19,
                      maxWidth: '40%', textAlign: 'right' }}>
                    {correta ? '✓' : '✕'} {indicador}
                  </Text>
                )}
              </View>
            );
          })}
          {!escolha && <Muted>Você deixou esta questão em branco.</Muted>}
          <Divider />
          <Subtitle>Explicação</Subtitle>
          <Body>{atual.explanation}</Body>
          <Muted>{indice + 1} de {lista.length} nesta revisão</Muted>
          <Row>
            <Button label="Anterior" disabled={!indice} onPress={() => irPara(indice - 1)} variant="secundario" />
            <Button label="Próxima" disabled={indice + 1 === lista.length} onPress={() => irPara(indice + 1)} />
          </Row>
        </Card>
      ) : <Muted>Nenhuma questão neste filtro.</Muted>}
      <Button label="Refazer simulado" onPress={aoRecomecar} />
      <Button label="Voltar ao catálogo" variant="secundario" onPress={() => router.replace('/simulados')} />
    </>
  );
}

type TomMarca = 'acerto' | 'erro' | 'marca';

/**
 * Botao de marcacao: "Acertei"/"Errei" na revisao, "Marcar para revisao" na
 * questao.
 *
 * Ativo, o botao toma a faixa do seu tom (verde, vermelho, ambar) no fundo E no
 * rotulo, como os `.pill` do legado -- o texto sozinho ficaria igual ao dos
 * botoes inativos, e o aluno nao saberia o que ja marcou.
 */
function BotaoMarca({
  rotulo,
  ativo,
  tom,
  onPress,
}: {
  rotulo: string;
  ativo: boolean;
  tom: TomMarca;
  onPress: () => void;
}) {
  const s = useEstilos();

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected: ativo }}
      accessibilityLabel={`${rotulo}${ativo ? ', marcado' : ''}`}
      style={({ pressed, hovered }: EstadoPressable) => [
        s.marca,
        ativo && tom === 'acerto' ? s.marcaCerto : null,
        ativo && tom === 'erro' ? s.marcaErrado : null,
        ativo && tom === 'marca' ? s.marcaAviso : null,
        pressed && !ativo ? s.marcaPressionada : null,
        hovered && !ativo ? s.marcaHover : null,
      ]}
    >
      <Text
        style={[
          s.marcaTexto,
          ativo && tom === 'acerto' ? s.marcaTextoCerto : null,
          ativo && tom === 'erro' ? s.marcaTextoErrado : null,
          ativo && tom === 'marca' ? s.marcaTextoAviso : null,
        ]}
      >
        {rotulo}
      </Text>
    </Pressable>
  );
}

/**
 * Onde o aluno esta da prova inteira.
 *
 * Nao existe no CSS da base -- ali o progresso e um texto (`#progress`) e a
 * unica barra e o `.timebar`. Aqui a posicao e a barra que responde, entao ela
 * fica com o trilho no `--border` e o preenchimento no acento solido: e
 * indicador de onde voce esta, nao de quanto tempo resta, e repetir o gradiente
 * da `BarraTempo` na mesma tela seria ruido.
 */
function BarraDeProgresso({ valor, total }: { valor: number; total: number }) {
  const s = useEstilos();
  const fracao = total > 0 ? Math.min(1, valor / total) : 0;

  return (
    <View
      style={s.barraFundo}
      accessibilityRole="progressbar"
      accessibilityLabel={`Questão ${valor} de ${total}`}
      accessibilityValue={{ min: 0, max: 100, now: Math.round(fracao * 100) }}
    >
      <View style={[s.barra, { width: `${Math.round(fracao * 100)}%` }]} />
    </View>
  );
}

// ---------------------------------------------------------------------------
// Logica pura, fora do React
// ---------------------------------------------------------------------------

/**
 * `deadline` absoluto a partir do que RESTAVA.
 *
 * E o passo que faz o cronometro retomar em vez de resetar: `recalcularRestante`
 * devolve os ms que ainda sobravam no ultimo save, e aqui eles viram de novo um
 * instante absoluto. `null` atravessa -- sem limite nao existe deadline.
 */
export function reconstituirDeadline(restanteMs: number | null, agoraMs: number): number | null {
  return restanteMs == null ? null : agoraMs + restanteMs;
}

/**
 * Quanto falta do deadline. Nunca negativo: um contador negativo e o sintoma de
 * "acabou o tempo", e o estado disso e a finalizacao, nao um numero abaixo de
 * zero na tela.
 */
export function restanteDe(deadlineMs: number | null, agoraMs: number): number | null {
  return deadlineMs == null ? null : Math.max(0, deadlineMs - agoraMs);
}

/**
 * Prova nova: nada respondido, nada marcada, na posicao 0, e o orcamento
 * convertido em deadline a partir de agora.
 */
export function sessaoIniciada(limiteMs: number | null, agoraMs: number): Sessao {
  return {
    ...SESSAO_VAZIA,
    limiteMs,
    deadlineMs: reconstituirDeadline(limiteMs, agoraMs),
  };
}

/**
 * Prova retomada do armazenamento.
 *
 * `recalcularRestante` e quem desconta o tempo que passou com o app fechado: o
 * registro guarda "quanto restava" e o instante do save, nunca um deadline
 * absoluto. Reconstituir o deadline com `Date.now() + sobra` faz o cronometro
 * continuar de onde parou -- se usassemos `limiteMs` aqui, fechar o app por duas
 * horas devolveria o orcamento inteiro de novo e a prova viraria infinita.
 *
 * A avaliacao nao volta: ela pertence a revisao, e um registro de prova em
 * andamento nunca a carregou.
 */
export function sessaoRetomada(
  salvo: ProgressoPratica,
  agoraMs: number,
  carregadas: readonly number[],
): Sessao {
  return {
    posicao: posicaoCarregada(salvo.indice, 0, carregadas),
    respostas: { ...salvo.respostas },
    marcadas: [...salvo.marcadas],
    limiteMs: salvo.limiteMs,
    deadlineMs: reconstituirDeadline(recalcularRestante(salvo), agoraMs),
  };
}

/** Responder, chaveado por `id` -- nunca por indice, que muda ao carregar mais. */
export function comResposta(sessao: Sessao, id: string, alternativa: string): Sessao {
  return { ...sessao, respostas: { ...sessao.respostas, [id]: alternativa } };
}

/** Marcar/desmarcar para revisao. Idempotente nos dois sentidos. */
export function comMarcaAlternada(sessao: Sessao, id: string): Sessao {
  const marcadas = sessao.marcadas.includes(id)
    ? sessao.marcadas.filter((m) => m !== id)
    : [...sessao.marcadas, id];
  return { ...sessao, marcadas };
}

/** Navegar: `posicao` e um `position` absoluto vindo do `Paleta`. */
export function comPosicao(sessao: Sessao, posicao: number): Sessao {
  return { ...sessao, posicao };
}

/**
 * Onde abrir uma sessao retomada.
 *
 * `indice` salvo e um `position`, e a lista recem-carregada cobre a prova inteira.
 * Um registro antigo (ou de um simulado que encolheu) pode apontar uma posicao
 * que nao veio: nesse caso cai na maior carregada abaixo dela, e nao na 0 --
 * voltar para o comeco perderia o contexto de quem estava no meio.
 */
export function posicaoCarregada(
  indice: number,
  padrao: number,
  carregadas: readonly number[],
): number {
  if (!Number.isFinite(indice) || indice < 0) return padrao;
  if (carregadas.includes(indice)) return indice;
  const abaixo = carregadas.filter((p) => p < indice);
  return abaixo.length > 0 ? abaixo[abaixo.length - 1] : padrao;
}

/**
 * `ms` -> `mm:ss`, ou `h:mm:ss` acima de uma hora, arredondando para cima.
 *
 * Mesma conta do legado e do `formatarRelogio` privado do `BarraTempo` -- o
 * `Math.ceil` e o que evita mostrar 00:00 com meio segundo de vida ainda.
 * Fica duplicada porque o primitivo nao exporta a funcao e o painel inicial
 * precisa do numero em texto; exportar daria mexer num arquivo fora do escopo
 * desta tarefa.
 */
export function formatarRelogio(ms: number | null): string {
  if (ms == null) return '--:--';
  if (ms <= 0) return '00:00';
  const segundos = Math.ceil(ms / 1000);
  const h = Math.floor(segundos / 3600);
  const m = Math.floor((segundos % 3600) / 60);
  const s = segundos % 60;
  const dois = (n: number) => String(n).padStart(2, '0');
  return h > 0 ? `${h}:${dois(m)}:${dois(s)}` : `${dois(m)}:${dois(s)}`;
}

/** `hasOwn` que nao depende de `Object.hasOwn` (Hermes e browsers antigos). */
function possui(registro: object, chave: string): boolean {
  return Object.prototype.hasOwnProperty.call(registro, chave);
}

// ---------------------------------------------------------------------------
// Estilos
// ---------------------------------------------------------------------------

/**
 * `--primary-ring`.
 *
 * O CSS usa 0.32 no claro e 0.40 no escuro. Aqui sai um alfa unico derivado de
 * `primary`, como em `primitives.tsx`: 0.08 de alfa nao muda a leitura de um
 * contorno, e o codigo fica com uma fonte so.
 */
function anel(cores: Tema): string {
  return rgba(cores.primary, 0.32);
}

/**
 * `box-shadow: 0 0 0 Npx var(--primary-ring)` -- o anel de selecao.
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
 * Folha de estilos da tela, montada a partir da paleta ativa.
 *
 * Uma funcao, e nao um `StyleSheet.create` de modulo: `StyleSheet.create`
 * estatico e avaliado no import e congelaria a cor do primeiro tema carregado,
 * que e exatamente o bug que esta tela tinha. A paleta e a entrada, e nao o
 * inverso.
 *
 * As medidas sao de `public/styles.css`: raio 14 do `--radius`, o `.panel` de
 * 22px, o `.question-area` de 24px, o `.option` de `13px 16px`, o `.timer` de
 * 27px em 800 sobre `--primary-soft`.
 */
function criarEstilos(cores: Tema) {
  const sombraCard = sombra(cores.sombraSm, 1);

  return StyleSheet.create({
    // Molduras: `.panel`, `.setup-panel`, `.question-area`, `.resume-banner`.
    // Todas as quatro na base sao `surface` + borda de 1px + raio 14 +
    // `--shadow-sm`; o que muda entre elas e o padding.
    painel: {
      backgroundColor: cores.surface,
      borderRadius: radius.lg,
      borderWidth: 1,
      borderColor: cores.border,
      padding: 22,
      gap: space.sm,
      ...sombraCard,
    },
    painelConfig: {
      backgroundColor: cores.surface,
      borderRadius: radius.lg,
      borderWidth: 1,
      borderColor: cores.border,
      paddingVertical: 18,
      paddingHorizontal: 22,
      gap: space.lg,
      ...sombraCard,
    },
    questaoArea: {
      backgroundColor: cores.surface,
      borderRadius: radius.lg,
      borderWidth: 1,
      borderColor: cores.border,
      padding: 24,
      gap: space.md,
      ...sombraCard,
    },
    bannerSessao: {
      backgroundColor: cores.warningSurface,
      borderRadius: radius.lg,
      borderWidth: 1,
      borderColor: rgba(cores.warning, 0.5),
      paddingVertical: 14,
      paddingHorizontal: 18,
      gap: space.md,
    },
    bannerSessaoTopo: { gap: space.xs },
    bannerTitulo: { color: cores.text, fontSize: font.size.sm, fontWeight: '700' },

    // `.exam-top`: progresso a esquerda, relogio a direita. O `flexWrap` e o
    // equivalente do `@media (max-width: 600px)` do legado, que empilha a coluna.
    provaTopo: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      gap: space.md,
    },

    // `.timer`: monoespacada de 27px em 800 sobre `--primary-soft`, borda no
    // anel, raio 12, `padding: 9px 18px`, `--shadow-sm` e `letter-spacing: 1px`.
    cronometro: {
      borderRadius: radius.md,
      borderWidth: 1,
      borderColor: anel(cores),
      backgroundColor: cores.primarySuave,
      paddingVertical: 9,
      paddingHorizontal: 18,
      ...sombraCard,
    },
    // `.timer.warn`: `--danger` sobre `--danger-soft` com a borda a 0.4. No
    // legado vinha com um `pulse` de CSS; aqui a cor sozinha carrega o aviso.
    cronometroAviso: {
      borderColor: rgba(cores.danger, 0.4),
      backgroundColor: cores.dangerSurface,
    },
    cronometroTexto: {
      color: cores.primaryStrong,
      fontFamily: MONOESPACADA,
      fontSize: font.size.xxl,
      fontWeight: '800',
      letterSpacing: 1,
      lineHeight: 34,
    },
    cronometroTextoAviso: { color: cores.danger },

    // `.q-domain`: rotulo do dominio em maiuscula no acento, 12px/700.
    dominio: {
      color: cores.primaryStrong,
      fontSize: font.size.xs,
      fontWeight: '700',
      letterSpacing: 0.8,
      textTransform: 'uppercase',
    },

    // `.q-options`: coluna com `gap: 11px`.
    opcoes: { gap: 11 },

    // `.option`: raio 12, `padding: 13px 16px`, 15px, borda de 1px.
    opcao: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: space.md,
      paddingVertical: 13,
      paddingHorizontal: 16,
      borderRadius: radius.md,
      borderWidth: 1,
      borderColor: cores.border,
      backgroundColor: cores.surface,
    },
    // `.option.selected`: borda no `--primary`, fundo no `--primary-soft` e o
    // anel de 3px -- a marca mais caracteristica da base nesta tela.
    opcaoSelecionada: {
      borderColor: cores.primary,
      backgroundColor: cores.primarySuave,
      ...contorno(cores, 3),
    },
    // `.option:hover` muda borda e fundo, mas nunca o anel: a selecao e estado,
    // nao passagem do mouse.
    opcaoHover: { borderColor: cores.primary, backgroundColor: cores.surfaceAlt },
    opcaoPressionada: { backgroundColor: cores.surfaceAlt },
    opcaoBloqueada: { opacity: 0.6 },

    // A letra da alternativa. No legado o `.opt-key` era so o texto em 800 no
    // `--primary-strong`; o quadrado preenchido e desta tela, e por isso que o
    // texto precisa inverter com `onPrimary` quando o quadrado e preenchido.
    letra: {
      width: 28,
      height: 28,
      borderRadius: radius.sm,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 1,
      borderColor: cores.border,
      backgroundColor: cores.surfaceAlt,
    },
    letraSelecionada: { borderColor: cores.primary, backgroundColor: cores.primary },
    letraTexto: { color: cores.primaryStrong, fontSize: font.size.sm, fontWeight: '800' },
    letraTextoSelecionada: { color: cores.onPrimary },

    // Marcacao ("Marcar para revisao", "Acertei", "Errei"). Ativo, toma a faixa
    // do seu tom no fundo, na borda e no rotulo.
    marca: {
      alignSelf: 'flex-start',
      paddingHorizontal: space.lg,
      paddingVertical: space.sm,
      borderRadius: radius.md,
      borderWidth: 1,
      borderColor: cores.border,
      backgroundColor: cores.surface,
    },
    marcaCerto: { borderColor: cores.success, backgroundColor: cores.successSurface },
    marcaErrado: { borderColor: cores.danger, backgroundColor: cores.dangerSurface },
    marcaAviso: { borderColor: cores.warning, backgroundColor: cores.warningSurface },
    marcaPressionada: { backgroundColor: cores.surfaceAlt },
    marcaHover: { borderColor: cores.primary },
    marcaTexto: { color: cores.text, fontSize: font.size.md, fontWeight: '600' },
    marcaTextoCerto: { color: cores.success },
    marcaTextoErrado: { color: cores.danger },
    marcaTextoAviso: { color: cores.warning },

    // Onde o aluno esta na prova. Trilho no `--border` (o do `.timebar`) e
    // preenchimento no acento solido.
    barraFundo: {
      height: 4,
      borderRadius: 2,
      backgroundColor: cores.border,
      overflow: 'hidden',
      marginTop: space.sm,
    },
    barra: { height: 4, borderRadius: 2, backgroundColor: cores.primary },
  });
}

type Estilos = ReturnType<typeof criarEstilos>;

/**
 * Cache de folhas por paleta.
 *
 * O provider memoiza a `Tema`, entao a referencia so muda quando o tema muda --
 * o cache tem no maximo duas entradas (claro e escuro) e as quatro alternativas
 * de uma questao, os botoes de marcacao e a barra de progresso compartilham a
 * mesma folha em vez de cada instancia criar a sua.
 */
const folhasPorTema = new Map<Tema, Estilos>();

/**
 * Estilos do componente, dependentes do tema ativo.
 *
 * `Opcao`, `BotaoMarca` e `BarraDeProgresso` chamam este hook diretamente em vez
 * de receber `cores` por prop: sao componentes de folha, e props de cor
 * atravessariam tres niveis da arvore para save a mesma folha de estilos.
 */
function useEstilos(): Estilos {
  const cores = useCores();
  return useMemo(() => {
    const jaExiste = folhasPorTema.get(cores);
    if (jaExiste) return jaExiste;
    const criada = criarEstilos(cores);
    folhasPorTema.set(cores, criada);
    return criada;
  }, [cores]);
}
export function generateStaticParams() {
  return [{ slug: 'local' }, ...provas.map(({ slug }) => ({ slug }))];
}
