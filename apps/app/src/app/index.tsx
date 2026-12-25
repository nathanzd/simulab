import Head from 'expo-router/head';
import { useRouter } from 'expo-router';

import { Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { DemoProva } from '@/components/DemoProva';
import { Body, Button, Screen } from '@/components/primitives';
import { provas as itens } from '@/lib/catalogo';
import { useCores } from '@/theme/tema';
import { radius } from '@/theme/tokens';

const exames = [
  ['CLF-C02', 'Cloud Practitioner'],
  ['SAA-C03', 'Solutions Architect – Associate'],
] as const;

export default function Inicio() {
  const router = useRouter();
  const cores = useCores();
  const compacto = useWindowDimensions().width < 520;
  const catalogo = () => router.push('/simulados');

  const titulo = [s.titulo, { color: cores.text }];
  return (
    <>
      <Head>
        <title>Simulab | Simulados AWS para CLF-C02 e SAA-C03</title>
        <meta name="description" content="Pratique para AWS Cloud Practitioner e Solutions Architect – Associate com cronômetro e progresso salvo no dispositivo. Experimente três questões comentadas." />
      </Head>
      <Screen>
        <LinearGradient colors={cores.gradTopo} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
          style={[s.hero, compacto && { padding: 20 }]}>
          <Text style={s.codigo}>CLF-C02   /   SAA-C03</Text>
          <Text accessibilityRole="header" style={[s.head, compacto && { fontSize: 31, lineHeight: 35 }]}>
            Simulados para certificações AWS
          </Text>
          <Text style={s.resumo}>
            Treine com o cronômetro, marque questões para revisar e retome de onde parou neste dispositivo.
          </Text>
          <Pressable accessibilityRole="button" onPress={catalogo}
            style={({ pressed }) => [s.acao, pressed && { opacity: 0.8 }]}>
            <Text style={s.label}>Ver simulados →</Text>
          </Pressable>
        </LinearGradient>

        <Text accessibilityRole="header" style={titulo}>Escolha sua certificação</Text>
        <Body>Ao finalizar, veja seu percentual de acertos, o desempenho por domínio e a explicação de cada resposta.</Body>
        <View>
            {exames.map(([codigo, nome]) => {
              const provas = itens.filter(item => item.exam_code === codigo)
                .sort((a, b) => a.slug.localeCompare(b.slug));
              const primeira = provas[0];
              if (!primeira) return null;
              return (
                <Pressable key={codigo} accessibilityRole="button"
                  accessibilityHint="Abre os detalhes do primeiro simulado desta certificação"
                  onPress={() => router.push({ pathname: '/pratica/[slug]', params: { slug: primeira.slug } })}
                  style={({ pressed }) => [s.linha, { borderColor: cores.border, opacity: pressed ? 0.7 : 1 }]}>
                  <View style={{ flex: 1, gap: 5 }}>
                    <Text style={[s.codigo, { color: cores.nome === 'claro' ? '#047857' : cores.primary }]}>{codigo}</Text>
                    <Text style={[s.nome, { color: cores.text }]}>{nome}</Text>
                    <Text style={{ color: cores.textMuted }}>
                      {provas.length} {provas.length === 1 ? 'simulado' : 'simulados'} · {provas.reduce((soma, p) => soma + p.question_count, 0)} questões
                    </Text>
                  </View>
                  <Text style={{ color: cores.text, fontSize: 24 }}>→</Text>
                </Pressable>
              );
            })}
            {!itens.some(item => exames.some(([codigo]) => codigo === item.exam_code)) &&
              <Body>Nenhum simulado dessas certificações está disponível agora.</Body>}
        </View>

        <Button label="Importar meu simulado" variant="secundario" onPress={() => router.push('/importar')} />
        <Text accessibilityRole="header" style={titulo}>Experimente 3 questões</Text>
        <Body>Na demonstração, você vê a explicação logo após confirmar cada resposta.</Body>
        <DemoProva />
        <Button label="Ver todos os simulados" onPress={catalogo} />
      </Screen>
    </>
  );
}

const s = StyleSheet.create({
  hero: { padding: 36, borderRadius: radius.lg, gap: 18, alignItems: 'flex-start' },
  codigo: { color: '#fff', fontSize: 13, fontWeight: '700', letterSpacing: 1.2 },
  head: { color: '#fff', fontSize: 48, lineHeight: 51, letterSpacing: -1.6, fontWeight: '700', maxWidth: 510 },
  resumo: { color: '#fff', fontSize: 17, lineHeight: 25, maxWidth: 510 },
  acao: { backgroundColor: '#fff', paddingHorizontal: 22, paddingVertical: 14, borderRadius: 30 },
  label: { fontWeight: '700', fontSize: 16, color: '#092921' },
  titulo: { fontSize: 26, lineHeight: 31, letterSpacing: -0.9, fontWeight: '700', marginTop: 16 },
  linha: { borderTopWidth: 1, flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 18 },
  nome: { fontSize: 19, fontWeight: '600', letterSpacing: -0.5 },
});
