import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'simulados');

const OPT_RE = /^([A-Da-d])\)[\. ]?\s*(.*)$/;
const KEYS = ['A', 'B', 'C', 'D'];

/* PRNG deterministico (mulberry32) + hash de string: mesmo .md sempre gera
   o mesmo embaralhamento, entao converter de novo nao embaralha diferente. */
function hashSeed(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
function mulberry32(a) {
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* Realoca as alternativas para que a posicao da resposta nao siga a ordem do
   autor do .md (o material antigo tinha 43% de gabaritos em "B", e a correta
   era a alternativa mais longa em 82% dos casos - duas Messaging que davam o
   jogo de graca). A posicao alvo e round-robin, o que distribui as respostas
   em exatamente 25% por letra, e os distratores vao para as vagas restantes
   em ordem embaralhada, quebrando tambem a correlacao com o tamanho do texto. */
export function balanceOptions(questions, seedKey) {
  const rnd = mulberry32(hashSeed(seedKey || 'simulado'));
  let changed = 0;

  questions.forEach((q, idx) => {
    const opts = q.options;
    if (!Array.isArray(opts) || opts.length < 2) return;
    const correctIdx = opts.findIndex((o) => o.key === q.correctAnswer);
    if (correctIdx === -1) return;

    const slot = idx % opts.length;
    if (slot === correctIdx && opts.length > 1) {
      // ainda assim embaralha os distratores, senao a ordem interna denunciaria o gabarito
      const rest = opts.filter((_, i) => i !== correctIdx);
      for (let i = rest.length - 1; i > 0; i--) {
        const j = Math.floor(rnd() * (i + 1));
        [rest[i], rest[j]] = [rest[j], rest[i]];
      }
      let k = 0;
      q.options = opts.map((o, i) => {
        if (i === correctIdx) return o;
        return rest[k++];
      });
    } else {
      const correct = opts[correctIdx];
      const rest = opts.filter((_, i) => i !== correctIdx);
      for (let i = rest.length - 1; i > 0; i--) {
        const j = Math.floor(rnd() * (i + 1));
        [rest[i], rest[j]] = [rest[j], rest[i]];
      }
      const next = [];
      let k = 0;
      for (let i = 0; i < opts.length; i++) next.push(i === slot ? correct : rest[k++]);
      q.options = next;
    }

    const newKey = KEYS[slot] || q.options[slot].key;
    if (newKey !== q.correctAnswer) {
      q.correctAnswer = newKey;
      changed++;
    }

    /* A explicacao cita as alternativas por letra ("(B) falha porque...").
       Como o embaralhamento acabou de mudar a ordem, essas letras passariam a
       apontar para outro texto e a revisao ensinaria a coisa errada. Antes de
       reetiquetar, guarda o mapa letra antiga -> letra nova e reescreve as
       referencias da explicacao junto com as alternativas. */
    const remap = new Map();
    q.options.forEach((o, i) => remap.set(o.key, KEYS[i] || o.key));
    if (typeof q.explanation === 'string' && q.explanation) {
      q.explanation = q.explanation.replace(/\(([A-Da-d])\)/g, (m, letra) => {
        const nova = remap.get(letra.toUpperCase());
        return nova ? `(${nova})` : m;
      });
    }

    q.options = q.options.map((o, i) => ({ ...o, key: KEYS[i] || o.key }));
  });

  return changed;
}

export function parseMarkdown(content, { id = '', sourceFile = '' } = {}) {
  content = String(content).replace(/^\uFEFF/, '').replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  const lines = content.split('\n');

  const res = {
    id,
    sourceFile,
    title: '',
    examCode: '',
    recommendedMinutes: null,
    totalDeclared: null,
    passThreshold: null,
    passDescription: '',
    domains: [],
    questions: [],
    warnings: [],
  };

  const titleMatch = content.match(/^#\s+[^\n]+/m);
  if (titleMatch) res.title = titleMatch[0].replace(/^#\s+/, '').trim();
  const codeMatch = res.title.match(/\(([A-Z]{2,5}-[A-Z0-9]{2,4})\)/);
  if (codeMatch) res.examCode = codeMatch[1];

  const metaMatch = content.match(
    /^##\s+Total:\s*(\d+)\s+Quest[oõ]es\s*\|\s*Tempo Recomendado:\s*(\d+)\s*minutos/im,
  );
  if (metaMatch) {
    res.totalDeclared = parseInt(metaMatch[1], 10);
    res.recommendedMinutes = parseInt(metaMatch[2], 10);
  }

  const passMatch = content.match(/Pontua[cç][aã]o para aprova[cç][aã]o:\s*([^\n*]+)/i);
  if (passMatch) {
    res.passDescription = passMatch[1].trim();
    const pct = res.passDescription.match(/(\d+(?:\.\d+)?)\s*%/);
    if (pct) res.passThreshold = parseFloat(pct[1]);
  }

  const answerByNumber = new Map();
  const explanationByNumber = new Map();
  const questions = [];

  let inExplanations = false;
  let currentDomain = null;

  const questionHeader = (l) => /^###\s+Quest(?:ao|ão|a)\s+(\d+)\b/i.exec(l);
  const isSection = (l) => /^(###\s+|##\s+|---+)/.test(l);

  function parseBlock(start) {
    let j = start;
    const text = [];

    while (j < lines.length) {
      const l = lines[j].trim();
      if (isSection(l)) break;
      if (OPT_RE.test(l)) break;
      if (/^\*\*Resposta:/i.test(l)) break;
      if (l !== '') text.push(lines[j]);
      j++;
    }

    let options = null;
    if (j < lines.length && OPT_RE.test(lines[j].trim())) {
      options = [];
      while (j < lines.length) {
        const l = lines[j].trim();
        const om = l.match(OPT_RE);
        if (om) {
          options.push({ key: om[1].toUpperCase(), text: om[2].trim() });
          j++;
          continue;
        }
        if (l === '') {
          let k = j;
          while (k < lines.length && lines[k].trim() === '') k++;
          if (k < lines.length) {
            j = k;
            continue;
          }
          break;
        }
        break;
      }
    }

    let inlineAnswer = null;
    let inlineExpl = null;
    while (j < lines.length) {
      const l = lines[j].trim();
      const rm = l.match(/^\*\*Resposta:\s*([A-Da-d])/);
      // o `\**` consome o fecha-negrito de "**Explica[cç][aã]o:**"; sem ele o
      // `(.*)` engolia os asteriscos e a explicacao saia com "** " na frente
      const em = l.match(/^\*\*Explica[cç][aã]o:\s*\**\s*(.*)$/i);
      if (rm) inlineAnswer = rm[1].toUpperCase();
      if (em) inlineExpl = em[1].trim();
      if (rm || em) {
        j++;
        continue;
      }
      if (l === '') {
        let k = j;
        while (k < lines.length && lines[k].trim() === '') k++;
        if (k < lines.length && /^\*\*(Resposta|Explica[cç][aã]o):/i.test(lines[k].trim())) {
          j = k;
          continue;
        }
        break;
      }
      break;
    }

    return { text: text.join('\n').trim(), options, inlineAnswer, inlineExpl, end: j };
  }

  for (let i = 0; i < lines.length; i++) {
    const l = lines[i].trim();

    if (/^##\s+Explica[cç][oõ]es\b/i.test(l)) {
      inExplanations = true;
      continue;
    }
    if (/^##\s+Gabarito\b/i.test(l)) {
      inExplanations = false;
      continue;
    }

    const dm = l.match(/^##\s+DOM[IÍ]NIO\s+\d+:\s*(.+)$/i);
    if (dm && !inExplanations) {
      const nm = dm[1].match(/^(.+?)\s+\((\d+(?:\.\d+)?)%\)\s*$/);
      const name = nm ? nm[1].trim() : dm[1].trim();
      currentDomain = name;
      res.domains.push({ name, weight: nm ? parseFloat(nm[2]) : null });
      continue;
    }

    const qh = questionHeader(l);
    if (!qh) continue;

    const qn = parseInt(qh[1], 10);

    if (inExplanations) {
      const expl = [];
      let j = i + 1;
      while (j < lines.length) {
        const ll = lines[j].trim();
        if (questionHeader(ll) || /^##\s+/.test(ll) || /^---+/.test(ll)) break;
        if (ll !== '') expl.push(lines[j]);
        j++;
      }
      explanationByNumber.set(qn, expl.join('\n').trim());
      i = j - 1;
      continue;
    }

    const block = parseBlock(i + 1);
    i = block.end - 1;

    if (!block.options || block.options.length === 0) {
      res.warnings.push(`Q${qn}: alternativas nao encontradas`);
      continue;
    }
    questions.push({
      num: qn,
      domain: currentDomain || 'Geral',
      text: block.text,
      options: block.options,
      inlineAnswer: block.inlineAnswer,
      inlineExpl: block.inlineExpl,
    });
  }

  const gabaritoRe = /\|\s*(\d{1,3})\s*\|\s*([A-Da-d])\s*(?=\|)/g;
  let g;
  while ((g = gabaritoRe.exec(content)) !== null) {
    answerByNumber.set(parseInt(g[1], 10), g[2].toUpperCase());
  }

  for (const q of questions) {
    const correctAnswer = answerByNumber.get(q.num) || q.inlineAnswer || null;
    if (!correctAnswer) res.warnings.push(`Q${q.num}: resposta correta nao encontrada`);
    const explanation = q.inlineExpl || explanationByNumber.get(q.num) || null;
    if (!explanation) res.warnings.push(`Q${q.num}: sem explicacao`);
    res.questions.push({
      id: q.num,
      domain: q.domain,
      text: q.text,
      options: [...q.options].sort((a, b) => a.key.localeCompare(b.key)),
      correctAnswer,
      explanation,
    });
  }

  if (res.totalDeclared != null && res.questions.length !== res.totalDeclared) {
    res.warnings.push(
      `total declarado ${res.totalDeclared} != ${res.questions.length} questoes parseadas`,
    );
  }

  balanceOptions(res.questions, id);

  return res;
}

export function convertAll() {
  const entries = fs
    .readdirSync(ROOT, { withFileTypes: true })
    .filter((e) => e.isDirectory() && /^Simulados_/i.test(e.name));

  if (!fs.existsSync(OUT_DIR)) fs.mkdirSync(OUT_DIR, { recursive: true });

  let total = 0;
  for (const dir of entries) {
    const dirOut = path.join(OUT_DIR, dir.name);
    if (!fs.existsSync(dirOut)) fs.mkdirSync(dirOut, { recursive: true });

    const files = fs
      .readdirSync(path.join(ROOT, dir.name))
      .filter((f) => /^Simulado_.*\.md$/i.test(f));

    for (const file of files) {
      const content = fs.readFileSync(path.join(ROOT, dir.name, file), 'utf8');
      const base = file.replace(/\.md$/i, '');
      const id = `${dir.name}/${base}`;
      const parsed = parseMarkdown(content, { id, sourceFile: `${dir.name}/${file}` });

      const payload = {
        id: parsed.id,
        title: parsed.title,
        examCode: parsed.examCode,
        sourceFile: parsed.sourceFile,
        totalQuestions: parsed.questions.length,
        recommendedMinutes: parsed.recommendedMinutes,
        passThreshold: parsed.passThreshold,
        passDescription: parsed.passDescription,
        domains: parsed.domains,
        questions: parsed.questions,
      };

      fs.writeFileSync(path.join(dirOut, `${base}.json`), JSON.stringify(payload, null, 2), 'utf8');
      total++;
      console.log(`[OK] ${id}  ->  ${parsed.questions.length} questoes`);
      for (const w of parsed.warnings) console.log(`     aviso: ${w}`);
    }
  }
  console.log(`\nConcluido. ${total} simulados convertidos para ${OUT_DIR}`);
}

const isMain =
  process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) convertAll();