export const TAMANHO_MAXIMO = 1024 * 1024;

function objeto(valor: unknown, campo: string): Record<string, unknown> {
  if (!valor || typeof valor !== 'object' || Array.isArray(valor)) {
    throw new Error(`${campo} deve ser um objeto JSON.`);
  }
  return valor as Record<string, unknown>;
}

function texto(valor: unknown, campo: string, max: number) {
  if (typeof valor !== 'string' || !valor.trim() || valor.trim().length > max) {
    throw new Error(`${campo} deve ter entre 1 e ${max} caracteres.`);
  }
  return valor.trim();
}

export function validar(dados: unknown) {
  const p = objeto(dados, 'O simulado');
  const title = texto(p.title, 'title', 120);
  const examCode = texto(p.examCode, 'examCode', 32);
  const recommendedMinutes = p.recommendedMinutes;
  if (typeof recommendedMinutes !== 'number' || !Number.isInteger(recommendedMinutes) ||
      recommendedMinutes < 1 || recommendedMinutes > 600) {
    throw new Error('recommendedMinutes deve ser um número inteiro de 1 a 600.');
  }
  if (!Array.isArray(p.questions) || !p.questions.length || p.questions.length > 200) {
    throw new Error('questions deve conter de 1 a 200 questões.');
  }
  if (p.totalQuestions !== undefined && p.totalQuestions !== p.questions.length) {
    throw new Error('totalQuestions deve corresponder ao número de questões.');
  }
  const ids = new Set<number>();
  const questions = p.questions.map((valor: unknown, indice: number) => {
    const nome = `Questão ${indice + 1}`;
    const q = objeto(valor, nome);
    const id = q.id;
    if (typeof id !== 'number' || !Number.isSafeInteger(id) || id < 1 || ids.has(id)) {
      throw new Error(`${nome} precisa de um id inteiro positivo e único.`);
    }
    ids.add(id);
    const domain = texto(q.domain, `${nome}, domain`, 100);
    const text = texto(q.text, `${nome}, text`, 5000);
    if (!Array.isArray(q.options) || q.options.length < 2 || q.options.length > 6) {
      throw new Error(`${nome} precisa de 2 a 6 alternativas em options.`);
    }
    const vistas = new Set<string>();
    const options = q.options.map((valor: unknown, j: number) => {
      const key = 'ABCDEF'[j];
      const rotulo = `${nome}, alternativa ${key}`;
      const opcao = objeto(valor, rotulo);
      if (opcao.key !== key) throw new Error(`${rotulo} deve ter key igual a "${key}".`);
      const text = texto(opcao.text, rotulo, 1500);
      const normal = text.toLowerCase().replace(/\s+/g, ' ');
      if (vistas.has(normal)) throw new Error(`${rotulo} repete outra alternativa.`);
      vistas.add(normal);
      return { key, text };
    });
    const correctAnswer = q.correctAnswer;
    if (typeof correctAnswer !== 'string' || !options.some(o => o.key === correctAnswer)) {
      throw new Error(`${nome}, correctAnswer deve indicar a letra de uma das alternativas.`);
    }
    const explanation = texto(q.explanation, `${nome}, explanation`, 6000);
    return { id, domain, text, options, correctAnswer, explanation };
  });
  return { title, examCode, recommendedMinutes, questions };
}

export type Importado = ReturnType<typeof validar>;

export function lerJSON(conteudo: string) {
  if (conteudo.length > TAMANHO_MAXIMO || new TextEncoder().encode(conteudo).length > TAMANHO_MAXIMO) throw new Error('O limite é de 1 MB por arquivo.');
  let dados: unknown;
  try {
    dados = JSON.parse(conteudo.trim());
  } catch {
    throw new Error('JSON inválido. Confira as aspas e vírgulas e remova blocos de Markdown.');
  }
  return validar(dados);
}
