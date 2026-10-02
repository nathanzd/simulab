import fs from 'node:fs';
import path from 'node:path';
import { normalize } from './normalize.js';
import { inferCertifier, resolveCertifier, addCertifier, getCertifier, ROOT } from './certifiers.js';

const SIM = path.join(ROOT, 'simulados');

function slugifyName(value, max = 40) {
  const s = String(value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[\\/:*?"<>|()[\]]/g, '')
    .replace(/\s+/g, '_')
    .replace(/_+/g, '_')
    .replace(/^_+|_+$/g, '');
  return (s || 'Simulado').slice(0, max);
}

function listSimulados() {
  const out = [];
  if (!fs.existsSync(SIM)) return out;
  const dirs = fs.readdirSync(SIM, { withFileTypes: true });
  for (const d of dirs) {
    if (!d.isDirectory()) continue;
    const full = path.join(SIM, d.name);
    const files = fs.readdirSync(full).filter((f) => f.endsWith('.json'));
    for (const f of files) {
      try {
        const data = JSON.parse(fs.readFileSync(path.join(full, f), 'utf8'));
        const certifier =
          data.certifier ||
          inferCertifier({ title: data.title, examCode: data.examCode, certifierName: data.certificadora });
        out.push({
          id: data.id || `${d.name}/${f.replace(/\.json$/, '')}`,
          title: data.title || f,
          examCode: data.examCode || '',
          certification: data.certification || '',
          certifier,
          totalQuestions: data.totalQuestions ?? data.questions?.length ?? 0,
          recommendedMinutes: data.recommendedMinutes ?? null,
          passThreshold: data.passThreshold ?? null,
          domains: data.domains || [],
        });
      } catch (err) {
        out.push({ id: `${d.name}/${f}`, title: f, error: String(err.message) });
      }
    }
  }
  return out;
}

function getSimulado(id) {
  const seg = id
    .split('/')
    .map((s) => s.replace(/\.\./g, '').replace(/\\/g, ''))
    .join(path.sep);
  const rel = seg.endsWith('.json') ? seg : `${seg}.json`;
  const file = safeSimPath(rel);
  if (!file || !fs.existsSync(file) || !fs.statSync(file).isFile()) return null;
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

function safeSimPath(rel) {
  const target = path.resolve(SIM, rel);
  if (target !== SIM && !target.startsWith(SIM + path.sep)) return null;
  return target;
}

function resolveOrCreateCertifier(explicit, color) {
  if (!explicit) return 'outros';
  const found = resolveCertifier(explicit);
  if (found) return found.slug;
  try {
    return addCertifier({ name: explicit, color }).slug;
  } catch (e) {
    const again = resolveCertifier(explicit);
    return again ? again.slug : 'outros';
  }
}

export function saveSimulado(body) {
  const n = normalize(body);
  if (!n.ok) return { ok: false, errors: n.errors };

  const sim = n.data;
  const cert = getCertifier(
    resolveOrCreateCertifier(sim.certifier, body.certifierColor || body.certificadoraCor),
  );

  const folderBase = slugifyName([cert.name, sim.certification || sim.examCode || 'Certificacao'].filter(Boolean).join(' '));
  const folderDir = path.join(SIM, folderBase);
  fs.mkdirSync(folderDir, { recursive: true });

  const stems = fs.existsSync(folderDir)
    ? fs.readdirSync(folderDir).filter((f) => f.endsWith('.json')).map((f) => f.replace(/\.json$/, ''))
    : [];
  const fileBase = suggestFilename(body, folderDir, stems);
  const id = `${folderBase}/${fileBase}`;

  const payload = {
    id,
    title: sim.title,
    certification: sim.certification || sim.title.replace(/\(.*\)/, '').trim(),
    certifier: cert.slug,
    certifierName: cert.name,
    examCode: sim.examCode,
    totalQuestions: sim.questions.length,
    recommendedMinutes: sim.recommendedMinutes,
    passThreshold: sim.passThreshold,
    passDescription: sim.passDescription,
    domains: sim.domains,
    questions: sim.questions,
    savedAt: new Date().toISOString(),
  };

  fs.writeFileSync(path.join(folderDir, `${fileBase}.json`), JSON.stringify(payload, null, 2), 'utf8');

  return {
    ok: true,
    entry: {
      id,
      title: payload.title,
      examCode: payload.examCode,
      certification: payload.certification,
      certifier: payload.certifier,
      totalQuestions: payload.totalQuestions,
      recommendedMinutes: payload.recommendedMinutes,
      passThreshold: payload.passThreshold,
    },
    file: `${folderBase}/${fileBase}.json`,
  };
}

function suggestFilename(body, folderDir, stems) {
  const custom = slugifyName(body.filename || body.name);
  const wanted = custom && custom !== 'Simulado' ? custom : 'Simulado_01';
  if (!stems.includes(wanted)) return wanted;
  let i = 1;
  while (stems.includes(`Simulado_${String(i).padStart(2, '0')}`)) i++;
  return `Simulado_${String(i).padStart(2, '0')}`;
}

export { listSimulados, getSimulado, SIM, slugifyName };
export { listCertifiers, addCertifier } from './certifiers.js';