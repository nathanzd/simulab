import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  FadeIn,
  FadeInDown,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

import {
  BarraTempo,
  Body,
  Button,
  Card,
  Muted,

  Pill,
  Row,
  type EstadoPressable,
} from '@/components/primitives';
import type { PraticaQuestao } from '@/lib/catalogo';
import { font, radius, rgba, space, type Tema } from '@/theme/tokens';
import { sombra, useCores } from '@/theme/tema';

type QuestaoDemo = Omit<PraticaQuestao, "correctAnswer" | "explanation"> & {
  correta: string;
  justificativa: string;
};

/** Gabarito: o `key` da alternativa certa. */
const CORRETA = 'correta';
const JUSTIFICATIVA = 'justificativa';

/**
 * As tres questoes.
 *
 * Escopo: AWS Cloud Practitioner (CLF-C02), que e a porta de entrada que o
 * proprio catalogo usa. Enunciados curtos de proposito -- o objetivo e o
 * ritmo, e um paragrafo de enunciado atrasa a sensacao de "e so isso".
 *
 * Nenhuma delas reproduz pergunta de prova real da AWS. O conteudo do app e
 * curado e o gabarito e auditado, mas copiar item de prova oficial e risco
 * juridico (ver `PLANO_SAAS.md`, "Geracao de questoes por IA"). Estas sao
 * escritas para o demo.
 */
const QUESTOES: QuestaoDemo[] = [
  {
    id: 'demo-1',
    position: 1,
    area_code: '1',
    area_label: 'Domain 1: Cloud Fundamentals',
    type: 'multipla_escolha',
    text: 'Uma empresa quer mover um banco de dados para a nuvem sem mudar o código da aplicação. Qual serviço atende a esse caso?',
    options: [
      { key: 'a', text: 'Amazon RDS' },
      { key: 'b', text: 'Amazon S3' },
      { key: 'c', text: 'AWS Lambda' },
      { key: 'd', text: 'Amazon CloudFront' },
    ],
    [CORRETA]: 'a',
    [JUSTIFICATIVA]:
      'RDS é um banco gerenciado: a aplicação continua conectando por porta 5432/3306 e o código não muda. S3 é armazenamento de objetos, Lambda é execução sob demanda e CloudFront é CDN.',
  },
  {
    id: 'demo-2',
    position: 2,
    area_code: '2',
    area_label: 'Domain 2: Security and Compliance',
    type: 'multipla_escolha',
    text: 'Qual serviço é o certo para dar acesso temporário a alguém da equipe sem criar uma conta permanente no IAM?',
    options: [
      { key: 'a', text: 'IAM Role com AWS STS' },
      { key: 'b', text: 'Chave de API no API Gateway' },
      { key: 'c', text: 'Security group' },
      { key: 'd', text: 'Bucket policy pública' },
    ],
    [CORRETA]: 'a',
    [JUSTIFICATIVA]:
      'STS emite credenciais temporárias para uma role, com validade curta. Security group controla rede, e policy pública no bucket é justamente o oposto do que se quer.',
  },
  {
    id: 'demo-3',
    position: 3,
    area_code: '1',
    area_label: 'Domain 1: Cloud Fundamentals',
    type: 'multipla_escolha',
    text: 'Uma aplicação web precisa ficar disponível mesmo se uma zona de disponibilidade falhar. O que torna isso possível?',
    options: [
      { key: 'a', text: 'Auto Scaling em múltiplas AZs' },
      { key: 'b', text: 'Aumentar o tamanho da instância' },
      { key: 'c', text: 'Habilitar Amazon S3 versioning' },
      { key: 'd', text: 'Usar uma AMI mais recente' },
    ],
    [CORRETA]: 'a',
    [JUSTIFICATIVA]:
      'Alta disponibilidade vem de distribuir instâncias em mais de uma AZ. Uma instância maior continua sendo um ponto único de falha, e versionamento no S3 protege dados, não a aplicação.',
  },
];

/** Tempo do cronometro. Curto de proposito: o demo nao e uma prova. */
const ORCAMENTO_MS = 3 * 60 * 1000;

type Fase = 'respondendo' | 'revisao';

/** Como a alternativa se destaca depois que o gabarito aparece. */
type Tom = 'certo' | 'errado' | 'neutro';

/**
 * Cor de uma alternativa na revisao, resolvida POR ALTERNATIVA.
 *
 * Os tres parametros sao necessarios e cada um resolve um caso distinto:
 *
 * - `alternativa === correta` e verde sempre, mesmo sem escolha. E o que
 *   entrega o gabarito: numa revisao, a pessoa precisa ver qual era a resposta,
 *   e nao apenas que a dela estava errada.
 * - `alternativa === escolhida` marca a linha que ela marcou.
 * - As demais ficam neutras. Marcar tudo de vermelho -- que e o que acontece se
 *   o tom for calculado uma vez a partir da escolha e repassado igual para as
 *   quatro linhas -- e o erro que faz a revisao parecer que ela errou quatro
 *   questoes em vez de uma.
 */
function tomDe(alternativa: string, escolhida: string, correta: string): Tom {
  if (alternativa === correta) return 'certo';
  if (alternativa === escolhida) return 'errado';
  return 'neutro';
}

export function DemoProva() {
  const cores = useCores();
  const estilos = useEstilos(cores);
  const movimento = useReducedMotion();

  const [indice, setIndice] = useState(0);
  const [escolhas, setEscolhas] = useState<Record<string, string>>({});
  const [fase, setFase] = useState<Fase>('respondendo');
  const [terminou, setTerminou] = useState(false);

  /*
   * O tempo que resta e derivado de um prazo absoluto (`deadlineMs`), e nao
   * guardado como contador decrescente em estado.
   *
   * A razao e o custo de render. Um `setInterval` que escreve `restanteMs` a cada
   * segundo acorda a tela inteira da landing -- inclusive o `DemoProva`, o hero
   * e todas as animacoes -- sessenta vezes por minuto so para redesenhar um
   * relogio. Com o prazo absoluto, o intervalo so escreve quando o segundo que
   * aparece muda, e `tick` existe unicamente para forcar esse redesenho.
   *
   * O ganho extra e de precisao: com contador em estado, um tick atrasado (aba em
   * segundo plano, JS suspendido) faz o relogio mostrar tempo que nao existe. Com
   * `deadline - Date.now()`, o valor exibido e sempre o que sobra de verdade.
   */
  const deadlineMs = useRef<number>(0);
  const [tick, setTick] = useState(0);

  /*
   * O prazo so e armado na primeira escolha, e nao na montagem. Ver `armar`.
   */
  const [iniciado, setIniciado] = useState(false);

  /*
   * Arma o cronometro: e o que transforma "uma barra parada no maximo" em "um
   * relogio contando".
   *
   * A landing monta o demo junto com o resto da pagina, e a pagina tem hero,
   * logos e tres secoes abaixo disso. Com o prazo armado na montagem, o relogio
   * comeca a gastar enquanto a pessoa ainda esta lendo o titulo -- e a primeira
   * coisa que ela ve ao chegar no demo e um numero menor do que o displayed no
   * quadro anterior. O tempo que a leitura leva e tempo do leitor, nao da prova.
   *
   * Alem disso, `setInterval` com o componente montado e desperdicio: o
   * `clearInterval` so roda quando o componente sai da arvore, e a landing fica
   * montada o tempo todo que a pessoa estiver na rota, mesmo sem olhar para o
   * demo.
   */
  const armar = useCallback(() => {
    if (deadlineMs.current > Date.now()) return;
    deadlineMs.current = Date.now() + ORCAMENTO_MS;
    setIniciado(true);
    setTick((t) => t + 1);
  }, []);

  useEffect(() => {
    // Sem `iniciado` e sem `!terminou`, nao ha o que medir: nada de rede, nada
    // de render, nada de intervalo.
    if (!iniciado || terminou) return;
    const id = setInterval(() => {
      const sobra = deadlineMs.current - Date.now();
      if (sobra <= 0) {
        setTerminou(true);
        setFase('revisao');
        return;
      }
      // So redesenha quando o segundo exibido muda de verdade.
      setTick(Math.ceil(sobra / 1000));
    }, 250);
    return () => clearInterval(id);
  }, [iniciado, terminou]);

  /**
   * Quanto resta, sempre >= 0. Antes de armar, o valor cheio -- a barra mostra
   * "nada consumido", que e a verdade. `tick` e o gatilho do redesenho.
   */
  const restanteExibido = useMemo(() => {
    void tick;
    if (!iniciado) return ORCAMENTO_MS;
    return Math.max(0, deadlineMs.current - Date.now());
  }, [tick, iniciado]);

  const questao = QUESTOES[indice];
  const escolhida = escolhas[questao.id] ?? '';
  const respondidas = Object.keys(escolhas).length;
  const acertos = QUESTOES.filter((q) => escolhas[q.id] === q[CORRETA]).length;

  const revelar = useCallback(() => {
    setFase('revisao');
    setTick((t) => t + 1);
  }, []);

  const escolher = useCallback(
    (key: string) => {
      // Trava apos escolher: o feedback existe para confirmar o clique, e
      // deixar trocar de alternativa antes de ver o gabarito so faria a pessoa
      // caçar a resposta certa.
      if (fase === 'revisao') return;
      // A primeira escolha e o que arma o cronometro -- ver `armar`.
      armar();
      setEscolhas((atual) => ({ ...atual, [questao.id]: key }));
    },
    [fase, questao.id, armar],
  );

  const avancar = useCallback(() => {
    if (indice >= QUESTOES.length - 1) {
      setTerminou(true);
      setFase('revisao');
      return;
    }
    setIndice((i) => i + 1);
    setFase('respondendo');
    setTick((t) => t + 1);
  }, [indice]);

  const reiniciar = useCallback(() => {
    setIndice(0);
    setEscolhas({});
    setFase('respondendo');
    setTerminou(false);
    /*
     * O prazo volta a zero E `iniciado` volta a false. Zerar so o prazo nao
     * bastaria: o efeito do `setInterval` ainda leria `iniciado === true` e
     * compararia um prazo de `0` com `Date.now()`, encerrando a prova
     * recem-reiniciada antes da primeira resposta. O estado precisa ficar
     * coerente com o relogio.
     */
    deadlineMs.current = 0;
    setIniciado(false);
    setTick((t) => t + 1);
  }, []);

  /*
   * `escolhas` na dependencia, e nao `[]`. Com a dependencia vazia o `Set` e
   * congelado no primeiro render -- quando nao havia resposta nenhuma -- e a
   * paleta ficaria vazia para sempre, que e o efeito colateral mais invisivel
   * que existe: nada quebra, nenhuma tela acusa erro, e so o recurso vizinho
   * para de funcionar.
   */
  const idsRespondidas = useMemo(() => new Set(Object.keys(escolhas)), [escolhas]);

  if (terminou) {
    return (
      <Card style={estilos.caixa}>
        <Animated.View entering={movimento ? undefined : FadeInDown.duration(360)}>
          <Pill tone={acertos >= 2 ? 'sucesso' : 'atencao'}>
            {`${acertos} de ${QUESTOES.length}`}
          </Pill>
          <Text style={estilos.resultadoTitulo}>
            {acertos === QUESTOES.length
              ? 'Tudo certo.'
              : acertos >= 2
                ? 'Bom caminho.'
                : 'Vale reler o enunciado.'}
          </Text>
          <Body>{`Você acertou ${acertos} de ${QUESTOES.length} neste trecho.`}</Body>
          <Muted>
            {'Nos simulados completos, a correção aparece ao finalizar a prova.'}
          </Muted>
          <Row style={estilos.acoes}>
            <Button label="Tentar de novo" onPress={reiniciar} />
          </Row>
        </Animated.View>
      </Card>
    );
  }

  return (
    <Card style={estilos.caixa}>
      {/*
        `BarraTempo` e a primitiva real do runner, nao um relogio reescrito. E o
        que faz o demo ter a mesma leitura de "tempo acabando" que a prova real,
        inclusive a virada para ambar nos ultimos 60s.

        Antes de armar, ela recebe o tempo cheio e o `Pill` abaixo avisa que o
        relogio comeca na primeira escolha. Mostrar 03:00 parado sem essa
        legenda daria a impressao de que a contagem ja comecou e foi pausada --
        que e um estado que a prova real nao tem.
      */}
      <BarraTempo restanteMs={restanteExibido} totalMs={ORCAMENTO_MS} />

      <Row style={estilos.topo}>
        <Pill tone="primario">{`Demo · questão ${indice + 1} de ${QUESTOES.length}`}</Pill>
        <Muted>{`${respondidas} respondida${respondidas === 1 ? '' : 's'}`}</Muted>
      </Row>

      {/*
        Legenda do cronometro em repouso. Some assim que a primeira alternativa
        e escolhida, junto com a barra comecar a descer.
      */}
      {!iniciado ? (
        <Muted>{'O cronômetro começa quando você escolher a primeira alternativa.'}</Muted>
      ) : null}

      <Text style={estilos.enunciado}>{questao.text}</Text>

      <View style={estilos.opcoes}>
        {questao.options.map((opcao) => (
          <Alternativa
            key={opcao.key}
            rotulo={opcao.text}
            letra={opcao.key.toUpperCase()}
            tom={fase === 'revisao' ? tomDe(opcao.key, escolhida, questao[CORRETA]) : 'neutro'}
            correta={opcao.key === questao[CORRETA]}
            escolhida={opcao.key === escolhida}
            aoEscolher={() => escolher(opcao.key)}
          />
        ))}
      </View>

      {/*
        A justificativa so entra depois do gabarito. Aparecer antes entregaria a
        resposta de graca -- e o objetivo do demo e a sensacao de escolher sob
        rumo, nao de ler.
      */}
      {fase === 'revisao' ? (
        <Animated.View entering={movimento ? undefined : FadeIn.duration(260)}>
          <View style={estilos.retorno}>
            <Text
              style={[
                estilos.retornoTitulo,
                { color: escolhida === questao[CORRETA] ? cores.success : cores.danger },
              ]}
            >
              {escolhida === questao[CORRETA] ? 'Acertou' : 'Não era essa'}
            </Text>
            <Muted>{questao.justificativa}</Muted>
          </View>
        </Animated.View>
      ) : null}

      <Row style={estilos.acoes}>
        {fase === 'respondendo' ? (
          <Button
            label={escolhida === '' ? 'Escolha uma alternativa' : 'Confirmar'}
            onPress={revelar}
            disabled={escolhida === ''}
            accessibilityHint="Mostra se a alternativa escolhida está correta, com a justificativa."
          />
        ) : (
          <Button
            label={indice >= QUESTOES.length - 1 ? 'Ver resultado' : 'Próxima questão'}
            onPress={avancar}
          />
        )}
      </Row>

      {/*
        A `Paleta` do app com um total de 3. Ela normalmente vai ate `total` e
        desabilita posicao sem `id`; aqui as tres tem id, entao o grade e
        inteiro. Serve para o demo mostrar o componente de navegacao que a prova
        de verdade usa.
      */}
      <PaletaDemo
        total={QUESTOES.length}
        indiceAtual={indice}
        respondidas={idsRespondidas}
        aoIrPara={(posicao) => {
          setIndice(posicao);
          setFase(escolhas[QUESTOES[posicao].id] ? 'revisao' : 'respondendo');
          setTick((t) => t + 1);
        }}
      />


    </Card>
  );
}

/**
 * Alternativa do demo.
 *
 * A animacao aqui e de escala, nao de cor: o `scale` sobe a 1.02 no hover e
 * volta, e o movimento usa `withSpring`. Animar a cor de fundo exigiria ler a
 * paleta dentro do worklet, e a paleta muda com o tema -- uma cor capturada
 * num worklet fica com o valor do tema antigo.
 */
function Alternativa({
  rotulo,
  letra,
  tom,
  correta,
  escolhida,
  aoEscolher,
}: {
  rotulo: string;
  letra: string;
  tom: Tom;
  correta: boolean;
  escolhida: boolean;
  aoEscolher: () => void;
}) {
  const cores = useCores();
  const estilos = useEstilos(cores);
  const movimento = useReducedMotion();

  const escala = useSharedValue(1);

  const estiloAnimado = useAnimatedStyle(() => ({ transform: [{ scale: escala.value }] }));

  const aoTocar = useCallback(() => {
    if (movimento) return;
    escala.value = withSpring(0.985, { damping: 18, stiffness: 320 });
  }, [escala, movimento]);

  const aoSoltar = useCallback(() => {
    if (movimento) return;
    escala.value = withSpring(1, { damping: 14, stiffness: 260 });
  }, [escala, movimento]);

  /*
   * O brilho da alternativa correta entra com `withTiming` quando `tom` muda.
   * E o unico ponto do demo que precisa de animacao de valor e nao de
   * transformacao, porque o retorno visual do acerto e justamente a cor.
   */
  const brilho = useSharedValue(0);
  useEffect(() => {
    if (movimento) return;
    brilho.value = withTiming(tom === 'neutro' ? 0 : 1, { duration: 240 });
  }, [tom, brilho, movimento]);

  const estiloBrilho = useAnimatedStyle(() => ({
    opacity: brilho.value,
  }));

  const rotuloAcessivel = [
    `Alternativa ${letra}`,
    rotulo,
    tom === 'certo' ? 'correta' : null,
    tom === 'errado' ? 'incorreta' : null,
    escolhida ? 'selecionada' : null,
  ]
    .filter(Boolean)
    .join(', ');

  return (
    <Animated.View style={[estilos.opcao, estiloAnimado]}>
      <Pressable
        onPress={aoEscolher}
        onPressIn={aoTocar}
        onPressOut={aoSoltar}
        accessibilityRole="button"
        accessibilityLabel={rotuloAcessivel}
        accessibilityState={{ selected: escolhida }}
        style={({ pressed, hovered }: EstadoPressable) => [
          estilos.opcaoBotao,
          escolhida && estilos.opcaoSelecionada,
          pressed && estilos.opcaoPressionada,
          hovered && !escolhida ? estilos.opcaoHover : null,
        ]}
      >
        <Text style={[estilos.letra, escolhida && estilos.letraSelecionada]}>
          {letra}
        </Text>
        <Text style={estilos.opcaoTexto}>{rotulo}</Text>

        {/*
          A camada de cor e uma `View` por cima, com a `opacity` animada. Fazer a
          propria `View` mudar de fundo seria um `useAnimatedStyle` lendo a
          paleta -- e ler `cores` dentro de um worklet nao e seguro, porque a
          paleta e um objeto do JS que muda quando o tema muda.
        */}
        {/*
          `pointerEvents` vai no `style`, nao como prop: o react-native-web avisa
          que a prop esta deprecada (o Metro mostra `props.pointerEvents is
          deprecated`). A camada e puramente visual e nunca deve capturar toque
          -- se capturasse, a alternativa ficaria sem resposta.
        */}
        <Animated.View
          style={[
            styles.revelacao,
            { pointerEvents: 'none' },
            estiloBrilho,
            correta && tom === 'certo'
              ? { backgroundColor: cores.successSurface }
              : { backgroundColor: cores.dangerSurface },
          ]}
        />
      </Pressable>
    </Animated.View>
  );
}

/**
 * Paleta de 3 posicoes.
 *
 * `Paleta` de `primitives` serve, mas exige `questoes: {id, position}[]` e
 * quatro conjuntos. Montar isso para 3 itens fixos e mais codigo do que a
 * navegacao vale -- entao aqui vai a versao minima, com o mesmo vocabulario
 * visual (anel no item atual, fundo esverdeado no respondido).
 */
function PaletaDemo({
  total,
  indiceAtual,
  respondidas,
  aoIrPara,
}: {
  total: number;
  indiceAtual: number;
  respondidas: ReadonlySet<string>;
  aoIrPara: (posicao: number) => void;
}) {
  const cores = useCores();
  const estilos = useEstilos(cores);
  const movimento = useReducedMotion();

  return (
    <View style={estilos.paletaCaixa}>
      <Row style={estilos.paletaTopo}>
        <Muted>{'Navegação'}</Muted>
        <Muted>{`${respondidas.size}/${total}`}</Muted>
      </Row>
      <Row style={estilos.paletaGrade}>
        {Array.from({ length: total }, (_, posicao) => {
          const id = QUESTOES[posicao].id;
          const atual = posicao === indiceAtual;
          const feita = respondidas.has(id);
          return (
            <Animated.View
              key={posicao}
              entering={movimento ? undefined : FadeIn.duration(200)}
            >
              <Pressable
                onPress={() => aoIrPara(posicao)}
                accessibilityRole="button"
                accessibilityLabel={`Questão ${posicao + 1}`}
                accessibilityState={{ selected: atual }}
                style={({ pressed }: EstadoPressable) => [
                  estilos.paletaItem,
                  feita && estilos.paletaFeita,
                  atual && estilos.paletaAtual,
                  pressed && estilos.paletaPressionado,
                ]}
              >
                <Text style={[estilos.paletaNumero, atual && estilos.paletaNumeroAtual]}>
                  {posicao + 1}
                </Text>
              </Pressable>
            </Animated.View>
          );
        })}
      </Row>
    </View>
  );
}

function useEstilos(cores: Tema) {
  return useMemo(() => criarEstilos(cores), [cores]);
}

const styles = StyleSheet.create({
  /*
    A camada de revelacao do acerto e `StyleSheet` estatico de proposito: ela nao
    tem cor -- quem passa a cor e o `cores.dangerSurface`/`successSurface` no
    `style`, no ponto de uso. Nao ha cor em nivel de modulo aqui.
  */
  revelacao: { ...StyleSheet.absoluteFill, borderRadius: radius.md },
});

function criarEstilos(cores: Tema) {
  const anel = rgba(cores.primary, 0.32);

  return StyleSheet.create({
    caixa: { gap: space.lg, paddingVertical: space.xl },

    topo: { justifyContent: 'space-between' },

    /*
      18px/700 e nao `font.size.xl` (21px): o enunciado e a unica coisa que
      compete com o titulo da landing, e 21px em 3 linhas empurraria o resto do
      bloco para baixo. Mantido abaixo do titulo para a hierarquia funcionar.
    */
    enunciado: {
      color: cores.text,
      fontSize: font.size.lg,
      fontWeight: '600',
      lineHeight: 27,
    },

    opcoes: { gap: space.sm },

    opcao: { borderRadius: radius.md },

    opcaoBotao: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: space.md,
      paddingVertical: space.md,
      paddingHorizontal: space.md,
      borderRadius: radius.md,
      borderWidth: 1,
      borderColor: cores.border,
      backgroundColor: cores.surfaceAlt,
      overflow: 'hidden',
    },
    opcaoSelecionada: { borderColor: cores.primary, backgroundColor: cores.primarySuave },
    opcaoPressionada: { backgroundColor: cores.surface },
    opcaoHover: { borderColor: cores.borderForte },

    letra: {
      width: 26,
      height: 26,
      borderRadius: 13,
      textAlign: 'center',
      lineHeight: 26,
      fontSize: font.size.xs,
      fontWeight: '700',
      color: cores.textMuted,
      backgroundColor: cores.surface,
      borderWidth: 1,
      borderColor: cores.border,
      overflow: 'hidden',
    },
    letraSelecionada: { color: cores.onPrimary, backgroundColor: cores.primary, borderColor: cores.primary },

    opcaoTexto: { flex: 1, color: cores.text, fontSize: font.size.md, lineHeight: 22 },

    retorno: {
      gap: space.xs,
      padding: space.md,
      borderRadius: radius.md,
      backgroundColor: cores.surfaceAlt,
      borderWidth: 1,
      borderColor: cores.border,
    },
    retornoTitulo: { fontSize: font.size.sm, fontWeight: '700' },

    /*
     * `Row` da primitiva ja traz `flexWrap: 'wrap'` e `alignItems: 'center'`. No
     * desktop o demo tem um botao so e isso nao aparece; em 360px o botao de
     * confirmacao e largo demais e o `wrap` empilha -- e com `center` a linha
     * envolta sai mais estreita que o bloco, com o botao flutuando no meio.
     * `stretch` faz o botao ocupar a largura toda quando empilha, que e o que se
     * espera de um CTA principal em tela de celular.
     */
    acoes: { justifyContent: 'flex-start', alignItems: 'stretch' },

    resultadoTitulo: {
      color: cores.text,
      fontSize: font.size.xl,
      fontWeight: '700',
      marginTop: space.xs,
    },

    paletaCaixa: { gap: space.sm },
    paletaTopo: { justifyContent: 'space-between' },
    paletaGrade: { gap: space.sm },
    paletaItem: {
      width: 44,
      height: 44,
      borderRadius: radius.sm,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 1,
      borderColor: cores.border,
      backgroundColor: cores.surfaceAlt,
    },
    paletaFeita: { backgroundColor: cores.primarySuave, borderColor: anel },
    paletaAtual: { borderColor: cores.primary, borderWidth: 2 },
    paletaPressionado: { backgroundColor: cores.surface },
    paletaNumero: { fontSize: font.size.sm, fontWeight: '600', color: cores.textMuted },
    paletaNumeroAtual: { color: cores.primaryStrong },
  });
}

export { QUESTOES as QUESTOES_DEMO };
