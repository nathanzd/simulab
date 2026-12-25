import { useState } from 'react';
import { Platform, Text, TextInput } from 'react-native';
import { useRouter } from 'expo-router';
import { getDocumentAsync } from 'expo-document-picker';
import { setStringAsync } from 'expo-clipboard';
import { File } from 'expo-file-system';
import { Title, Screen, Body, Muted, Subtitle, Button, Notice, Divider, Card } from '@/components/primitives';
import { salvarImportado } from '@/lib/importacao';
import { lerJSON, TAMANHO_MAXIMO, type Importado } from '@/lib/formato';
import modelo from '@/lib/modelo.json';
import { prompt } from '@/lib/prompt.json';
import { useCores } from '@/theme/tema';

const exemplo = JSON.stringify(modelo, null, 2);
const instrucoes = prompt;

export default function Importar() {
  const router = useRouter();
  const cores = useCores();
  const [entrada, setEntrada] = useState('');
  const [previa, setPrevia] = useState<Importado>();
  const [erro, setErro] = useState('');
  const [salvando, setSalvando] = useState(false);
  const [mostrar, setMostrar] = useState(false);
  const [aviso, setAviso] = useState('');

  function analisar(texto: string) {
    setPrevia(undefined);
    setErro('');
    try {
      setPrevia(lerJSON(texto));
    } catch (e) {
      setErro(e instanceof Error ? e.message : 'Não foi possível ler o JSON.');
    }
  }

  async function escolher() {
    try {
      const resultado = await getDocumentAsync({
        type: Platform.OS === 'web' ? '.json,application/json' : 'application/json',
        base64: false, copyToCacheDirectory: true,
      });
      if (resultado.canceled || !resultado.assets.length) return;
      const arquivo = resultado.assets[0];
      try {
        if ((arquivo.size ?? 0) > TAMANHO_MAXIMO) throw new Error('Selecione um JSON de até 1 MB.');
        const texto = arquivo.file ? await arquivo.file.text() : await new File(arquivo.uri).text();
        setEntrada('');
        analisar(texto);
      } finally {
        if (arquivo.file) URL.revokeObjectURL(arquivo.uri);
      }
    } catch (e) {
      setPrevia(undefined);
      setErro(e instanceof Error ? e.message : 'Não foi possível abrir o arquivo. Tente colar o JSON.');
    }
  }

  async function salvar() {
    if (!previa || salvando) return;
    setSalvando(true);
    try {
      const id = await salvarImportado(previa);
      router.replace({ pathname: '/pratica/[slug]', params: { slug: 'local', id } });
    } catch {
      setErro('Não foi possível salvar. Verifique o espaço disponível e as permissões de armazenamento.');
      setSalvando(false);
    }
  }

  async function copiar(conteudo: string, sucesso: string) {
    try {
      if (!await setStringAsync(conteudo)) throw new Error();
      setAviso(sucesso);
    } catch {
      setAviso('Selecione e copie o texto abaixo.');
      setMostrar(true);
    }
  }

  return (
    <Screen>
      <Title>Importar simulado</Title>
      <Body>Escolha um arquivo JSON de até 1 MB ou cole o conteúdo abaixo. O simulado fica salvo apenas neste dispositivo. Mantenha uma cópia do arquivo.</Body>
      <Button label="Escolher arquivo JSON" disabled={salvando} onPress={escolher} />
      <Muted>Conteúdo JSON</Muted>
      <TextInput accessibilityLabel="Conteúdo JSON" multiline autoCapitalize="none" autoCorrect={false}
        placeholder='{"title": "...", "examCode": "...", ...}' placeholderTextColor={cores.textMuted}
        value={entrada} editable={!salvando} onChangeText={valor => {
          setEntrada(valor);
          setErro('');
          setPrevia(undefined);
        }} style={{ height: 120, textAlignVertical: 'top', borderWidth: 1, borderColor: cores.borderForte,
          padding: 12, borderRadius: 10, backgroundColor: cores.surface, color: cores.text, fontSize: 15 }} />
      {!!entrada && <Button label="Validar JSON" variant="secundario" disabled={salvando} onPress={() => analisar(entrada)} />}
      {!!erro && <Notice titulo="Confira a importação">{erro}</Notice>}
      {previa && (
        <Card>
          <Subtitle>{previa.title}</Subtitle>
          <Muted>{previa.examCode} · {previa.questions.length} {previa.questions.length === 1 ? 'questão' : 'questões'} · {previa.recommendedMinutes} min</Muted>
          <Body>{previa.questions[0].text}</Body>
          <Muted>O formato é válido. Confira o conteúdo e o gabarito antes de estudar.</Muted>
          <Button label="Salvar e abrir simulado" loading={salvando} onPress={salvar} />
        </Card>
      )}
      <Divider />
      <Subtitle>Crie um simulado com IA</Subtitle>
      <Body>Copie as instruções, substitua os campos entre colchetes e envie ao seu agente de IA. Cole a resposta aqui ou salve o arquivo com a extensão .json.</Body>
      <Button label="Copiar instruções para IA" onPress={() => copiar(instrucoes, 'Instruções e modelo copiados.')} />
      <Button label="Copiar JSON de exemplo" variant="secundario" onPress={() => copiar(exemplo, 'Exemplo copiado.')} />
      {!!aviso && <Text accessibilityLiveRegion="polite" style={{ color: cores.text }}>{aviso}</Text>}
      <Button label={mostrar ? 'Ocultar instruções' : 'Ver instruções e modelo'} variant="fantasma" onPress={() => setMostrar(!mostrar)} />
      {mostrar && <Text selectable style={{ color: cores.text, fontSize: 16, lineHeight: 24 }}>{instrucoes}</Text>}
    </Screen>
  );
}
