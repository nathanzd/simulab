import { LinearGradient } from 'expo-linear-gradient';
import { useFocusEffect, useRouter, type NativeStackHeaderProps } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Image } from 'expo-image';

import { contentMaxWidth, space, type Tema } from '@/theme/tokens';
import { sombra, useCores, useTema } from '@/theme/tema';
import { Icone } from './Icone';

/**
 * Renders a barra com o titulo da rota atual. E o que entra em `header`.
 */
export const renderBarraSuperior = ({ options }: NativeStackHeaderProps) => (
  <BarraSuperior titulo={options.title} variante="app" />
);

/**
 * Variante para a landing `/inicio`: sem seta de voltar, sem tagline, mais respiro.
 */
export const renderBarraLanding = () => <BarraSuperior variante="landing" />;

/**
 * Barra superior da marca: voltar condicional, logo, nome, tagline, conta e o
 * toggle de tema. Substitui o header nativo em todas as rotas.
 *
 * Fica em branco fixo nos dois temas de proposito: o gradiente vem de
 * `cores.gradTopo`, que ja e escuro nos dois, e o legado tambem fixa
 * `color: #fff` na barra. E o que segura a marca quando o conteudo da pagina
 * esta em modo claro embaixo dela.
 */
type Variante = 'app' | 'landing';

export function BarraSuperior({
  titulo,
  variante = 'app',
}: {
  titulo?: string;
  variante?: Variante;
}) {
  const cores = useCores();
  const { tema, alternarTema } = useTema();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const estilos = useEstilos(cores, variante);

  /*
   * `canGoBack()` e uma consulta da pilha, nao uma assinatura: lido uma vez, ele
   * ficaria preso ao valor do primeiro render e a seta apareceria em toda tela
   * empilhada. `useFocusEffect` reavalia a cada foco -- e no foco que a
   * profundidade da pilha muda. O inicializador lazy do `useState` evita a seta
   * piscar na tela de detalhe, porque o primeiro render ja sai correto.
   */
  const [podeVoltar, setPodeVoltar] = useState(() => router.canGoBack());
  useFocusEffect(
    useCallback(() => {
      setPodeVoltar(router.canGoBack());
    }, [router]),
  );

  const escuro = tema.nome === 'escuro';

  // `options.title` chega `undefined` quando o layout e renderizado fora do
  // `Stack` (export estatico, teste). O fallback e o texto da tagline do legado,
  // para a barra nunca aparecer com o nome e nada embaixo.
  const tagline = titulo ?? 'Simulados de certificação';

  return (
    <LinearGradient
      colors={cores.gradTopo}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[estilos.gradiente, { paddingTop: insets.top }]}
    >
      <View style={estilos.barra}>
        {/* `.brand` */}
        <View style={estilos.marca}>
          {variante !== 'landing' && podeVoltar ? (
            <Pressable
              onPress={() => router.back()}
              accessibilityRole="button"
              accessibilityLabel="Voltar"
              style={({ pressed }) => [estilos.botao, pressed && estilos.botaoAtivo]}
            >
              <Icone nome="voltar" tamanho={20} cor="#fff" />
            </Pressable>
          ) : null}

          <Image
            source={require('@/assets/images/simulab-logo.svg')}
            style={estilos.logo}
            contentFit="contain"
            accessibilityLabel="Simulab"
          />
          <Text style={estilos.marcaNome}>{'Simulab'}</Text>
          {variante !== 'landing' && (
            <Text style={estilos.marcaTagline}>{tagline}</Text>
          )}
        </View>

        <View style={estilos.acoes}>
          <Pressable
            onPress={alternarTema}
            accessibilityRole="button"
            accessibilityLabel={escuro ? 'Trocar para o tema claro' : 'Trocar para o tema escuro'}
            accessibilityState={{ selected: escuro }}
            /*
             * `accessibilityState` e o estado de acessibilidade no iOS/Android, mas
             * o react-native-web so le `accessibilityState.disabled` -- o `selected`
             * acima nao chegaria ao DOM. `aria-pressed` e o mesmo estado na
             * semantica de web (e o que o legado usava), entao os dois viajam
             * juntos e cada plataforma usa o seu.
             */
            aria-pressed={escuro}
            style={({ pressed }) => [estilos.botao, pressed && estilos.botaoAtivo]}
          >
            <Icone nome={escuro ? 'sol' : 'lua'} tamanho={20} cor="#fff" />
          </Pressable>
        </View>
      </View>
    </LinearGradient>
  );
}

function useEstilos(cores: Tema, variante: Variante) {
  return useMemo(() => criarEstilos(cores, variante), [cores, variante]);
}

function criarEstilos(cores: Tema, variante: Variante) {
  return StyleSheet.create({
    /*
     * `.topbar`: `background: var(--grad-top)`, `box-shadow: var(--shadow-md)`.
     *
     * O `paddingTop: insets.top` e aplicado no elemento, no `LinearGradient`, e
     * nao em `barra`: e o gradiente que precisa cobrir a area da status bar.
     * Um header customizado SUBSTITUI o nativo -- e quem consumia o inset era
     * justamente o header nativo, entao sem isto a barra fica sob o relogio.
     */
    gradiente: {
      // Sem `flexDirection` de propito: o `gradiente` existe so para o fundo e a
      // sombra. Quem organiza a linha e a `barra` abaixo, e a sombra precisa
      // cobrir a largura toda -- com o gradiente em `row`, a sombra passava a ser
      // desenhada só na altura do filho.
      ...sombra(cores.sombraMd, 8),
    },
    // `.topbar-inner`
    barra: {
      width: '100%',
      maxWidth: contentMaxWidth,
      /*
       * `alignSelf: 'center'` e o que tira o toggle do meio da janela.
       *
       * A barra e limitada a `contentMaxWidth` (760px), mas o gradiente ocupa a
       * largura toda. Sem centralizar, a barra encosta na esquerda e, numa tela
       * larga, o botao de tema -- que fica no fim dela -- acaba a 760px do
       * canto, ou seja, no meio. O conteudo das telas centraliza em
       * `Screen` (`alignItems: 'center'`), entao sem isto a marca do header
       * tambem nao ficava alinhada com o texto da pagina.
       */
      alignSelf: 'center',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: space.lg,
      paddingVertical: variante === 'landing' ? 18 : 14,
      paddingHorizontal: space.xl,
    },
    marca: { flexDirection: 'row', alignItems: 'center', gap: space.md, flexShrink: 1 },
    // SVG logo: 32x32
    logo: { width: 32, height: 32 },
    // `.logo`: 19px/800, `letter-spacing: 0.2px`.
    marcaNome: { color: '#fff', fontSize: 19, fontWeight: '800', letterSpacing: 0.2 },
    // `.tagline`: `opacity: 0.85`, `font-weight: 600`, 13px.
    marcaTagline: { color: '#fff', opacity: 0.85, fontSize: 13, fontWeight: '600' },
    // `.topbar-actions`
    acoes: { flexDirection: 'row', alignItems: 'center', gap: 10, flexShrink: 0 },
    // `.theme-toggle` e `.topbar-btn`: 40x40, raio 12, branco translucido.
    botao: {
      width: 40,
      height: 40,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: 'rgba(255, 255, 255, 0.3)',
      backgroundColor: 'rgba(255, 255, 255, 0.12)',
      alignItems: 'center',
      justifyContent: 'center',
    },
    botaoAtivo: { backgroundColor: 'rgba(255, 255, 255, 0.24)' },
  });
}
