import test from 'node:test';
import assert from 'node:assert/strict';
import { normalize } from '../lib/normalize.js';

test('normalize aceita formato canonico', () => {
  const r = normalize({
    title: 'AWS CCP - Teste',
    examCode: 'CLF-C02',
    certifier: 'aws',
    certification: 'Cloud Practitioner',
    domains: [{ name: 'Cloud Concepts', weight: 24 }],
    questions: [
      {
        text: 'O que e o AWS S3?',
        options: [
          { key: 'A', text: 'Armazenamento de objetos' },
          { key: 'B', text: 'Banco relacional' },
        ],
        correctAnswer: 'A',
        explanation: 'S3 armazena objetos.',
      },
    ],
  });

  assert.equal(r.ok, true);
  assert.equal(r.data.questions.length, 1);
  assert.equal(r.data.questions[0].correctAnswer, 'A');
  assert.equal(r.data.examCode, 'CLF-C02');
  assert.equal(r.data.certifier, 'aws');
});

test('normalize aceita alias em portugues (perguntas/fonte alternativas/resposta)', () => {
  const r = normalize({
    certificadora: 'AWS',
    certificacao: 'Cloud Practitioner',
    questoes: [
      {
        enunciado: 'Qual servico roda servidores virtuais?',
        alternativas: [
          { chave: 'A', texto: 'EC2' },
          { chave: 'B', texto: 'RDS' },
        ],
        resposta: 'A',
        comentario: 'EC2 e maquina virtual.',
      },
    ],
  });

  assert.equal(r.ok, true);
  assert.equal(r.data.questions[0].options[0].key, 'A');
  assert.equal(r.data.questions[0].correctAnswer, 'A');
  assert.equal(r.data.certifier, 'AWS');
});

test('normalize rejeita JSON sem questoes', () => {
  const r = normalize({ title: 'Vazio', questions: [] });
  assert.equal(r.ok, false);
  assert.ok(r.errors.some((e) => /quest/i.test(e)));
});

test('normalize rejeita resposta que nao bate com nenhuma alternativa', () => {
  const r = normalize({
    questions: [
      {
        text: 'X?',
        options: ['A', 'B', 'C'],
        answer: 'Z',
      },
    ],
  });
  assert.equal(r.ok, false);
  assert.ok(r.errors.some((e) => /correta/.test(e)));
});

test('normalize aceita array de questoes como entrada', () => {
  const r = normalize([
    { text: 'Q1?', options: ['Sim', 'Nao'], correctAnswer: 'B' },
  ]);
  assert.equal(r.ok, true);
  assert.equal(r.data.questions.length, 1);
});
