import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export const ROOT = path.resolve(__dirname, '..');
export const DATA_DIR = path.join(ROOT, 'data');
export const CERT_FILE = path.join(DATA_DIR, 'certifiers.json');

/* Paleta de cores por certificadora (fallback) */
export const CERT_COLORS = {
  aws: '#FF9900',
  microsoft: '#0078D4',
  itil: '#009A93',
  comptia: '#1B3A6B',
  google: '#4285F4',
  cisco: '#049FC9',
};

export const BUILT_IN = [
  {
    slug: 'aws',
    name: 'AWS',
    color: '#FF9900',
    icon: '/icons/aws.svg',
    mark: 'aw',
    certification: ['Cloud Practitioner', 'Solution Architect', 'SysOps Administrator', 'Developer'],
    examCode: ['CLF-C02', 'SAA-C03', 'SOA-C02', 'DVA-C02', 'DOP-C02', 'SAP-C02'],
  },
  {
    slug: 'microsoft',
    name: 'Microsoft',
    color: '#0078D4',
    icon: '/icons/microsoft.svg',
    mark: 'ms',
    certification: [
      'Azure Administrator',
      'Azure Fundamentals',
      'Azure Developer',
      'Azure AI Fundamentals',
      'Azure Network Engineer',
      'Microsoft 365 Admin',
    ],
    examCode: ['AZ-104', 'AZ-900', 'AZ-204', 'AZ-305', 'AI-900', 'DP-900', 'MS-900', 'PL-300'],
  },
  {
    slug: 'itil',
    name: 'ITIL / PeopleCert',
    color: '#009A93',
    icon: '/icons/itil.svg',
    mark: 'it',
    certification: ['ITIL 4 Foundation', 'ITIL 4 Managing Professional', 'ITIL 4 Strategic Leader'],
    examCode: ['ITIL 4'],
  },
  {
    slug: 'comptia',
    name: 'CompTIA',
    color: '#1B3A6B',
    icon: '/icons/comptia.svg',
    mark: 'c+',
    certification: [
      'A+',
      'Network+',
      'Security+',
      'Cloud+',
      'Project+',
      'DataSys+',
      'Server+',
      'CompTIA Linux+',
    ],
    examCode: ['A+', 'N10-009', 'SY0-701', 'CL0-002', 'PK0-005', 'DS0-001'],
  },
  {
    slug: 'google',
    name: 'Google Cloud',
    color: '#4285F4',
    icon: '/icons/google.svg',
    mark: 'g',
    certification: [
      'Cloud Digital Leader',
      'Associate Cloud Engineer',
      'Professional Cloud Architect',
      'Professional Cloud Developer',
      'Professional Data Engineer',
      'Professional Security Engineer',
    ],
    examCode: ['ACE', 'CDL', 'PCA', 'PDE'],
  },
  {
    slug: 'cisco',
    name: 'Cisco',
    color: '#049FC9',
    icon: '/icons/cisco.svg',
    mark: 'C',
    certification: [
      'CCNA',
      'CCNP Enterprise',
      'DevNet Associate',
      'CyberOps Associate',
      'Cisco Certified DevNet Specialist',
    ],
    examCode: ['200-301', '350-401', '200-901', '200-201'],
  },
  {
    slug: 'pmi',
    name: 'PMI',
    color: '#00386A',
    mark: 'p',
    certification: ['PMP', 'CAPM', 'PMI-ACP', 'PMI-RMP', 'PgMP'],
    examCode: ['PMP', 'CAPM', 'PMI-ACP'],
  },
  {
    slug: 'oracle',
    name: 'Oracle',
    color: '#E43C00',
    mark: 'o',
    certification: ['Oracle Cloud Infrastructure', 'Oracle Database', 'Java'],
    examCode: ['1Z0-1085', '1Z0-071', '1Z0-819'],
  },
];

const OTHER = {
  slug: 'outros',
  name: 'Outras certificadoras',
  color: '#64748b',
  mark: '?',
};

let customCache = null;

export function loadCertifiers() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  let custom = [];
  if (!fs.existsSync(CERT_FILE)) {
    fs.writeFileSync(
      CERT_FILE,
      JSON.stringify({ version: 1, builtin: BUILT_IN.map((c) => c.slug), custom: [] }, null, 2),
      'utf8',
    );
  } else {
    try {
      custom = JSON.parse(fs.readFileSync(CERT_FILE, 'utf8')).custom || [];
    } catch (e) {
      custom = [];
    }
  }
  customCache = { builtin: BUILT_IN, custom, loadedAt: Date.now() };
  return mergeBuiltin(custom);
}

function mergeBuiltin(custom) {
  const have = new Set(BUILT_IN.map((c) => c.slug));
  const out = BUILT_IN.map((c) => ({ ...c }));
  custom.forEach((c) => {
    if (have.has(c.slug)) return;
    out.push({ ...c });
  });
  out.push({ ...OTHER });
  return out;
}

export function listCertifiers() {
  return (customCache ? mergeBuiltin(customCache.custom) : loadCertifiers()).map(({ suggestions, ...c }) =>
    stripSuggestions(c),
  );
}

function stripSuggestions(c) {
  const out = { ...c };
  delete out.certification;
  delete out.examCode;
  return out;
}

export function getCertifier(slug) {
  const items = customCache ? mergeBuiltin(customCache.custom) : loadCertifiers();
  return items.find((c) => c.slug === slug) || null;
}

export function inferCertifier({ title, examCode, certifierName } = {}) {
  const items = customCache ? mergeBuiltin(customCache.custom) : loadCertifiers();
  const cname = String(certifierName ?? '').trim().toLowerCase();
  const code = String(examCode ?? '').trim().toUpperCase();
  const t = String(title ?? '').trim().toLowerCase();

  let c = cname
    ? items.find((x) => x.slug === cname) ||
      items.find((x) => x.name.toLowerCase() === cname) ||
      items.find((x) => x.name.toLowerCase().includes(cname)) ||
      null
    : null;
  if (!c && code) {
    c =
      items.find((x) => (x.examCode || []).some((e) => e.toUpperCase() === code)) ||
      items.find((x) => (x.examCode || []).some((e) => code.startsWith(e.toUpperCase()))) ||
      null;
  }
  if (!c && t) {
    c =
      items.find((x) => x.slug === t || t.includes(x.slug)) ||
      items.find((x) => t.includes(x.name.toLowerCase())) ||
      items.find((x) => (x.certification || []).some((name) => t.includes(name.toLowerCase()))) ||
      null;
  }
  return c ? c.slug : 'outros';
}

export function resolveCertifier(name) {
  const items = customCache ? mergeBuiltin(customCache.custom) : loadCertifiers();
  const n = String(name || '').trim().toLowerCase();
  if (!n) return null;
  return (
    items.find((c) => c.slug === n) ||
    items.find((c) => c.name.toLowerCase() === n) ||
    items.find((c) => c.name.toLowerCase().includes(n)) ||
    null
  );
}

export function suggestionsFor(slug, key) {
  const c = getCertifier(slug);
  if (!c) return [];
  return (c[key] || []).map((v) => ({ value: v }));
}

export function addCertifier({ name, color }) {
  const n = String(name || '').trim();
  if (!n) throw new Error('Informe o nome da certificadora.');
  const slug = slugifyName(n);
  const items = customCache ? customCache.custom : [];
  if (getCertifier(slug) || getCertifier(n)) {
    throw new Error('Essa certificadora ja existe.');
  }
  const entry = {
    slug,
    name: n,
    color: color || '#555f6d',
    mark: inititals(n),
    certification: [],
    examCode: [],
  };
  items.push(entry);
  saveCustom(items);
  customCache = { builtin: BUILT_IN, custom: items, loadedAt: Date.now() };
  return entry;
}

function saveCustom(items) {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(
    CERT_FILE,
    JSON.stringify({ version: 1, builtin: BUILT_IN.map((c) => c.slug), custom: items }, null, 2),
    'utf8',
  );
}

export function slugifyName(s) {
  return String(s)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/&/g, 'e')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 40);
}

export function inititals(s) {
  return String(s)
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
}
