/* Modulo puro compartilhado entre o servidor (Node) e o cliente (navegador).
   Normaliza e valida o JSON de um simulado. Sem dependencias. */

export function normalize(raw) {
  let data = raw;
  if (Array.isArray(data)) data = { questions: data };
  if (!data || typeof data !== 'object') {
    return { ok: false, errors: ['JSON invalido: esperado um objeto ou array de questoes.'] };
  }

  const qRaw = data.questions ?? data.perguntas ?? data.questoes ?? null;
  if (!Array.isArray(qRaw) || qRaw.length === 0) {
    return { ok: false, errors: ['Nenhuma questao encontrada (campo "questions"/"perguntas" vazio).'] };
  }

  const questions = [];
  const errors = [];
  qRaw.forEach((qr, i) => {
    const n = i + 1;
    if (!qr || typeof qr !== 'object') {
      errors.push(`Questao ${n}: item invalido.`);
      return;
    }
    const text = String(qr.text ?? qr.question ?? qr.pergunta ?? qr.enunciado ?? '').trim();
    const oRaw = qr.options ?? qr.alternatives ?? qr.alternativas ?? qr.opcoes ?? [];
    let opts = [];
    if (Array.isArray(oRaw)) {
      opts = oRaw
        .map((o, k) => {
          if (typeof o === 'string') return { key: String.fromCharCode(65 + k), text: String(o).trim() };
          if (o && typeof o === 'object') {
            return {
              key: String(o.key ?? o.letra ?? o.chave ?? String.fromCharCode(65 + k)).toUpperCase(),
              text: String(o.text ?? o.value ?? o.texto ?? '').trim(),
            };
          }
          return null;
        })
        .filter(Boolean)
        .filter((o) => o.key && o.text !== '');
    }
    const keys = opts.map((o) => o.key);
    const correct = String(qr.correctAnswer ?? qr.answer ?? qr.correct ?? qr.resposta ?? qr.gabarito ?? '').trim().toUpperCase();
    const hasCorrect = keys.includes(correct);

    if (!text) errors.push(`Questao ${n}: texto vazio.`);
    if (opts.length < 2) errors.push(`Questao ${n}: menos de 2 alternativas.`);
    if (!hasCorrect) errors.push(`Questao ${n}: resposta correta ("${correct || 'vazia'}") nao corresponde a nenhuma alternativa.`);

    questions.push({
      id: qr.id ?? qr.numero ?? qr.number ?? n,
      domain: qr.domain ?? qr.dominio ?? null,
      text,
      options: opts,
      correctAnswer: hasCorrect ? correct : null,
      explanation: String(qr.explanation ?? qr.explicacao ?? qr.comentario ?? '').trim(),
    });
  });

  if (errors.length) return { ok: false, errors };

  const title = String(data.title ?? data.name ?? 'Simulado');
  const codeMatch = title.match(/\(([A-Z]{2,5}-[A-Z0-9]{2,4})\)/);
  return {
    ok: true,
    data: {
      id: String(data.id ?? 'json-' + Math.random().toString(36).slice(2, 8)),
      title,
      examCode: data.examCode ?? (codeMatch ? codeMatch[1] : ''),
      certification: String(data.certification ?? data.certificacao ?? data.certificationName ?? '').trim(),
      certifier: String(data.certifier ?? data.certificadora ?? '').trim(),
      recommendedMinutes: Number(data.recommendedMinutes ?? data.tempo ?? 0) || null,
      passThreshold: Number(data.passThreshold ?? data.passScore ?? data.notaMinima ?? 0) || null,
      passDescription: String(data.passDescription ?? ''),
      domains: Array.isArray(data.domains) ? data.domains : [],
      questions,
    },
  };
}