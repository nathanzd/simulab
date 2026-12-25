import AsyncStorage from '@react-native-async-storage/async-storage';
import type { PraticaSimulado } from './catalogo';
import { limparProgresso } from './progress';

import { lerJSON, type Importado } from './formato';

const PREFIXO = 'simulab.importado.v1:';
function converter(p: Importado, slug: string): PraticaSimulado {
  return {
    slug, title: p.title, exam_code: p.examCode, exam_name: 'Meus simulados',
    recommended_minutes: p.recommendedMinutes, question_count: p.questions.length,
    total_available: p.questions.length,
    questions: p.questions.map((q, position) => ({
      ...q, id: String(q.id), position, area_code: null, area_label: q.domain, type: 'multipla_escolha',
    })),
  };
}

export async function carregarImportado(slug: string) {
  if (!/^local-[a-z0-9-]+$/.test(slug)) return null;
  const bruto = await AsyncStorage.getItem(PREFIXO + slug);
  return bruto ? converter(lerJSON(bruto), slug) : null;
}

export async function listarImportados() {
  const chaves = (await AsyncStorage.getAllKeys()).filter(k => k.startsWith(PREFIXO)).sort().reverse();
  const itens = await Promise.all(chaves.map(k =>
    carregarImportado(k.slice(PREFIXO.length)).catch(() => null)));
  return itens.filter((p): p is PraticaSimulado => p !== null);
}

export async function salvarImportado(p: Importado) {
  const bruto = JSON.stringify(p);
  const existentes = await listarImportados();
  for (const item of existentes) {
    if (item.title === p.title && await AsyncStorage.getItem(PREFIXO + item.slug) === bruto) {
      return item.slug;
    }
  }
  const slug = 'local-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 9);
  await AsyncStorage.setItem(PREFIXO + slug, bruto);
  return slug;
}

export async function excluirImportado(slug: string) {
  if (!slug.startsWith('local-')) return;
  await AsyncStorage.removeItem(PREFIXO + slug);
  await limparProgresso(slug);
}
