/* Auditoria de qualidade dos .md de simulado.
   Uso:  node scripts/audit-simulado.mjs Simulados_AWS_SAA/Simulado_01.md [outro.md ...]
   Sem argumentos, audita todos os .md de Simulados_*.

   O que ele caça (os erros que mais aparecem na mao ao escrever questão):
     - formato quebrado (parser nao enxerga a questão / gabarito)
     - acentos e caracteres que o material nao usa
     - distrator que se elimina sozinho ("Nenhuma das alternativas", "sempre", "apenas")
     - gabarito sendo denunci pelo TAMANHO do texto
     - questão repetida dentro do arquivo ou entre arquivos
     - enunciado curto demais (decorativo) ou explicação rala */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseMarkdown } from './convert-md-to-json.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const BLUEPRINTS = {
  'SAA-C03': {
    minutos: 130,
    corte: 72,
    dominios: [
      { name: 'Design Secure Architectures', weight: 30, de: 1, ate: 19 },
      { name: 'Design Resilient Architectures', weight: 26, de: 20, ate: 36 },
      { name: 'Design High-Performing Architectures', weight: 24, de: 37, ate: 52 },
      { name: 'Design Cost-Optimized Architectures', weight: 20, de: 53, ate: 65 },
    ],
  },
  'CLF-C02': {
    minutos: 90,
    corte: 70,
    dominios: [
      { name: 'Cloud Concepts', weight: 26, de: 1, ate: 17 },
      { name: 'Security and Compliance', weight: 25, de: 18, ate: 34 },
      { name: 'Cloud Technology and Services', weight: 34, de: 35, ate: 57 },
      { name: 'Billing, Pricing, and Support', weight: 15, de: 58, ate: 65 },
    ],
  },
};

/* padroes que entregam a resposta de graca: "nenhuma das alternativas" so
   funciona quando as outras 3 SAO erradas de um jeito obvvio, e "sempre/nunca"
   em alternativa quase sempre marca o distrator errado. */
const PROIBIDOS = [
  /nenhuma das (alternativas|opcoes)/i,
  /todas as alternativas acima/i,
  /todos acima/i,
  /^\s*sem (resposta|acao|impacto)/i,
];

const ABSOLUTOS = /\b(sempre|nunca|jamais|exclusivamente|somente nunca|em nenhuma hipotese)\b/i;

/* enunciado decorativo: "Qual servico X faz Y?" sem cenario, sem requisito */
const ENUNCIADO_CURTO = 60;
const ENUNCIADO_BOM = 120;
const EXPL_MIN = 200;

const norm = (s) =>
  String(s)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9 ]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const semAcento = (s) => !/[\u00C0-\u024F]/.test(s);

const tokens = (s) => new Set(norm(s).split(' ').filter((w) => w.length > 3));

function jaccard(a, b) {
  const A = tokens(a);
  const B = tokens(b);
  let inter = 0;
  for (const w of A) if (B.has(w)) inter++;
  return inter / (A.size + B.size - inter || 1);
}

function auditar(rel, docs) {
  const problemas = [];
  const avisos = [];
  const P = (q, msg) => problemas.push(`Q${q}: ${msg}`);
  const A = (q, msg) => avisos.push(`Q${q}: ${msg}`);

  const raw = fs.readFileSync(path.join(ROOT, rel), 'utf8');
  const s = parseMarkdown(raw, { id: rel, sourceFile: rel });

  const bp = BLUEPRINTS[s.examCode];
  if (!bp) {
    problemas.push(`examCode "${s.examCode}" sem blueprint no auditor - ajuste BLUEPRINTS em audit-simulado.mjs`);
    return { problemas, avisos, qtd: s.questions.length };
  }

  if (s.questions.length !== 65) problemas.push(`total de questoes = ${s.questions.length} (esperado 65)`);
  if (s.recommendedMinutes !== bp.minutos) problemas.push(`tempo recomendado = ${s.recommendedMinutes} (esperado ${bp.minutos})`);
  if (s.passThreshold !== bp.corte) problemas.push(`passThreshold = ${s.passThreshold} (esperado ${bp.corte})`);
  if (s.warnings.length) s.warnings.forEach((w) => problemas.push(`parser: ${w}`));

  // cabecalho de dominio precisa bater com o blueprint da prova
  if (s.domains.length !== bp.dominios.length) {
    problemas.push(`dominios no cabecalho = ${s.domains.length} (esperado ${bp.dominios.length})`);
  } else {
    bp.dominios.forEach((esp, i) => {
      const d = s.domains[i];
      if (d.name !== esp.name || d.weight !== esp.weight) {
        problemas.push(`cabecalho D${i + 1} = "${d.name}" (${d.weight}%) - esperado "${esp.name}" (${esp.weight}%)`);
      }
    });
  }

  // faixa de numeros de cada dominio no corpo do arquivo
  for (const d of bp.dominios) {
    const qs = s.questions.filter((q) => q.domain === d.name).map((q) => q.id);
    if (!qs.length) {
      problemas.push(`dominio "${d.name}" sem questoes`);
      continue;
    }
    const esperado = d.ate - d.de + 1;
    if (qs.length !== esperado) {
      problemas.push(`"${d.name}" tem ${qs.length} questoes (esperado ${esperado})`);
    }
    const fora = qs.filter((n) => n < d.de || n > d.ate);
    if (fora.length) problemas.push(`"${d.name}" com questoes fora da faixa Q${d.de}-Q${d.ate}: ${fora.join(', ')}`);
  }

  const porLetra = { A: 0, B: 0, C: 0, D: 0 };
  let longasDemais = 0;
  let enunciadosCurtos = 0;

  for (const q of s.questions) {
    const n = q.id;

    if (!q.correctAnswer) {
      P(n, 'sem gabarito');
      continue;
    }
    porLetra[q.correctAnswer]++;

    if (q.options.length !== 4) P(n, `${q.options.length} alternativas (esperado 4)`);

    const textos = q.options.map((o) => o.text);
    if (new Set(textos.map(norm)).size !== textos.length) P(n, 'alternativas duplicadas');

    if (!semAcento(q.text)) P(n, 'enunciado com acento/caractere especial');
    textos.forEach((t) => {
      if (!semAcento(t)) P(n, `alternativa com acento: "${t}"`);
    });

    for (const t of [q.text, ...textos]) {
      for (const re of PROIBIDOS) if (re.test(t)) P(n, `padrao que entrega a resposta: "${t.slice(0, 60)}"`);
    }
    // absoluto fora da alternativa correta quase sempre marca distrator descartavel
    q.options.forEach((o) => {
      if (o.key !== q.correctAnswer && ABSOLUTOS.test(o.text)) A(n, `alternativo ${o.key} com absoluto: "${o.text.slice(0, 70)}"`);
    });

    if (q.text.length < ENUNCIADO_CURTO) {
      P(n, `enunciado curto demais (${q.text.length} chars) - sem cenario`);
    } else if (q.text.length < ENUNCIADO_BOM) {
      enunciadosCurtos++;
      A(n, `enunciado curto (${q.text.length} chars) - sem requisito numerico nem cenario`);
    }

    if (!q.explanation) P(n, 'sem explicacao');
    else {
      if (!semAcento(q.explanation)) P(n, 'explicacao com acento/caractere especial');
      if (q.explanation.length < EXPL_MIN) P(n, `explicacao rala (${q.explanation.length} chars, minimo ${EXPL_MIN})`);
      const letras = new Set(q.explanation.match(/\(([A-D])\)/g) || []);
      if (letras.size < 3) A(n, `explicacao so cita ${letras.size} das 4 alternativas - o padrao e analisar cada distrator`);
      if (/^\*\*/.test(q.explanation)) P(n, 'explicacao comeca com "**"');
    }

    // gabarito nao pode ser sistematicamente o texto mais longo
    const correta = q.options.find((o) => o.key === q.correctAnswer);
    if (correta) {
      const maior = Math.max(...textos.map((t) => t.length));
      if (correta.text.length > maior * 0.98) {
        const outras = textos.filter((t) => t !== correta.text);
        if (outras.every((t) => t.length < correta.text.length * 0.8)) longasDemais++;
      }
    }
  }

  const max = Math.max(...Object.values(porLetra));
  if (max > 30) avisos.push(`gabarito do .md concentrates em uma letra (${JSON.stringify(porLetra)}) - o embaralhador do conversor corrige, mas o material fica enviesado`);
  if (longasDemais > 26) avisos.push(`${longasDemais}/65 questoes com o gabarito como texto mais longo e mais especifico - vira dica`);
  if (enunciadosCurtos > 13) avisos.push(`${enunciadosCurtos}/65 enunciados abaixo de ${ENUNCIADO_BOM} chars - seems mais com o gabarito decorativo`);

  // repeticao dentro do proprio arquivo
  for (let i = 0; i < s.questions.length; i++) {
    for (let j = i + 1; j < s.questions.length; j++) {
      const sim = jaccard(s.questions[i].text, s.questions[j].text);
      if (sim > 0.72) P(j, `enunciado quase igual ao da Q${s.questions[i].id} (similaridade ${sim.toFixed(2)})`);
    }
  }

  // repeticao entre arquivos
  const chave = norm(s.questions.map((q) => q.text).join(' '));
  if (docs.has(chave)) P('-', `conteudo identico a ${docs.get(chave)}`);
  for (const [k, qn] of docs) {
    const outro = k.split(' | ')[1];
    const sim = jaccard(outro, norm(s.questions.map((q) => q.text).join(' ')));
    if (sim > 0.8) P('-', `repeticao de conteudo com ${qn} (similaridade ${sim.toFixed(2)})`);
  }
  if (!docs.has(chave)) {
    docs.set(rel + ' | ' + norm(s.questions.map((q) => q.text).join(' ')), rel);
  }

  return { problemas, avisos, qtd: s.questions.length };
}

const args = process.argv.slice(2);
let files = args;
if (!files.length) {
  files = [];
  for (const d of fs.readdirSync(ROOT, { withFileTypes: true })) {
    if (!d.isDirectory() || !/^Simulados_/i.test(d.name)) continue;
    for (const f of fs.readdirSync(path.join(ROOT, d.name))) {
      if (/^Simulado_.*\.md$/i.test(f)) files.push(`${d.name}/${f}`);
    }
  }
}
files.sort();

const docs = new Map();
let falhas = 0;
for (const rel of files) {
  const { problemas, avisos, qtd } = auditar(rel, docs);
  const tag = problemas.length ? 'FALHOU' : avisos.length ? 'avisos' : 'ok';
  console.log(`\n=== ${rel} (${qtd} questoes) [${tag}] ===`);
  for (const p of problemas) console.log('  ERRO  ' + p);
  for (const a of avisos) console.log('  aviso ' + a);
  if (!problemas.length && !avisos.length) console.log('  (nada a apontar)');
  if (problemas.length) falhas++;
}

console.log(`\n${files.length} arquivo(s) auditado(s), ${falhas} com erro.`);
process.exit(falhas ? 1 : 0);
