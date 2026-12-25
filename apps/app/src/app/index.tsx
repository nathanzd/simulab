import Head from 'expo-router/head';
import { useRouter } from 'expo-router';

import { Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { Icone } from '@/components/Icone';

import { DemoProva } from '@/components/DemoProva';
import { Body, Button, Screen } from '@/components/primitives';
import { provas as itens } from '@/lib/catalogo';
import { useCores } from '@/theme/tema';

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
        <View style={s.hero}>
          <Text style={[s.codigo, { color: cores.textMuted }]}>{itens.length} SIMULADOS   /   {itens.reduce((n, p) => n + p.question_count, 0)} QUESTÕES</Text>
          <Text accessibilityRole="header" style={[s.head, {color: cores.text}, compacto && { fontSize: 31, lineHeight: 35 }]}>
            Simulados para certificações AWS
          </Text>
          <Text style={[s.resumo, {color: cores.textMuted}]}>
            Treine com o cronômetro, marque questões para revisar e retome de onde parou neste dispositivo.
          </Text>
          <Pressable accessibilityRole="button" onPress={catalogo}
            style={({ pressed }) => [s.acao, {backgroundColor: cores.text}, pressed && { opacity: 0.8 }]}>
            <Text style={[s.label, {color: cores.bg}]}>Ver simulados</Text>
            <Icone nome="seta" cor={cores.bg} />
          </Pressable>
        </View>

        <Text accessibilityRole="header" style={titulo}>Escolha sua certificação</Text>
        <View>
            {exames.map(([codigo, nome]) => {
              const provas = itens.filter(item => item.exam_code === codigo);
              if (!provas.length) return null;
              return (
                <Pressable key={codigo} accessibilityRole="button"
                  onPress={() => router.push({ pathname: '/simulados', params: { exame: codigo } })}
                  style={({ pressed }) => [s.linha, { borderColor: cores.border, opacity: pressed ? 0.7 : 1 }]}>
                  <View style={{ flex: 1, gap: 5 }}>
                    <Text style={[s.codigo, { color: cores.nome === 'claro' ? '#047857' : cores.primary }]}>{codigo}</Text>
                    <Text style={[s.nome, { color: cores.text }]}>{nome}</Text>
                    <Text style={{ color: cores.textMuted }}>
                      {provas.length} {provas.length === 1 ? 'simulado' : 'simulados'} · {provas.reduce((soma, p) => soma + p.question_count, 0)} questões
                    </Text>
                  </View>
                  <Icone nome="seta" cor={cores.text} tamanho={24} />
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
  hero: { paddingVertical: 30, gap: 18, alignItems: 'flex-start' },
  codigo: { fontSize: 13, fontWeight: '700', letterSpacing: 1.2 },
  head: { fontSize: 54, lineHeight: 56, letterSpacing: -1.6, fontWeight: '700', maxWidth: 620 },
  resumo: { fontSize: 17, lineHeight: 25, maxWidth: 510 },
  acao: { flexDirection: 'row', gap: 12, alignItems: 'center', paddingHorizontal: 22, paddingVertical: 14, borderRadius: 30 },
  label: { fontWeight: '700', fontSize: 16 },
  titulo: { fontSize: 26, lineHeight: 31, letterSpacing: -0.9, fontWeight: '700', marginTop: 16 },
  linha: { borderTopWidth: 1, flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 18 },
  nome: { fontSize: 19, fontWeight: '600', letterSpacing: -0.5 },
});
