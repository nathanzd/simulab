'use strict';

import { normalize } from '/lib/normalize.js';

const HOME = 'view-home';
const ADD = 'view-add';
const EXAM = 'view-exam';
const RESULT = 'view-result';
const VIEWS = [HOME, ADD, EXAM, RESULT];
const KEY = 'simulado_progress_v1';
const THEME_KEY = 'simulados_theme';
const OTHER_CERT = { slug: 'outros', name: 'Outros', color: '#94a3b8', icon: null, mark: '?', suggestions: [] };

const $ = (id) => document.getElementById(id);

const state = {
  sim: null,
  idx: 0,
  answers: {},
  flagged: new Set(),
  deadline: null,
  timeTotal: null,
  tick: null,
  finished: false,
};

/* acervo */
let certifiers = [];
let catalog = [];
const filter = { cert: null, search: '' };

/* tela adicionar */
const add = {
  certSlug: null,
  newCertMode: false,
  questions: [],
  tab: 'json',
};

/* ---------- helpers ---------- */

function escapeHTML(s) {
  return String(s ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  }[c]));
}

function fmtDur(ms) {
  if (ms === null || ms === undefined) return '--:--';
  if (ms <= 0) return '00:00';
  const s = Math.ceil(ms / 1000);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  const p = (n) => String(n).padStart(2, '0');
  return h > 0 ? `${h}:${p(m)}:${p(sec)}` : `${p(m)}:${p(sec)}`;
}

function answeredCount() {
  return state.answers ? Object.values(state.answers).filter(Boolean).length : 0;
}

function getCert(slug) {
  if (slug === 'outros' || !slug) return OTHER_CERT;
  return certifiers.find((c) => c.slug === slug) || OTHER_CERT;
}

function certIconHTML(cert, cls) {
  const c = cert || OTHER_CERT;
  if (c.icon) return `<img class="cert-icon ${cls || ''}" src="${c.icon}" alt="" loading="lazy">`;
  const color = c.color || '#94a3b8';
  return `<span class="cert-icon mono ${cls || ''}" style="background:${color}">${escapeHTML(c.mark || '?')}</span>`;
}

function show(view) {
  VIEWS.forEach((v) => {
    $(v).hidden = v !== view;
  });
  const el = $(view);
  el.classList.remove('enter');
  void el.offsetWidth;
  el.classList.add('enter');
  window.scrollTo(0, 0);
}

function stopTick() {
  if (state.tick) {
    clearInterval(state.tick);
    state.tick = null;
  }
}

/* ---------- tema ---------- */

function currentTheme() {
  return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
}

function updateToggleUI(theme) {
  const btn = $('themeToggle');
  if (!btn) return;
  const isDark = theme === 'dark';
  btn.setAttribute('aria-pressed', String(isDark));
  btn.title = isDark ? 'Usar tema claro' : 'Usar tema escuro';
  btn.setAttribute('aria-label', isDark ? 'Trocar para o tema claro' : 'Trocar para o tema escuro');
}

function applyTheme(theme, persist) {
  const next = theme === 'dark' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', next);
  updateToggleUI(next);
  if (persist) {
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch (e) {
      /* quota */
    }
  }
}

function toggleTheme() {
  applyTheme(currentTheme() === 'dark' ? 'light' : 'dark', true);
}

function initTheme() {
  const btn = $('themeToggle');
  if (btn) btn.addEventListener('click', toggleTheme);
  updateToggleUI(currentTheme());
  const mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  const onChange = () => {
    let saved = null;
    try {
      saved = localStorage.getItem(THEME_KEY);
    } catch (e) {
      /* noop */
    }
    if (!saved) {
      document.documentElement.setAttribute('data-theme', mq && mq.matches ? 'dark' : 'light');
      updateToggleUI(currentTheme());
    }
  };
  if (mq && mq.addEventListener) mq.addEventListener('change', onChange);
  else if (mq && mq.addListener) mq.addListener(onChange);
}

/* ---------- barra de tempo ---------- */

function setTimebar(remainingMs) {
  const bar = $('timebar');
  const fill = $('timebarFill');
  if (!bar || !fill) return;
  if (remainingMs == null || remainingMs <= 0 || !state.timeTotal) {
    bar.hidden = true;
    return;
  }
  bar.hidden = false;
  const pct = Math.max(0, Math.min(100, (remainingMs / state.timeTotal) * 100));
  fill.style.width = pct + '%';
}

/* ---------- persistencia ---------- */

function saveProgress() {
  const saved = {
    sim: state.sim,
    idx: state.idx,
    answers: state.answers,
    flagged: Array.from(state.flagged),
    remainingMs: state.deadline ? Math.max(0, state.deadline - Date.now()) : null,
    finished: state.finished,
    savedAt: Date.now(),
  };
  try {
    localStorage.setItem(KEY, JSON.stringify(saved));
  } catch (e) {
    /* quota */
  }
}

function loadSaved() {
  try {
    const v = localStorage.getItem(KEY);
    return v ? JSON.parse(v) : null;
  } catch (e) {
    return null;
  }
}

function clearSaved() {
  try {
    localStorage.removeItem(KEY);
  } catch (e) {
    /* noop */
  }
}

/* ---------- init ---------- */

document.addEventListener('DOMContentLoaded', init);

function init() {
  initTheme();
  $('btnLoadJson')?.remove();

  $('brandHome').addEventListener('click', goHome);
  $('brandHome').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') goHome();
  });
  $('btnGoAdd').addEventListener('click', goAdd);
  $('btnAddFromHome').addEventListener('click', goAdd);
  $('btnCancelAdd').addEventListener('click', goHome);

  $('btnPrev').addEventListener('click', () => go(-1));
  $('btnNext').addEventListener('click', () => go(1));
  $('btnSubmit').addEventListener('click', submit);
  $('btnFlag').addEventListener('click', toggleFlag);
  $('btnBegin').addEventListener('click', begin);
  $('btnResume').addEventListener('click', resumeSaved);
  $('btnDiscard').addEventListener('click', discardSaved);
  $('btnResumeBanner').addEventListener('click', resumeSaved);
  $('btnDiscardBanner').addEventListener('click', () => {
    clearSaved();
    renderResumeBanner();
  });

  /* busca na home */
  $('searchBox').addEventListener('input', (e) => {
    filter.search = e.target.value.trim().toLowerCase();
    renderGroups();
  });

  /* tela adicionar */
  $('addJsonFile').addEventListener('change', onAddJsonFile);
  $('btnImportJson').addEventListener('click', importAddJson);
  $('btnAddQuestion').addEventListener('click', () => {
    add.questions.push(blankQuestion(add.questions.length));
    renderManualEditor();
  });
  $('btnSaveSimulado').addEventListener('click', saveSimulado);
  document.querySelectorAll('.tab').forEach((t) =>
    t.addEventListener('click', () => setAddTab(t.dataset.tab)),
  );
  bindManualEvents();

  document.addEventListener('keydown', (e) => {
    if (e.target && (e.target.tagName === 'TEXTAREA' || e.target.tagName === 'INPUT')) return;
    if ($(EXAM).hidden) return;
    if (!$('setupPanel').hidden) return;
    if (e.key === 'ArrowLeft') go(-1);
    if (e.key === 'ArrowRight') go(1);
  });

  window.addEventListener('beforeunload', (e) => {
    if (state.tick && !state.finished) {
      saveProgress();
      e.preventDefault();
      e.returnValue = '';
    }
  });

  loadCatalog();
  renderResumeBanner();
}

/* ---------- catalogo + home ---------- */

async function loadCatalog() {
  const groups = $('sim-groups');
  groups.innerHTML = '<div class="spinner-wrap"><div class="spinner"></div></div>';
  try {
    const [simRes, certRes] = await Promise.all([
      fetch('/api/simulados'),
      fetch('/api/certifiers'),
    ]);
    if (!simRes.ok) throw new Error('HTTP ' + simRes.status);
    const sims = await simRes.json();
    if (certRes.ok) certifiers = await certRes.json();
    else certifiers = [];
    catalog = sims.filter((s) => !s.error);
    renderChips();
    renderGroups();
  } catch (err) {
    groups.innerHTML =
      '<p class="error">Nao foi possivel carregar os simulados: ' + escapeHTML(String(err.message || err)) + '</p>';
  }
}

function renderChips() {
  const box = $('filterChips');
  box.innerHTML = '';
  const mk = (slug, label, icon) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'chip' + (filter.cert === slug ? ' active' : '');
    b.innerHTML = icon + '<span>' + escapeHTML(label) + '</span>';
    b.addEventListener('click', () => {
      filter.cert = filter.cert === slug ? null : slug;
      renderChips();
      renderGroups();
    });
    box.appendChild(b);
  };
  mk(null, 'Todas', '');
  certifiers.forEach((c) => mk(c.slug, c.name, certIconHTML(c, 'chip')));
  if (catalog.some((s) => !s.certifier || s.certifier === 'outros')) mk('outros', 'Outros', certIconHTML(OTHER_CERT, 'chip'));
}

function filterMatches(s) {
  if (filter.cert != null && (s.certifier || 'outros') !== filter.cert) return false;
  if (filter.search) {
    const hay = [s.title, s.certification, s.examCode, (s.domains || []).map((d) => d.name || d).join(' ')]
      .join(' ')
      .toLowerCase();
    if (!hay.includes(filter.search)) return false;
  }
  return true;
}

function renderGroups() {
  const box = $('sim-groups');
  const entries = catalog.filter(filterMatches);

  if (!catalog.length) {
    box.innerHTML = '<p class="muted">Nenhum simulado local encontrado. Execute "npm run convert" ou adicione um via "Adicionar".</p>';
    return;
  }
  if (!entries.length) {
    box.innerHTML = '<p class="muted">Nenhum simulado corresponde ao filtro/busca atual.</p>';
    return;
  }

  const byCert = new Map();
  for (const s of entries) {
    const slug = s.certifier || 'outros';
    if (!byCert.has(slug)) byCert.set(slug, []);
    byCert.get(slug).push(s);
  }

  const orderCerts = certifiers.filter((c) => byCert.has(c.slug));
  if (byCert.has('outros')) orderCerts.push(OTHER_CERT);

  box.innerHTML = '';
  for (const cert of orderCerts) {
    const items = byCert.get(cert.slug);
    const sec = document.createElement('section');
    sec.className = 'cert-group';
    sec.innerHTML =
      '<div class="cert-group-head">' + certIconHTML(cert, 'head') +
      '<h2>' + escapeHTML(cert.name) + '</h2>' +
      '<span class="count">' + items.length + (items.length === 1 ? ' simulado' : ' simulados') + '</span></div>' +
      '<div class="sim-list"></div>';
    const list = sec.querySelector('.sim-list');
    for (const s of items) list.appendChild(simCard(s));
    box.appendChild(sec);
  }
}

function simCard(s) {
  const cert = getCert(s.certifier);
  const card = document.createElement('article');
  card.className = 'sim-card';
  card.innerHTML =
    '<div class="sim-card-top">' + certIconHTML(cert, 'card') +
    '<div class="sim-card-info">' +
    '<h3>' + escapeHTML(s.certification || s.title) + '</h3>' +
    '<div class="sim-card-sub">' +
    '<span class="badge">' + escapeHTML(s.examCode || cert.name) + '</span>' +
    ' <span class="muted">' + escapeHTML(s.title) + '</span>' +
    '</div></div></div>' +
    '<div class="sim-card-meta">' +
    '<span>' + s.totalQuestions + ' questoes</span>' +
    '<span>' + (s.recommendedMinutes ? s.recommendedMinutes + ' min' : 'sem tempo sugerido') + '</span>' +
    (s.passThreshold ? '<span>aprovacao ' + s.passThreshold + '%</span>' : '') +
    '</div>' +
    '<button class="btn primary">Iniciar</button>';
  card.querySelector('button').addEventListener('click', () => chooseSimulado(s.id));
  return card;
}

async function chooseSimulado(id) {
  try {
    const res = await fetch('/api/simulados/' + encodeURIComponent(id));
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const raw = await res.json();
    const n = normalize(raw);
    if (!n.ok) {
      alert('Erro no simulado:\n' + n.errors.join('\n'));
      return;
    }
    prepareExam(n.data);
  } catch (err) {
    alert('Erro ao carregar simulado: ' + err.message);
  }
}

function renderResumeBanner() {
  const b = $('resumeBanner');
  const s = loadSaved();
  if (b && s && s.sim && !s.finished) {
    b.hidden = false;
    $('resumeTitle').textContent = s.sim.title;
    $('resumeMeta').textContent =
      (s.remainingMs ? 'Restante: ' + fmtDur(s.remainingMs) : 'Sem limite') +
      ' · ' +
      Object.values(s.answers || {}).filter(Boolean).length +
      '/' +
      (s.sim.questions || []).length +
      ' respondidas';
  } else if (b) {
    b.hidden = true;
  }
}

/* ---------- tela adicionar ---------- */

function blankQuestion(i) {
  return {
    id: i + 1,
    domain: '',
    text: '',
    explanation: '',
    options: [
      { key: 'A', text: '' },
      { key: 'B', text: '' },
      { key: 'C', text: '' },
      { key: 'D', text: '' },
    ],
    correctAnswer: '',
  };
}

function goAdd() {
  renderCertChooser();
  setAddTab('json');
  show(ADD);
}

function renderCertChooser() {
  const box = $('certChooser');
  box.innerHTML = '';
  const mk = (slug, label, c) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'chip cert-chip' + (add.certSlug === slug ? ' active' : '');
    b.innerHTML = certIconHTML(c, 'chip') + '<span class="chip-label">' + escapeHTML(label) + '</span>';
    b.addEventListener('click', () => {
      add.certSlug = slug;
      add.newCertMode = false;
      $('newCertFields').hidden = true;
      renderCertChooser();
      fillCertSuggestions(slug);
    });
    box.appendChild(b);
  };
  certifiers.forEach((c) => mk(c.slug, c.name, c));
  const nb = document.createElement('button');
  nb.type = 'button';
  nb.className = 'chip cert-chip new' + (add.newCertMode ? ' active' : '');
  nb.innerHTML = '<span class="cert-icon mono chip" style="background:#555f6d">+</span><span class="chip-label">Nova certificadora</span>';
  nb.addEventListener('click', () => {
    add.certSlug = null;
    add.newCertMode = true;
    $('newCertFields').hidden = false;
    renderCertChooser();
  });
  box.appendChild(nb);
}

function fillCertSuggestions(slug) {
  const c = getCert(slug);
  const dl = $('certificationDl');
  dl.innerHTML = '';
  (c.suggestions || []).forEach((s) => {
    const o = document.createElement('option');
    o.value = s;
    dl.appendChild(o);
  });
  $('certification').focus();
}

function setAddTab(tab) {
  add.tab = tab;
  document.querySelectorAll('.tab').forEach((t) => t.classList.toggle('active', t.dataset.tab === tab));
  $('tab-json').hidden = tab !== 'json';
  $('tab-manual').hidden = tab !== 'manual';
}

function onAddJsonFile(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    $('addJsonText').value = reader.result;
    importAddJson();
  };
  reader.readAsText(file);
}

function setAddStatus(msg, ok) {
  const el = $('addJsonStatus');
  el.hidden = !msg;
  el.textContent = msg || '';
  el.className = 'add-json-status ' + (ok ? 'ok' : 'err');
}

function importAddJson() {
  const text = $('addJsonText').value;
  let raw;
  try {
    raw = JSON.parse(text);
  } catch (err) {
    setAddStatus('JSON invalido: ' + err.message, false);
    return;
  }
  const n = normalize(raw);
  if (!n.ok) {
    setAddStatus('Erros:\n' + n.errors.join('\n'), false);
    return;
  }
  const d = n.data;
  add.questions = d.questions;

  if (d.certifier) {
    const c = certifiers.find(
      (x) => x.slug === d.certifier.toLowerCase() || x.name.toLowerCase() === d.certifier.toLowerCase(),
    );
    if (c) {
      add.certSlug = c.slug;
      add.newCertMode = false;
    } else {
      add.certSlug = null;
      add.newCertMode = true;
      $('newCertName').value = d.certifier;
    }
  }
  $('newCertFields').hidden = !add.newCertMode;
  if (d.certification) $('certification').value = d.certification;
  if (d.examCode) $('examCode').value = d.examCode;
  if (d.title) $('simTitle').value = d.title;
  if (d.recommendedMinutes) $('recMinutes').value = d.recommendedMinutes;
  if (d.passThreshold) $('passThreshold').value = d.passThreshold;
  if (Array.isArray(d.domains)) {
    $('domainsText').value = d.domains.map((x) => (typeof x === 'string' ? x : x.name)).join('\n');
  }
  renderCertChooser();
  setAddStatus('Importado: ' + d.questions.length + ' questoes.', true);
}

function bindManualEvents() {
  const ed = $('manualEditor');
  ed.addEventListener('input', (e) => {
    const card = e.target.closest('.q-card');
    if (!card) return;
    const i = Number(card.dataset.i);
    const q = add.questions[i];
    if (!q) return;
    const f = e.target.dataset.field;
    if (f === 'domain') q.domain = e.target.value;
    else if (f === 'text') q.text = e.target.value;
    else if (f === 'explanation') q.explanation = e.target.value;
    else if (f === 'opttext') {
      const k = Number(e.target.dataset.opt);
      if (q.options[k]) q.options[k].text = e.target.value;
    }
  });
  ed.addEventListener('change', (e) => {
    if (e.target.type !== 'radio') return;
    const card = e.target.closest('.q-card');
    if (!card) return;
    const q = add.questions[Number(card.dataset.i)];
    if (q) q.correctAnswer = e.target.dataset.opt;
  });
  ed.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const card = btn.closest('.q-card');
    const i = Number(card.dataset.i);
    if (btn.dataset.action === 'remove' && confirm('Remover esta questao?')) {
      add.questions.splice(i, 1);
      if (!add.questions.length) add.questions.push(blankQuestion(0));
      renderManualEditor();
    } else if (btn.dataset.action === 'delopt') {
      const k = Number(btn.dataset.opt);
      const q = add.questions[i];
      if (q && q.options.length > 2) {
        q.options.splice(k, 1);
        if (q.correctAnswer && k < q.options.length) q.correctAnswer = q.options[k].key;
        else if (q.correctAnswer && k >= q.options.length) q.correctAnswer = '';
        q.options = q.options.map((o, idx) => ({ key: String.fromCharCode(65 + idx), text: o.text }));
        renderManualEditor();
      }
    } else if (btn.dataset.action === 'addopt') {
      const q = add.questions[i];
      if (q && q.options.length < 6) {
        q.options.push({ key: String.fromCharCode(65 + q.options.length), text: '' });
        renderManualEditor();
      }
    }
  });
}

function renderManualEditor() {
  const box = $('manualEditor');
  $('manualEmpty').hidden = add.questions.length > 0;
  box.innerHTML = '';
  add.questions.forEach((q, i) => {
    const opts = q.options
      .map(
        (o, k) =>
          '<div class="q-opt-row">' +
          '<span class="opt-key">' + escapeHTML(o.key) + '</span>' +
          '<input data-field="opttext" data-opt="' + k + '" placeholder="Alternativa…" value="' + escapeHTML(o.text) + '" />' +
          '<label class="opt-mark"><input type="radio" name="correct-' + i + '" data-opt="' + o.key + '"' +
          (q.correctAnswer === o.key ? ' checked' : '') + ' /> correta</label>' +
          '<button type="button" class="btn ghost sm" data-action="delopt" data-opt="' + k + '"' +
          (q.options.length <= 2 ? ' disabled' : '') + '>×</button>' +
          '</div>',
      )
      .join('');
    const card = document.createElement('div');
    card.className = 'q-card';
    card.dataset.i = String(i);
    card.innerHTML =
      '<div class="q-card-head"><span>Questao ' + (i + 1) + '</span>' +
      '<button type="button" class="btn ghost sm" data-action="remove">Remover</button></div>' +
      '<div class="q-card-fields">' +
      '<input data-field="domain" placeholder="Dominio (opcional)" value="' + escapeHTML(q.domain) + '" />' +
      '<textarea data-field="text" rows="2" placeholder="Enunciado da questao…">' + escapeHTML(q.text) + '</textarea>' +
      '<div class="q-opt-edit">' + opts +
      '<div><button type="button" class="btn ghost sm" data-action="addopt"' + (q.options.length >= 6 ? ' disabled' : '') + '>+ alternativa</button></div>' +
      '</div>' +
      '<textarea data-field="explanation" rows="2" placeholder="Explicacao (opcional)">' + escapeHTML(q.explanation) + '</textarea>' +
      '</div>';
    box.appendChild(card);
  });
}

function buildPayload() {
  const errors = [];

  let certifier = '';
  if (add.newCertMode) {
    certifier = $('newCertName').value.trim();
    if (!certifier) errors.push('Informe o nome da nova certificadora.');
  } else if (add.certSlug) {
    certifier = getCert(add.certSlug).name;
  } else {
    errors.push('Escolha uma certificadora (ou crie uma nova).');
  }

  const certification = $('certification').value.trim();
  const examCode = $('examCode').value.trim();
  if (!certification && !examCode) errors.push('Informe ao menos a certificacao ou o codigo da prova.');

  if (!add.questions.length) errors.push('Inclua pelo menos uma questao.');

  let domains = [];
  $('domainsText').value
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
    .forEach((d) => domains.push({ name: d, weight: null }));
  if (!domains.length) {
    const seen = [];
    for (const q of add.questions) {
      if (q.domain && !seen.includes(q.domain)) seen.push(q.domain);
    }
    domains = seen.map((name) => ({ name, weight: null }));
  }

  const questions = add.questions.map((q, i) => ({
    id: i + 1,
    domain: q.domain || null,
    text: q.text,
    options: q.options.map((o) => ({ key: o.key, text: o.text })),
    correctAnswer: q.correctAnswer || '',
    explanation: q.explanation,
  }));

  const recomputedTitle =
    $('simTitle').value.trim() ||
    [certification, examCode ? '(' + examCode + ')' : ''].filter(Boolean).join(' ').trim() ||
    'Simulado';

  const payload = {
    certifier,
    certifierColor: add.newCertMode ? $('newCertColor').value.trim() : '',
    certification,
    examCode,
    title: recomputedTitle,
    filename: $('filename').value.trim(),
    recommendedMinutes: Number($('recMinutes').value) || null,
    passThreshold: Number($('passThreshold').value) || null,
    domains,
    questions,
  };

  if (errors.length) return { ok: false, errors };
  const n = normalize(payload);
  if (!n.ok) return n;
  return { ok: true, payload };
}

async function saveSimulado() {
  const built = buildPayload();
  const errEl = $('addSaveError');
  if (!built.ok) {
    errEl.hidden = false;
    errEl.classList.remove('ok');
    errEl.textContent = built.errors.join('\n');
    return;
  }
  errEl.hidden = true;
  try {
    const res = await fetch('/api/simulados', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(built.payload),
    });
    const data = await res.json();
    if (!res.ok) {
      errEl.hidden = false;
      errEl.classList.remove('ok');
      errEl.textContent = 'Falha ao salvar: ' + (data.errors ? data.errors.join('\n') : data.error || res.status);
      return;
    }
    errEl.hidden = false;
    errEl.classList.add('ok');
    errEl.textContent = 'Simulado salvo (' + data.file + ').';
    setTimeout(goHomeWithReload, 1000);
  } catch (err) {
    errEl.hidden = false;
    errEl.classList.remove('ok');
    errEl.textContent = 'Falha ao salvar: ' + err.message;
  }
}

async function goHomeWithReload() {
  add.questions = [];
  add.certSlug = null;
  add.newCertMode = false;
  $('addForm').reset();
  setAddStatus('', true);
  goHome();
  await loadCatalog();
}

/* ---------- prova ---------- */

function fillDurationSelect(sim, sel) {
  sel.innerHTML = '';
  const rec = sim.recommendedMinutes;
  const presets = [];
  if (rec) presets.push({ label: rec + ' min (recomendado)', value: rec });
  for (const m of [15, 30, 45, 60, 90, 120]) {
    if (!presets.some((p) => p.value === m)) presets.push({ label: m + ' min', value: m });
  }
  presets.push({ label: 'Sem limite', value: -1 });
  for (const p of presets) {
    const o = document.createElement('option');
    o.value = p.value;
    o.textContent = p.label;
    if (rec !== null && p.value === rec) o.selected = true;
    sel.appendChild(o);
  }
}

function prepareExam(sim) {
  stopTick();
  state.sim = sim;
  state.idx = 0;
  state.answers = {};
  state.flagged = new Set();
  state.deadline = null;
  state.timeTotal = null;
  state.finished = false;

  $('exam-title').textContent = sim.title;
  $('timer').textContent = '--:--';
  $('timebar').hidden = true;
  $('progress').textContent = '0/' + sim.questions.length + ' respondidas';
  $('setupPanel').hidden = false;
  fillDurationSelect(sim, $('durSelect'));

  const saved = loadSaved();
  const canResume = !!(saved && saved.sim && saved.sim.id === sim.id && !saved.finished);
  $('btnResume').hidden = !canResume;
  $('btnDiscard').hidden = !canResume;

  renderPalette();
  renderQuestion();
  show(EXAM);
}

function begin() {
  const m = parseInt($('durSelect').value, 10);
  state.timeTotal = m > 0 ? m * 60000 : null;
  state.deadline = state.timeTotal ? Date.now() + state.timeTotal : null;
  state.answers = {};
  state.flagged = new Set();
  state.idx = 0;
  state.finished = false;
  $('setupPanel').hidden = true;
  startTick();
  renderPalette();
  renderQuestion();
  saveProgress();
}

function resumeSaved() {
  const saved = loadSaved();
  if (!saved || !saved.sim) return;
  stopTick();
  state.sim = saved.sim;
  state.answers = saved.answers || {};
  state.flagged = new Set(saved.flagged || []);
  state.idx = Math.min(saved.idx || 0, (saved.sim.questions || []).length - 1);
  state.finished = false;
  state.deadline = saved.remainingMs > 0 ? Date.now() + saved.remainingMs : null;
  state.timeTotal = saved.remainingMs > 0 ? saved.remainingMs : null;

  $('exam-title').textContent = state.sim.title;
  fillDurationSelect(state.sim, $('durSelect'));
  $('setupPanel').hidden = true;
  renderPalette();
  renderQuestion();
  startTick();
  show(EXAM);
}

function discardSaved() {
  clearSaved();
  $('btnResume').hidden = true;
  $('btnDiscard').hidden = true;
}

function startTick() {
  stopTick();
  state.tick = setInterval(() => {
    if (state.deadline) {
      const left = state.deadline - Date.now();
      if (left <= 0) {
        $('timer').textContent = '00:00';
        saveProgress();
        stopTick();
        submit();
        return;
      }
      const t = $('timer');
      t.textContent = fmtDur(left);
      t.classList.toggle('warn', left <= 60000);
      setTimebar(left);
    } else {
      setTimebar(null);
    }
    $('progress').textContent = answeredCount() + '/' + state.sim.questions.length + ' respondidas';
  }, 500);
}

function renderQuestion() {
  if (!state.sim) return;
  const q = state.sim.questions[state.idx];
  const total = state.sim.questions.length;

  $('q-domain').textContent = q.domain || '';
  $('q-num').textContent = 'Questao ' + (state.idx + 1) + ' de ' + total;
  $('q-text').textContent = q.text;
  $('btnFlag').textContent = state.flagged.has(state.idx) ? 'Desmarcar revisao' : 'Marcar para revisar';
  renderOptions(q);
  renderPalette();
}

function renderOptions(q) {
  const box = $('q-options');
  box.innerHTML = '';
  q.options.forEach((o) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'option' + (state.answers[state.idx] === o.key ? ' selected' : '');
    btn.innerHTML =
      '<span class="opt-key">' + escapeHTML(o.key) + '</span>' +
      '<span class="opt-text">' + escapeHTML(o.text) + '</span>';
    btn.addEventListener('click', () => {
      state.answers[state.idx] = o.key;
      saveProgress();
      renderOptions(q);
      renderPalette();
    });
    box.appendChild(btn);
  });
}

function renderPalette() {
  const box = $('palette');
  box.innerHTML = '';
  if (!state.sim) return;
  const total = state.sim.questions.length;
  for (let i = 0; i < total; i++) {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = i + 1;
    let cls = '';
    if (i === state.idx) cls += 'current ';
    if (state.answers[i]) cls += 'answered ';
    if (state.flagged.has(i)) cls += 'flagged ';
    b.className = cls.trim();
    b.addEventListener('click', () => {
      state.idx = i;
      renderQuestion();
    });
    box.appendChild(b);
  }
  $('progress').textContent = answeredCount() + '/' + total + ' respondidas';
}

function go(step) {
  if (!state.sim) return;
  const next = Math.min(Math.max(state.idx + step, 0), state.sim.questions.length - 1);
  if (next === state.idx) return;
  state.idx = next;
  saveProgress();
  renderQuestion();
}

function toggleFlag() {
  if (state.flagged.has(state.idx)) state.flagged.delete(state.idx);
  else state.flagged.add(state.idx);
  saveProgress();
  renderQuestion();
}

function submit() {
  if (!state.sim) return;
  stopTick();
  state.finished = true;
  $('timebar').hidden = true;
  clearSaved();
  renderResult();
  show(RESULT);
}

/* ---------- resultado ---------- */

function renderResult() {
  const sim = state.sim;
  const qs = sim.questions;
  let correct = 0;
  const cq = new Array(qs.length).fill(false);
  const domStats = new Map();

  qs.forEach((q, i) => {
    const ok = !!state.answers[i] && state.answers[i] === q.correctAnswer;
    if (ok) correct++;
    cq[i] = ok;
    const dn = q.domain || 'Geral';
    if (!domStats.has(dn)) domStats.set(dn, { total: 0, correct: 0 });
    const st = domStats.get(dn);
    st.total++;
    if (ok) st.correct++;
  });

  const total = qs.length;
  const pct = total ? Math.round((correct / total) * 100) : 0;
  const hasThreshold = sim.passThreshold != null;
  const passed = hasThreshold ? pct >= sim.passThreshold : null;
  const box = $('result-content');

  const passHTML =
    passed == null
      ? ''
      : '<div class="badge ' + (passed ? 'pass' : 'fail') + '">' + (passed ? 'Aprovado' : 'Reprovado') + '</div>';
  const passNote =
    hasThreshold
      ? '<div class="pass-note">Nota necessaria: ' + sim.passThreshold + '%' +
        (sim.passDescription ? ' (' + escapeHTML(sim.passDescription) + ')' : '') + '</div>'
      : '';

  let domHTML = '';
  if (domStats.size) {
    domStats.forEach((st, dn) => {
      const dp = st.total ? Math.round((st.correct / st.total) * 100) : 0;
      domHTML +=
        '<div class="dom-row"><div class="dom-head"><span>' + escapeHTML(dn) + '</span>' +
        '<span>' + st.correct + '/' + st.total + ' (' + dp + '%)</span></div>' +
        '<div class="bar"><div class="bar-fill" style="width:' + dp + '%"></div></div></div>';
    });
  }

  const R = 92;
  const C = 2 * Math.PI * R;
  const dash = (pct / 100) * C;
  const donutHTML =
    '<div class="score-donut-wrap" role="img" aria-label="' + pct + '% de acertos">' +
    '<svg class="score-donut" viewBox="0 0 220 220">' +
    '<circle class="score-donut-track" cx="110" cy="110" r="' + R + '"></circle>' +
    '<circle class="score-donut-prog" cx="110" cy="110" r="' + R + '" stroke-dasharray="0 ' + C + '"></circle>' +
    '</svg>' +
    '<div class="score-donut-label"><div class="score-donut-pct">' + pct + '%</div>' +
    '<div class="score-donut-caption">' + correct + ' de ' + total + ' corretas</div></div></div>';

  box.innerHTML =
    '<div class="score-card">' + passHTML + donutHTML +
    passNote +
    '<div class="score-actions">' +
    '<button class="btn primary" id="btnReview">Revisar respostas</button>' +
    '<button class="btn" id="btnRestart">Fazer novamente</button>' +
    '<button class="btn" id="btnHome2">Escolher outro simulado</button>' +
    '</div></div>' +
    '<h2 class="section-title">Desempenho por dominio</h2>' +
    '<div class="dom-list">' + (domHTML || '<p class="muted">Sem dominios</p>') + '</div>' +
    '<div id="reviewWrap" hidden></div>';

  const prog = box.querySelector('.score-donut-prog');
  if (prog) {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        prog.setAttribute('stroke-dasharray', dash + ' ' + C);
      });
    });
  }

  $('btnReview').addEventListener('click', () => {
    const w = $('reviewWrap');
    if (w.hidden) {
      renderReview(cq);
      w.hidden = false;
    } else {
      w.hidden = true;
    }
  });
  $('btnRestart').addEventListener('click', () => {
    clearSaved();
    prepareExam(sim);
  });
  $('btnHome2').addEventListener('click', goHome);
}

function renderReview(cq) {
  const w = $('reviewWrap');
  w.innerHTML = '<h2 class="section-title">Revisao detalhada</h2>';
  state.sim.questions.forEach((q, i) => {
    const user = state.answers[i];
    const ok = cq[i];
    const cls = user ? (ok ? 'correct' : 'wrong') : 'blank';
    let opts = '';
    q.options.forEach((o) => {
      let c = 'option';
      if (o.key === q.correctAnswer) c += ' correct';
      if (user === o.key && !ok) c += ' wrong';
      if (user === o.key) c += ' chosen';
      let tag = '';
      if (o.key === q.correctAnswer) tag = '<span class="tag">correta</span>';
      else if (user === o.key) tag = '<span class="tag">sua resposta</span>';
      opts +=
        '<div class="' + c + '"><span class="opt-key">' + escapeHTML(o.key) + '</span>' +
        '<span class="opt-text">' + escapeHTML(o.text) + '</span>' + tag + '</div>';
    });
    const expl = q.explanation ? '<div class="explanation">' + escapeHTML(q.explanation) + '</div>' : '';
    const ua = user ? user : 'sem resposta';
    const row =
      '<div class="review-item ' + cls + '">' +
      '<div class="review-head"><span>Questao ' + (i + 1) + (q.domain ? ' · ' + escapeHTML(q.domain) : '') + '</span>' +
      '<span>' + (ok ? '✔ correta' : '✖ incorreta') + ' · sua resposta: ' + escapeHTML(ua) + ' · correta: ' + escapeHTML(q.correctAnswer) + '</span></div>' +
      '<div class="review-text">' + escapeHTML(q.text) + '</div>' + opts + expl +
      '</div>';
    w.insertAdjacentHTML('beforeend', row);
  });
}

function goHome() {
  stopTick();
  state.sim = null;
  state.answers = {};
  state.flagged = new Set();
  state.finished = false;
  state.timeTotal = null;
  $('timebar').hidden = true;
  show(HOME);
  renderResumeBanner();
}