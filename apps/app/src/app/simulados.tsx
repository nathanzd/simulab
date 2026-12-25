import { useLocalSearchParams, useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { Pressable, View } from 'react-native';
import { Screen, Title, Body, Muted, Subtitle, Busca, Button, ConfirmacaoModal, Notice } from '@/components/primitives';
import { listarImportados, excluirImportado } from '@/lib/importacao';
import { provas, type PraticaSimulado } from '@/lib/catalogo';
import { listarProgressos } from '@/lib/progress';
import { Icone } from '@/components/Icone';
import { useCores } from '@/theme/tema';

export default function Simulados() {
  const router = useRouter();
  const cores = useCores();
  const { exame } = useLocalSearchParams<{ exame?: string }>();
  const [busca, setBusca] = useState('');
  useEffect(() => {
    setBusca(typeof exame === 'string' ? exame : '');
  }, [exame]);
  const [salvos, setSalvos] = useState<string[]>([]);
  const [locais, setLocais] = useState<PraticaSimulado[]>([]);
  const [remover, setRemover] = useState<PraticaSimulado>();
  const [erro, setErro] = useState('');
  useFocusEffect(useCallback(() => {
    let ativo = true;
    listarImportados().then(itens => {
      if (ativo) setLocais(itens);
    }).catch(() => { if (ativo) setErro('Não foi possível acessar os simulados locais.'); });
    listarProgressos().then(lista => {
      if (ativo) setSalvos(lista.filter(p => !p.finalizado).map(p => p.slug));
    });
    return () => { ativo = false; };
  }, []));
  const combina = (p: PraticaSimulado) => [p.title, p.exam_code].join(' ').toLowerCase().includes(busca.trim().toLowerCase());
  const lista = provas.filter(combina);
  const meus = locais.filter(combina);
  async function confirmar() {
    if (!remover) return;
    try {
      await excluirImportado(remover.slug);
      setLocais(atuais => atuais.filter(p => p.slug !== remover.slug));
      setErro('');
    } catch {
      setErro('Não foi possível excluir o simulado.');
    } finally {
      setRemover(undefined);
    }
  }
  return (
    <Screen>
      <Title>Escolha uma prova</Title>
      <Body>Defina o tempo de estudo antes de começar. Seu progresso fica salvo neste dispositivo.</Body>
      <Button variant="secundario" label="Importar simulado JSON" onPress={() => router.push('/importar')} />
      <Busca valor={busca} aoMudar={setBusca} placeholder="Título ou código do exame" />
      {!!erro && <Notice titulo="Armazenamento local">{erro}</Notice>}
      {!!meus.length && <Subtitle>Meus simulados</Subtitle>}
      {meus.map(p => (
        <View key={p.slug} style={{ borderTopWidth: 1, borderColor: cores.border, paddingTop: 12, gap: 8 }}>
          <Body>{p.title}</Body>
          <Muted>{p.exam_code} · {p.question_count} {p.question_count === 1 ? 'questão' : 'questões'} · {p.recommended_minutes} min</Muted>
          <Button label={salvos.includes(p.slug) ? 'Continuar de onde parei' : 'Abrir simulado'} variant="secundario"
            onPress={() => router.push({ pathname: '/pratica/[slug]', params: { slug: 'local', id: p.slug } })} />
          <Button label="Excluir" variant="fantasma" onPress={() => setRemover(p)} />
        </View>
      ))}
      <ConfirmacaoModal visivel={!!remover} titulo="Excluir simulado?"
        mensagem={`O simulado “${remover?.title}” e seu progresso serão removidos deste dispositivo.`}
        textoConfirmar="Excluir simulado" varianteConfirmar="perigo"
        noCancelar={() => setRemover(undefined)} noConfirmar={confirmar} />
      {!lista.length && !meus.length && <Muted>Nenhum simulado encontrado.</Muted>}
      {[...new Set(lista.map(p => p.exam_code))].map(codigo => {
        const grupo = lista.filter(p => p.exam_code === codigo);
        return (
          <View key={codigo} style={{ gap: 10 }}>
            <Muted>{codigo}</Muted>
            <Subtitle>{grupo[0].exam_name}</Subtitle>
            {grupo.map(p => (
              <Pressable key={p.slug} accessibilityRole="button"
                onPress={() => router.push({ pathname: '/pratica/[slug]', params: { slug: p.slug } })}
                style={({ pressed }) => ({ paddingVertical: 14, borderTopWidth: 1, borderColor: cores.border,
                  opacity: pressed ? 0.65 : 1, flexDirection: 'row', alignItems: 'center' })}>
                <View style={{ flex: 1, gap: 4 }}>
                  <Body>{p.title.split(' - ').pop()}</Body>
                  <Muted>{p.question_count} questões · {p.recommended_minutes} min</Muted>
                  {salvos.includes(p.slug) && <Body>Continuar de onde parei</Body>}
                </View>
                <Icone nome="seta" cor={cores.text} />
              </Pressable>
            ))}
          </View>
        );
      })}
    </Screen>
  );
}
