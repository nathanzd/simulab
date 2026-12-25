import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseMarkdown } from '../scripts/convert-md-to-json.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

function readSim(rel) {
  return fs.readFileSync(path.join(ROOT, rel), 'utf8');
}

/* Extrai do proprio .md a alternativa correta (letra -> texto) para comparar
   com o resultado do parser. Como o conversor embaralha as alternativas, o
   teste nao pode olhar a posicao: ele valida o TEXTO que ficou marcado como
   gabarito, o que garante que o embaralhamento nao alterou o conteudo. */
function gabaritoDoMarkdown(content) {
  const out = new Map();
  const blocos = content.split(/^###\s+Quest[aã]o\s+/m).slice(1);
  for (const b of blocos) {
    const num = parseInt(/^(\d+)/.exec(b)[1], 10);
    const alternativas = [...b.matchAll(/^([A-D])\)\s*(.+)$/gm)].map((m) => [m[1], m[2].trim()]);
    const letra = /\*\*Resposta:\s*([A-D])\b/i.exec(b);
    if (!letra || alternativas.length === 0) continue;
    const texto = alternativas.find(([k]) => k === letra[1].toUpperCase());
    if (texto) out.set(num, texto[1]);
  }
  // gabarito em tabela: | 12 | C |
  for (const m of content.matchAll(/\|\s*(\d{1,3})\s*\|\s*([A-Da-d])\s*(?=\|)/g)) {
    const num = parseInt(m[1], 10);
    if (out.has(num)) continue;
    const bloco = blocos.find((b) => parseInt(/^(\d+)/.exec(b)[1], 10) === num);
    if (!bloco) continue;
    const alts = [...bloco.matchAll(/^([A-D])\)\s*(.+)$/gm)];
    const achada = alts.find((a) => a[1].toUpperCase() === m[2].toUpperCase());
    if (achada) out.set(num, achada[2].trim());
  }
  return out;
}

function correta(q) {
  return q.options.find((o) => o.key === q.correctAnswer).text;
}

test('converte Simulado_01 (CCP) corretamente', () => {
  const md = readSim('Simulados_AWS_CCP/Simulado_01.md');
  const s = parseMarkdown(md);

  assert.equal(s.questions.length, 65);
  assert.equal(s.recommendedMinutes, 90);
  assert.equal(s.passThreshold, 70);
  assert.equal(s.examCode, 'CLF-C02');
  assert.equal(s.domains.length, 4);
  assert.match(s.title, /Cloud Practitioner/);

  const byId = new Map(s.questions.map((q) => [q.id, q]));
  const gab = gabaritoDoMarkdown(md);

  // o gabarito continua sendo o mesmo TEXTO do .md, so mudou de letra
  for (const q of s.questions) {
    assert.equal(correta(q), gab.get(q.id), `Q${q.id}: gabarito alterado pelo embaralhamento`);
  }

  assert.match(correta(byId.get(1)), /capacidade do ambiente conforme a demanda real/);
  assert.equal(byId.get(1).options.length, 4);
  assert.equal(byId.get(1).domain, 'Cloud Concepts');
  assert.ok(byId.get(1).explanation.length > 0);
});

test('embaralhamento equilibra as posicoes do gabarito', () => {
  for (const rel of ['Simulados_AWS_CCP/Simulado_01.md', 'Simulados_AWS_SAA/Simulado_01.md']) {
    const s = parseMarkdown(readSim(rel));
    const dist = { A: 0, B: 0, C: 0, D: 0 };
    for (const q of s.questions) dist[q.correctAnswer]++;
    // round-robin: 65 questoes => 17/16/16/16, nunca 43% numa so letra
    for (const k of ['A', 'B', 'C', 'D']) {
      assert.ok(dist[k] >= 16 && dist[k] <= 17, `${rel}: letra ${k} com ${dist[k]}`);
    }
  }
});

test('embaralhamento e deterministico', () => {
  const md = readSim('Simulados_AWS_CCP/Simulado_01.md');
  const a = parseMarkdown(md, { id: 'X/Simulado_01' });
  const b = parseMarkdown(md, { id: 'X/Simulado_01' });
  // mesma semente => resultado identico
  assert.deepEqual(
    a.questions.map((q) => q.correctAnswer),
    b.questions.map((q) => q.correctAnswer),
  );
  assert.deepEqual(
    a.questions.map((q) => q.options.map((o) => o.text)),
    b.questions.map((q) => q.options.map((o) => o.text)),
  );

  // a posicao do gabarito e round-robin (igual em qualquer semente), mas a
  // ordem dos distratores muda - e o que impede de decorar a sequencia
  const c = parseMarkdown(md, { id: 'Y/Simulado_01' });
  assert.deepEqual(
    a.questions.map((q) => q.correctAnswer),
    c.questions.map((q) => q.correctAnswer),
  );
  const iguais = a.questions.filter(
    (q, i) => JSON.stringify(q.options.map((o) => o.text)) === JSON.stringify(c.questions[i].options.map((o) => o.text)),
  ).length;
  assert.ok(iguais < a.questions.length, 'sementes diferentes produziram a mesma ordem de alternativas');
});

test('converte Simulado_01 (SAA) com gabarito e explicacoes', () => {
  const md = readSim('Simulados_AWS_SAA/Simulado_01.md');
  const s = parseMarkdown(md);

  assert.equal(s.questions.length, 65);
  assert.equal(s.recommendedMinutes, 130);
  assert.equal(s.passThreshold, 72);
  assert.equal(s.examCode, 'SAA-C03');
  assert.equal(s.domains.length, 4);

  const byId = new Map(s.questions.map((q) => [q.id, q]));

  // alternativas embaralhadas foram normalizadas para A..D mantendo o texto
  for (const q of s.questions) {
    assert.deepEqual(q.options.map((o) => o.key), ['A', 'B', 'C', 'D']);
  }

  // o texto de cada gabarito bate com o .md
  const gab = gabaritoDoMarkdown(md);
  for (const q of s.questions) {
    assert.equal(correta(q), gab.get(q.id), `Q${q.id}: gabarito alterado pelo embaralhamento`);
  }

  // toda questao tem explicacao util
  for (const q of s.questions) {
    assert.ok(q.explanation && q.explanation.length > 150, `Q${q.id}: explicacao curta ou ausente`);
    assert.ok(
      /\([A-D]\)/.test(q.explanation),
      `Q${q.id}: explicacao nao cita nenhuma alternativa por letra`,
    );
  }
});

test('embaralhamento reetiqueta as letras citadas na explicacao', () => {
  /* Regressao: a explicacao analisa os distratores por letra - "(B) falha
     porque...". O balanceOptions muda a ordem das alternativas, entao sem
     reetiquetar o (B) passaria a apontar para o texto de outra alternativa e a
     revisao do simulado ensinaria a coisa errada. Aqui conferimos que, depois
     do embaralhamento, cada letra citada ainda leva ao MESMO TEXTO que a
     letra citada levava no .md do autor. */
  const alvos = [
    'Simulados_AWS_CCP/Simulado_01.md',
    'Simulados_AWS_SAA/Simulado_01.md',
    'Simulados_AWS_SAA/Simulado_03.md',
    'Simulados_AWS_SAA/Simulado_05.md',
  ];

  for (const rel of alvos) {
    const md = readSim(rel);
    const s = parseMarkdown(md, { id: rel });

    // alternativa por letra e explicacao, tal como estao no .md do autor
    const original = new Map();
    for (const b of md.split(/^###\s+Quest[aã]o\s+/m).slice(1)) {
      const num = parseInt(/^(\d+)/.exec(b)[1], 10);
      const alts = {};
      for (const m of b.matchAll(/^([A-D])\)\s*(.+)$/gm)) alts[m[1]] = m[2].trim();
      const expl = /\*\*Explica[cç][aã]o:\**\s*(.+)$/im.exec(b);
      original.set(num, { alts, expl: expl ? expl[1].trim() : '' });
    }

    for (const q of s.questions) {
      const antes = original.get(q.id);
      assert.ok(
        /\([A-D]\)/.test(antes.expl),
        `${rel} Q${q.id}: .md sem referencia de alternativa`,
      );

      // o texto que cada letra citada alcanca tem de ser o mesmo dos dois lados
      // (algumas explicacoes citam a mesma alternativa mais de uma vez)
      const letrasAntes = [...new Set(antes.expl.match(/\(([A-D])\)/g) || [])].map((x) => x[1]);
      const textosAntes = letrasAntes.map((L) => antes.alts[L]).sort();
      const letrasDepois = [...new Set(q.explanation.match(/\(([A-D])\)/g) || [])].map((x) => x[1]);
      const textosDepois = letrasDepois.map((L) => q.options.find((o) => o.key === L).text).sort();

      assert.deepEqual(
        textosDepois,
        textosAntes,
        `${rel} Q${q.id}: apos o embaralhamento a letra citada na explicacao aponta para outro texto`,
      );
    }
  }
});

test('explicacao inline nao carrega o fecha-negrito do markdown', () => {
  /* Regressao: o parser lia "**Explicacao:** texto" com um (.*) guloso que
     engolia o "**" do fecha-negrito, e a explicacao chegava ao app com "** "
     na frente. O material sem acento nao tem por que exibir asterisco. */
  for (const rel of [
    'Simulados_AWS_CCP/Simulado_01.md',
    'Simulados_AWS_SAA/Simulado_01.md',
    'Simulados_AWS_SAA/Simulado_05.md',
  ]) {
    const s = parseMarkdown(readSim(rel));
    for (const q of s.questions) {
      assert.ok(
        !/^\*\*|^\s|\*\*\s*$/.test(q.explanation || ''),
        `${rel} Q${q.id}: explicacao com marcador de markdown -> "${(q.explanation || '').slice(0, 20)}"`,
      );
    }
  }
});

test('todos os simulados convertem com total consistente e respostas completas', () => {
  const simulados = [
    'Simulados_AWS_CCP/Simulado_01.md',
    'Simulados_AWS_CCP/Simulado_02.md',
    'Simulados_AWS_CCP/Simulado_03.md',
    'Simulados_AWS_CCP/Simulado_04.md',
    'Simulados_AWS_CCP/Simulado_05.md',
    'Simulados_AWS_SAA/Simulado_01.md',
    'Simulados_AWS_SAA/Simulado_02.md',
    'Simulados_AWS_SAA/Simulado_03.md',
    'Simulados_AWS_SAA/Simulado_04.md',
    'Simulados_AWS_SAA/Simulado_05.md',
  ];

  for (const rel of simulados) {
    if (!fs.existsSync(path.join(ROOT, rel))) continue;
    const s = parseMarkdown(readSim(rel));
    assert.equal(s.totalDeclared, s.questions.length, `${rel}: total inconsistente`);
    assert.ok(
      s.questions.every((q) => q.correctAnswer),
      `${rel}: faltando respostas`,
    );
    assert.ok(
      s.questions.every((q) => q.options.length >= 2),
      `${rel}: alternativas insuficientes`,
    );
  }
});
test('conteúdo publicado preserva o texto, o gabarito e as referências da fonte revisada', () => {
  for (const grupo of ['CCP', 'SAA']) {
    const pasta = 'Simulados_AWS_' + grupo;
    for (const nome of fs.readdirSync(path.join(ROOT, pasta)).filter(n => /^Simulado_\d+\.md$/.test(n))) {
      const id = pasta + '/' + nome.slice(0, -3);
      const fonte = parseMarkdown(readSim(id + '.md'), { id });
      const publicado = JSON.parse(readSim('simulados/' + id + '.json'));
      assert.deepEqual(fonte.warnings, [], id);
      assert.deepEqual(publicado.questions, fonte.questions, id);
      assert.deepEqual(publicado.domains, fonte.domains, id);
      assert.equal(publicado.recommendedMinutes, fonte.recommendedMinutes, id);
      assert.equal(publicado.passDescription, fonte.passDescription, id);
    }
  }
});
