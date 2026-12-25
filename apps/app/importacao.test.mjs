import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { readFileSync, readdirSync } from 'node:fs';
import { validar, lerJSON } from './src/lib/formato.ts';

const ler = nome => readFileSync(new URL(nome, import.meta.url), 'utf8');
const exemplo = ler('./src/lib/modelo.json');

test('o modelo e o exemplo do prompt são importáveis e iguais', () => {
  const prompt = ler('../../docs/prompt-simulab.txt');
  assert.deepEqual(lerJSON(prompt.slice(prompt.indexOf('{'))), lerJSON(exemplo));
});

test('todos os simulados incluídos passam pela validação de importação', () => {
  for (const grupo of ['CCP', 'SAA']) {
    const pasta = '../../simulados/Simulados_AWS_' + grupo + '/';
    for (const nome of readdirSync(new URL(pasta, import.meta.url)).filter(n => n.endsWith('.json'))) {
      const raw = ler(pasta + nome);
      const simulado = lerJSON(raw);
      assert.deepEqual(simulado.questions, JSON.parse(raw).questions);
    }
  }
});

test('mensagens de erro apontam a questão inválida', () => {
  for (const [editar, erro] of [
    [q => q.correctAnswer = 'F', /Questão 1.*correctAnswer/],
    [q => q.options[1].key = 'A', /Questão 1.*key/],
    [q => q.options[1].text = q.options[0].text, /Questão 1.*repete/],
    [q => q.explanation = ' ', /Questão 1.*explanation/],
    [q => q.id = '__proto__', /Questão 1.*id/],
    [q => q.options = [], /Questão 1.*alternativas/],
  ]) {
    const p = JSON.parse(exemplo);
    editar(p.questions[0]);
    assert.throws(() => validar(p), erro);
  }
  const p = JSON.parse(exemplo);
  p.questions.push(p.questions[0]);
  assert.throws(() => validar(p), /Questão 2.*id/);
});

test('rejeita JSON quebrado, limites inválidos e provas incompletas', () => {
  const p = JSON.parse(exemplo);
  assert.throws(() => lerJSON('{'), /inválido/);
  assert.throws(() => lerJSON('á'.repeat(524289)), /1 MB/);
  assert.throws(() => validar({ ...p, recommendedMinutes: 0 }), /recommendedMinutes/);
  assert.throws(() => validar({ ...p, questions: [] }), /questions/);
  assert.throws(() => validar({ ...p, totalQuestions: 3 }), /totalQuestions/);
  assert.throws(() => validar({ ...p, questions: Array(201).fill(p.questions[0]) }), /200/);
});
