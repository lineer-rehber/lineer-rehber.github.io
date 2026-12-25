import fs from 'node:fs';
import path from 'node:path';
import katex from 'katex';
import {
  ALL_TOPIC_CONTENTS,
  ALL_TOPIC_CONTENTS_EN,
  getAllPracticeQuestions,
  getAllTopics,
  getChapters,
  getGeneralQuizQuestions,
} from '../src/data/content';
import { getVideosForTopic } from '../src/data/videos';
import { VALID_DIAGRAM_IDS } from '../src/components/MathDiagram';
import type { Language, TopicContent } from '../src/types/curriculum';

const HEAVY_TOPICS = new Set([
  'ch1-t4',
  'ch2-t3',
  'ch2-t4',
  'ch2-t6',
  'ch2-t8',
  'ch3-t1',
  'ch3-t2',
  'ch4-t1',
  'ch4-t4',
  'ch4-t5',
  'ch5-t1',
  'ch5-t4',
  'ch6-t2',
  'ch6-t4',
  'ch6-t5',
  'ch7-t2',
  'ch7-t3',
]);

const PRACTICE_MIN: Record<string, number> = {
  ch1: 12,
  ch2: 14,
  ch3: 12,
  ch4: 12,
  ch5: 12,
  ch6: 12,
  ch7: 12,
};

const QUIZ_MIN: Record<string, number> = {
  ch1: 8,
  ch2: 8,
  ch3: 8,
  ch4: 8,
  ch5: 8,
  ch6: 8,
  ch7: 8,
};

const VALID_DIAGRAMS = new Set<string>(VALID_DIAGRAM_IDS);
const TR_DIACRITIC_RE = /[çÇğĞıİöÖşŞüÜ]/;

interface PoolEntry {
  id: string;
  pool: 'workedExample' | 'tryIt' | 'practice' | 'quiz';
  prompt: string;
}

function normalizePrompt(text: string): string {
  return text
    .toLowerCase()
    .replace(/\\(?:begin|end)\{[a-z*]+\}/g, ' ')
    .replace(
      /\\(?:left|right|bigl|bigr|Bigl|Bigr|big|Big|text|mathrm|operatorname|displaystyle|quad|qquad)\b/g,
      ' ',
    )
    .replace(/[^a-zçğıöşü0-9]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function tokenSet(normalized: string): Set<string> {
  return new Set(normalized.split(' ').filter((t) => t.length >= 2 || /\d/.test(t)));
}

function jaccard(a: Set<string>, b: Set<string>): number {
  if (a.size === 0 || b.size === 0) return 0;
  let inter = 0;
  for (const item of a) {
    if (b.has(item)) inter += 1;
  }
  return inter / (a.size + b.size - inter);
}

const errors: string[] = [];
let totalKatexCount = 0;

function checkOperatorNameDiacritics(latex: string, context: string) {
  const opMatches = latex.match(/\\(?:operatorname\*?|mathrm)\{([^}]*)\}/g) ?? [];
  for (const m of opMatches) {
    if (TR_DIACRITIC_RE.test(m)) {
      errors.push(`[OP-TR-CHAR] ${context}: Turkish diacritic inside \\operatorname/\\mathrm: ${m}`);
    }
  }
}

function checkKatexString(text: string, context: string) {
  if (/[\x08\x09\x0c\x0d]/.test(text)) {
    errors.push(`[ESCAPED-CHAR] ${context}: Contains broken backslash escape (\\b, \\t, \\f, or \\r).`);
  }
  if (
    /\\\\(times|tan|det|mathbf|mathbb|operatorname|begin|end|in|frac|sqrt|lambda|alpha|beta|cdot|langle|rangle|implies|iff|dim|perp|circ|text|left|right|quad|sum|int|pm|le|ge|ne|to|ker|tr|rank|span|proj|adj|diag)\b/.test(
      text,
    )
  ) {
    errors.push(`[DOUBLE-ESCAPED-CMD] ${context}: Found double-escaped LaTeX command.`);
  }

  const withoutDisplay = text.replace(/\$\$([\s\S]+?)\$\$/g, (_, latex: string) => {
    totalKatexCount += 1;
    checkOperatorNameDiacritics(latex, context);
    try {
      katex.renderToString(latex.trim(), { displayMode: true, throwOnError: true, strict: 'ignore' });
    } catch (err) {
      errors.push(`[KATEX-DISPLAY] ${context}: ${(err as Error).message} | latex=${latex.trim().slice(0, 90)}`);
    }
    return ' ';
  });

  const dollarMatches = withoutDisplay.match(/\$/g) ?? [];
  if (dollarMatches.length % 2 !== 0) {
    errors.push(`[KATEX-UNBALANCED] ${context}: Odd number of '$' delimiters (${dollarMatches.length}).`);
    return;
  }

  withoutDisplay.replace(/\$([^$\n]+?)\$/g, (_, latex: string) => {
    totalKatexCount += 1;
    checkOperatorNameDiacritics(latex, context);
    try {
      katex.renderToString(latex.trim(), { displayMode: false, throwOnError: true, strict: 'ignore' });
    } catch (err) {
      errors.push(`[KATEX-INLINE] ${context}: ${(err as Error).message} | latex=${latex.trim().slice(0, 90)}`);
    }
    return ' ';
  });

  const strippedAllMath = withoutDisplay.replace(/\$[^$\n]+?\$/g, ' ');
  const undelimited = strippedAllMath.match(
    /\\(begin|end|bmatrix|vmatrix|pmatrix|frac|sqrt|text|operatorname|det|dim|ker|sum|pm|le|ge|ne|neq|implies|iff|cdot|times|lambda|alpha|beta|mathbb|mathbf|langle|rangle|perp|circ|to|mapsto)\b/,
  );
  if (undelimited) {
    errors.push(`[UNDELIMITED-LATEX] ${context}: Found raw LaTeX command outside $...$: ${undelimited[0]}`);
  }
}

function checkRawLatex(latex: string, context: string) {
  if (/[\x08\x09\x0c\x0d]/.test(latex)) {
    errors.push(`[ESCAPED-CHAR] ${context}: Contains broken backslash escape (\\b, \\t, \\f, or \\r).`);
  }
  if (
    /\\\\(times|tan|det|mathbf|mathbb|operatorname|begin|end|in|frac|sqrt|lambda|alpha|beta|cdot|langle|rangle|implies|iff|dim|perp|circ|text|left|right|quad|sum|int|pm|le|ge|ne|to|ker|tr|rank|span|proj|adj|diag)\b/.test(
      latex,
    )
  ) {
    errors.push(`[DOUBLE-ESCAPED-CMD] ${context}: Found double-escaped LaTeX command.`);
  }
  checkOperatorNameDiacritics(latex, context);
  totalKatexCount += 1;
  try {
    katex.renderToString(latex.trim(), { displayMode: true, throwOnError: true, strict: 'ignore' });
  } catch (err) {
    errors.push(`[KATEX-BLOCK] ${context}: ${(err as Error).message} | latex=${latex.trim().slice(0, 90)}`);
  }
}

function scanDataSourceFiles(dir: string) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      scanDataSourceFiles(full);
      continue;
    }
    if (!entry.name.endsWith('.ts') || entry.name === 'videos.ts' || entry.name === 'content.ts') {
      continue;
    }
    const rawContent = fs.readFileSync(full, 'utf8');
    const withoutRaw = rawContent.replace(/String\.raw`[\s\S]*?`/g, (m) => m.replace(/[^\r\n]/g, ' '));
    const lines = withoutRaw.split(/\r?\n/);
    lines.forEach((line, idx) => {
      const singleQuoted = line.match(/'(?:\\'|[^'])*'/g) ?? [];
      for (const literal of singleQuoted) {
        if (/(?<!\\)\\[;,:\!]/.test(literal)) {
          errors.push(`[RAW-SINGLE-ESC-SPACE] ${path.relative(process.cwd(), full)}:${idx + 1}: ${literal.slice(0, 80)}`);
        }
        if (/(?<!\\)\\\\(?!\\)\s/.test(literal)) {
          errors.push(`[RAW-LINEBREAK-IN-QUOTE] ${path.relative(process.cwd(), full)}:${idx + 1}: ${literal.slice(0, 80)}`);
        }
      }
    });
  }
}

function validateLanguage(lang: Language, topicContents: TopicContent[]) {
  const tag = lang.toUpperCase();
  const chapters = getChapters(lang);
  const allTopics = getAllTopics(lang);
  const practiceQuestions = getAllPracticeQuestions(lang);
  const quizQuestions = getGeneralQuizQuestions(lang);

  const topicContentIds = new Set(topicContents.map((t) => t.id));
  for (const meta of allTopics) {
    if (!topicContentIds.has(meta.id)) {
      errors.push(`[${tag}:MISSING-TOPIC] ${meta.id} missing content.`);
    }
    const vids = getVideosForTopic(meta.id, lang);
    if (vids.length === 0) {
      errors.push(`[${tag}:MISSING-VIDEO] ${meta.id} has no video.`);
    }
    for (const v of vids) {
      if (!v.url.startsWith('https://www.youtube.com/watch?v=')) {
        errors.push(`[${tag}:BAD-VIDEO-URL] ${meta.id} -> ${v.url}`);
      }
    }
  }

  const poolEntries: PoolEntry[] = [];
  let workedCount = 0;
  let tryItCount = 0;

  for (const ch of chapters) {
    checkKatexString(ch.title, `${tag}:${ch.id}.title`);
    checkKatexString(ch.description, `${tag}:${ch.id}.description`);
    for (const t of ch.topics) {
      checkKatexString(t.title, `${tag}:${t.id}.metaTitle`);
      checkKatexString(t.shortSummary, `${tag}:${t.id}.metaSummary`);
    }
  }

  for (const topic of topicContents) {
    const isHeavy = HEAVY_TOPICS.has(topic.id);
    const minBlocks = isHeavy ? 14 : 10;
    const minWorked = isHeavy ? 3 : 2;
    const minTryIt = isHeavy ? 4 : 3;

    if (topic.blocks.length < minBlocks) {
      errors.push(`[${tag}:LOW-BLOCKS] ${topic.id} has ${topic.blocks.length} blocks (min ${minBlocks}).`);
    }
    if (topic.workedExamples.length < minWorked) {
      errors.push(`[${tag}:LOW-EXAMPLES] ${topic.id} has ${topic.workedExamples.length} worked examples (min ${minWorked}).`);
    }
    if (topic.tryIt.length < minTryIt) {
      errors.push(`[${tag}:LOW-TRYIT] ${topic.id} has ${topic.tryIt.length} try-it items (min ${minTryIt}).`);
    }

    checkKatexString(topic.title, `${tag}:${topic.id}.title`);
    checkKatexString(topic.shortSummary, `${tag}:${topic.id}.shortSummary`);
    topic.blocks.forEach((block, bi) => {
      const ctx = `${tag}:${topic.id}:block[${bi}]`;
      if (block.type === 'heading' || block.type === 'paragraph') {
        checkKatexString(block.text, ctx);
      } else if (block.type === 'formula') {
        checkRawLatex(block.latex, ctx);
        if (block.caption) checkKatexString(block.caption, ctx);
      } else if (block.type === 'list') {
        block.items.forEach((it, ii) => checkKatexString(it, `${ctx}.item[${ii}]`));
      } else if (block.type === 'callout') {
        checkKatexString(block.title, `${ctx}.title`);
        block.body.forEach((line, li) => checkKatexString(line, `${ctx}.body[${li}]`));
        if (block.latex) checkRawLatex(block.latex, `${ctx}.latex`);
      } else if (block.type === 'table') {
        block.headers.forEach((h, hi) => checkKatexString(h, `${ctx}.th[${hi}]`));
        block.rows.forEach((row, ri) =>
          row.forEach((cell, ci) => checkKatexString(cell, `${ctx}.td[${ri},${ci}]`)),
        );
        if (block.caption) checkKatexString(block.caption, `${ctx}.caption`);
      } else if (block.type === 'diagram') {
        if (!VALID_DIAGRAMS.has(block.diagramId)) {
          errors.push(`[${tag}:BAD-DIAGRAM] ${ctx}: Unknown diagramId '${block.diagramId}'.`);
        }
        if (block.caption) checkKatexString(block.caption, ctx);
      }
    });

    for (const ex of topic.workedExamples) {
      workedCount += 1;
      if (!/^ch\d+-t\d+-ex-\d{2}$/.test(ex.id)) {
        errors.push(`[${tag}:BAD-ID] ${ex.id}`);
      }
      poolEntries.push({ id: ex.id, pool: 'workedExample', prompt: ex.problem });
      checkKatexString(ex.title, `${tag}:${ex.id}.title`);
      checkKatexString(ex.problem, `${tag}:${ex.id}.problem`);
      ex.steps.forEach((s, si) => checkKatexString(s, `${tag}:${ex.id}.step[${si}]`));
      checkKatexString(ex.finalAnswer, `${tag}:${ex.id}.finalAnswer`);
      if (ex.steps.length === 0) errors.push(`[${tag}:NO-STEPS] ${ex.id}`);
    }

    for (const tr of topic.tryIt) {
      tryItCount += 1;
      if (!/^ch\d+-t\d+-try-\d{2}$/.test(tr.id)) {
        errors.push(`[${tag}:BAD-ID] ${tr.id}`);
      }
      poolEntries.push({ id: tr.id, pool: 'tryIt', prompt: tr.prompt });
      checkKatexString(tr.prompt, `${tag}:${tr.id}.prompt`);
      if (tr.hint) checkKatexString(tr.hint, `${tag}:${tr.id}.hint`);
      tr.steps.forEach((s, si) => checkKatexString(s, `${tag}:${tr.id}.step[${si}]`));
      checkKatexString(tr.answer, `${tag}:${tr.id}.answer`);
      if (tr.steps.length === 0) errors.push(`[${tag}:NO-STEPS] ${tr.id}`);
    }
  }

  for (const ch of chapters) {
    const pCount = practiceQuestions.filter((q) => q.chapterId === ch.id).length;
    const qCount = quizQuestions.filter((q) => q.chapterId === ch.id).length;
    if (pCount < (PRACTICE_MIN[ch.id] ?? 12)) {
      errors.push(`[${tag}:LOW-PRACTICE] ${ch.id} has ${pCount} (min ${PRACTICE_MIN[ch.id] ?? 12}).`);
    }
    if (qCount < (QUIZ_MIN[ch.id] ?? 8)) {
      errors.push(`[${tag}:LOW-QUIZ] ${ch.id} has ${qCount} (min ${QUIZ_MIN[ch.id] ?? 8}).`);
    }
  }

  for (const pr of practiceQuestions) {
    if (!/^ch\d+-pr-\d{2}$/.test(pr.id)) {
      errors.push(`[${tag}:BAD-ID] ${pr.id}`);
    }
    poolEntries.push({ id: pr.id, pool: 'practice', prompt: pr.prompt });
    checkKatexString(pr.prompt, `${tag}:${pr.id}.prompt`);
    if (pr.hint) checkKatexString(pr.hint, `${tag}:${pr.id}.hint`);
    pr.steps.forEach((s, si) => checkKatexString(s, `${tag}:${pr.id}.step[${si}]`));
    checkKatexString(pr.answer, `${tag}:${pr.id}.answer`);
    if (pr.steps.length === 0) errors.push(`[${tag}:NO-STEPS] ${pr.id}`);
  }

  for (const qz of quizQuestions) {
    if (!/^qz-ch\d+-\d{2}$/.test(qz.id)) {
      errors.push(`[${tag}:BAD-ID] ${qz.id}`);
    }
    if (!topicContentIds.has(qz.topicId)) {
      errors.push(`[${tag}:BAD-TOPIC-REF] ${qz.id} -> ${qz.topicId}`);
    }
    if (qz.options.length !== 4 || new Set(qz.options.map((o) => o.trim())).size !== 4) {
      errors.push(`[${tag}:BAD-OPTIONS] ${qz.id}`);
    }
    if (qz.correctIndex < 0 || qz.correctIndex > 3) {
      errors.push(`[${tag}:BAD-CORRECT-INDEX] ${qz.id}`);
    }
    poolEntries.push({ id: qz.id, pool: 'quiz', prompt: qz.prompt });
    checkKatexString(qz.prompt, `${tag}:${qz.id}.prompt`);
    qz.options.forEach((o, oi) => checkKatexString(o, `${tag}:${qz.id}.option[${oi}]`));
    checkKatexString(qz.explanation, `${tag}:${qz.id}.explanation`);
  }

  // Unique IDs
  const seenIds = new Map<string, string>();
  for (const entry of poolEntries) {
    if (seenIds.has(entry.id)) {
      errors.push(`[${tag}:DUP-ID] ${entry.id} in ${seenIds.get(entry.id)} and ${entry.pool}`);
    } else {
      seenIds.set(entry.id, entry.pool);
    }
  }

  // Duplicate / near-duplicate prompts
  const normalized = poolEntries.map((e) => {
    const norm = normalizePrompt(e.prompt);
    return { ...e, norm, tokens: tokenSet(norm) };
  });

  const exactMap = new Map<string, PoolEntry>();
  for (const entry of normalized) {
    if (exactMap.has(entry.norm)) {
      const prev = exactMap.get(entry.norm)!;
      errors.push(`[${tag}:DUP-PROMPT] ${prev.id} (${prev.pool}) <-> ${entry.id} (${entry.pool})`);
    } else {
      exactMap.set(entry.norm, entry);
    }
  }

  let simWarnings = 0;
  for (let i = 0; i < normalized.length; i += 1) {
    for (let j = i + 1; j < normalized.length; j += 1) {
      const a = normalized[i];
      const b = normalized[j];
      if (a.norm === b.norm) continue;
      const score = jaccard(a.tokens, b.tokens);
      if (score >= 0.94) {
        errors.push(`[${tag}:NEAR-DUP] (${(score * 100).toFixed(0)}%) ${a.id} <-> ${b.id}`);
      } else if (score >= 0.80) {
        simWarnings += 1;
        console.warn(`WARN [${tag}] similar (${(score * 100).toFixed(0)}%): ${a.id} <-> ${b.id}`);
      }
    }
  }

  return {
    chapters: chapters.length,
    topics: topicContents.length,
    worked: workedCount,
    tryIt: tryItCount,
    practice: practiceQuestions.length,
    quiz: quizQuestions.length,
    totalItems: poolEntries.length,
    ids: new Set(poolEntries.map((e) => e.id)),
    simWarnings,
    quizMap: new Map(quizQuestions.map((q) => [q.id, q.correctIndex])),
  };
}

const trStats = validateLanguage('tr', ALL_TOPIC_CONTENTS);
const enStats = validateLanguage('en', ALL_TOPIC_CONTENTS_EN);
scanDataSourceFiles(path.resolve(process.cwd(), 'src/data'));

// Parity check between TR and EN
for (const id of trStats.ids) {
  if (!enStats.ids.has(id)) {
    errors.push(`[PARITY] ID ${id} exists in TR but missing in EN.`);
  }
}
for (const id of enStats.ids) {
  if (!trStats.ids.has(id)) {
    errors.push(`[PARITY] ID ${id} exists in EN but missing in TR.`);
  }
}
for (const [qid, trIdx] of trStats.quizMap) {
  const enIdx = enStats.quizMap.get(qid);
  if (enIdx !== undefined && enIdx !== trIdx) {
    errors.push(`[PARITY-QUIZ] ${qid} correctIndex mismatch: TR=${trIdx}, EN=${enIdx}`);
  }
}

console.log('=== Lineer Rehber (TR / EN) Doğrulama Özeti ===');
console.log(
  `TR: ${trStats.chapters} bölüm, ${trStats.topics} konu, ${trStats.worked} örnek, ${trStats.tryIt} kendini-dene, ${trStats.practice} pratik, ${trStats.quiz} quiz (toplam ${trStats.totalItems})`,
);
console.log(
  `EN: ${enStats.chapters} chapters, ${enStats.topics} topics, ${enStats.worked} examples, ${enStats.tryIt} try-it, ${enStats.practice} practice, ${enStats.quiz} quiz (total ${enStats.totalItems})`,
);
console.log(`Doğrulanan KaTeX ifadesi (TR+EN): ${totalKatexCount}`);
console.log(`Benzerlik uyarıları: TR=${trStats.simWarnings}, EN=${enStats.simWarnings}`);

if (errors.length > 0) {
  console.error(`\n❌ ${errors.length} hata bulundu:`);
  for (const err of errors) {
    console.error('  - ' + err);
  }
  process.exit(1);
}

console.log('\n✅ Tüm TR ve EN kontrolleri geçti (1-e-1 eşleşme, 0 tekrar, 0 KaTeX hatası).');
