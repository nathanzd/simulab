import type { NomeIcone } from './Icone';

const check = 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M7 12l3 3 7-7';
const back = 'M15 5l-7 7 7 7';
const paths: Record<NomeIcone, string> = {
  voltar: back,
  marca: check,
  confirmado: check,
  sol: 'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4L19 5',
  lua: 'M21 14A9.5 9.5 0 0 1 10 3a9.2 9.2 0 1 0 11 11Z',
  busca: 'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6',
  fechar: 'M5 5l14 14M19 5L5 19',
  pessoa: 'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21a8 7 0 0 1 16 0',
  seta: 'M3 12h17m-7-7 7 7-7 7',
  estrela: 'M12 2l3 7 7 3-7 3-3 7-3-7-7-3 7-3Z',
  'chevron-back': back,
  'chevron-forward': 'M9 5l7 7-7 7',
  questoes: 'M3 6h1m4 0h13M3 12h1m4 0h13M3 18h1m4 0h13',
  tempo: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
};

export function Icone({ nome, tamanho = 20, cor }: { nome: NomeIcone; tamanho?: number; cor?: string }) {
  return (
    <svg aria-hidden="true" width={tamanho} height={tamanho} viewBox="0 0 24 24" fill="none"
      stroke={cor ?? 'currentColor'} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[nome]} />
    </svg>
  );
}
