import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const root = fileURLToPath(new URL('../simulados/', import.meta.url));
const provas = [];
for (const pasta of ['Simulados_AWS_CCP', 'Simulados_AWS_SAA']) {
  for (const arquivo of readdirSync(join(root, pasta)).filter(f => /^Simulado_\d+\.json$/.test(f)).sort()) {
    const prova = JSON.parse(readFileSync(join(root, pasta, arquivo), 'utf8'));
    if (!prova.questions.length || prova.questions.length !== prova.totalQuestions) throw Error(prova.id);
    for (const q of prova.questions) {
      if (!q.explanation?.trim() || q.options.filter(o => o.key === q.correctAnswer).length !== 1)
        throw Error(`Gabarito inválido em ${prova.id}, questão ${q.id}`);
    }
    provas.push(prova);
  }
}
writeFileSync(new URL('../apps/app/src/lib/provas.json', import.meta.url), JSON.stringify(provas));

const prompt = readFileSync(new URL('../docs/prompt-simulab.txt', import.meta.url), 'utf8').trim();
writeFileSync(new URL('../apps/app/src/lib/prompt.json', import.meta.url), JSON.stringify({ prompt }));
