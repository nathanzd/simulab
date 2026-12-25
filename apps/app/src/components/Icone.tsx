import { useMemo } from 'react';
import Ionicons from '@expo/vector-icons/Ionicons';

export type NomeIcone =
  | 'voltar'
  | 'marca'
  | 'sol'
  | 'lua'
  | 'busca'
  | 'fechar'
  | 'confirmado'
  | 'pessoa'
  | 'seta'
  | 'estrela'
  | 'chevron-back'
  | 'chevron-forward'
  | 'questoes'
  | 'tempo';

const MAPA: Record<NomeIcone, string> = {
  voltar: 'chevron-back',
  marca: 'checkmark-circle',
  sol: 'sunny-outline',
  lua: 'moon-outline',
  busca: 'search-outline',
  fechar: 'close',
  confirmado: 'checkmark-circle',
  pessoa: 'person-outline',
  seta: 'arrow-forward',
  estrela: 'sparkles-outline',
  'chevron-back': 'chevron-back',
  'chevron-forward': 'chevron-forward',
  questoes: 'list-outline',
  tempo: 'time-outline',
};

export function Icone({
  nome,
  tamanho = 20,
  cor,
}: {
  nome: NomeIcone;
  tamanho?: number;
  cor?: string;
}) {
  const glifo = useMemo(() => MAPA[nome], [nome]);
  return <Ionicons name={glifo as any} size={tamanho} color={cor} />;
}