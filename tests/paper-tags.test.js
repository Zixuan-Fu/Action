import test from 'node:test';
import assert from 'node:assert/strict';
import {
  STORAGE_KEY, SUMMARY_IMPORT_KEY, FEISHU_IMPORT_KEY, TAG_MIGRATION_KEY, TAG_BACKUP_KEY,
  normalizeTags, normalizePapers, savePapers, loadPapers, migratePaperTags,
  importSummaryPapers, importFeishuPapers, filterPapers,
} from '../assets/reading-store.js';
import { summaryPapers } from '../assets/summary-papers.js';
import { feishuPapers } from '../assets/feishu-papers.js';

const curated = [...summaryPapers, ...feishuPapers];
function storageWith(papers) {
  const values = new Map(papers === undefined ? [] : [[STORAGE_KEY, JSON.stringify(papers)]]);
  return {
    getItem: key => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
  };
}

test('method tags use canonical lowercase without changing unrelated tag names', () => {
  assert.deepEqual(normalizeTags('SFT，sft; RL;rl;Summary;SUMMARY;RLHF;P0;Agent Compact'),
    ['sft', 'rl', 'summary', 'RLHF', 'P0', 'Agent Compact']);
  const papers = normalizePapers([{ title: 'New summary paper', category: 'summary', tags: ['SFT'] }]);
  assert.deepEqual(papers[0].tags, ['sft', 'summary']);
  const storage = storageWith([]);
  savePapers(storage, [{ title: 'Saved', category: 'summary', tags: 'RL, Summary, sft' }]);
  assert.deepEqual(JSON.parse(storage.getItem(STORAGE_KEY))[0].tags, ['rl', 'summary', 'sft']);
});

test('all 65 seeded Summary papers carry summary and verified training methods', () => {
  assert.equal(curated.length, 65);
  for (const paper of curated) {
    assert.ok(paper.tags.includes('summary'), paper.id);
    assert.ok(!paper.tags.includes('SFT') && !paper.tags.includes('RL'), paper.id);
  }
  for (const id of ['resum', 'acon', 'adacom', 'foldact', 'ziprl', 'swe-pruner',
    'llmlingua', 'llmlingua-2', 'recomp', 'human-feedback', 'recursive-books', 'summn', 'icae']) {
    assert.ok(curated.find(paper => paper.id === `summary-${id}`).tags.includes('sft'), id);
  }
  for (const id of ['human-feedback', 'recursive-books']) {
    assert.ok(curated.find(paper => paper.id === `summary-${id}`).tags.includes('rl'), id);
  }
  for (const id of ['agentfold', 'longseeker', 'active-context-compression', 'reflexion']) {
    assert.ok(!curated.find(paper => paper.id === `summary-${id}`).tags.includes('rl'), id);
  }
});

test('an already imported library receives only tag changes and an exact original backup', () => {
  const original = [
    { id: 'my-resum', title: '我的 ReSum 标题', url: 'https://export.arxiv.org/pdf/2509.13313v3.pdf?download=1',
      category: 'rsi', status: 'done', tags: ['Mine', 'RL', 'sft', 'SFT'],
      notes: '# 原有笔记', summary: '原有摘记', custom: { keep: true } },
    { id: 'my-alias', title: 'MemexRL', category: 'summary', tags: ['P0'], notes: '保持不动' },
    { id: 'my-summary', title: '自定义论文', category: 'summary', tags: ['custom'] },
    { id: 'summary-adacom', title: 'Unrelated ID collision', category: 'frontier', tags: ['mine'] },
  ];
  const storage = storageWith(original);
  storage.setItem(SUMMARY_IMPORT_KEY, 'complete');
  storage.setItem(FEISHU_IMPORT_KEY, 'complete');
  const raw = storage.getItem(STORAGE_KEY);
  importSummaryPapers(storage);
  importFeishuPapers(storage);
  migratePaperTags(storage);
  const updated = JSON.parse(storage.getItem(STORAGE_KEY));
  assert.equal(updated.length, original.length, 'deleted papers are never restored');
  updated.forEach((paper, index) => {
    const { tags, ...fields } = paper;
    const { tags: oldTags, ...oldFields } = original[index];
    assert.deepEqual(fields, oldFields);
  });
  assert.deepEqual(updated[0].tags, ['Mine', 'rl', 'sft', 'summary']);
  assert.deepEqual(new Set(updated[1].tags), new Set(['P0', 'sft', 'rl', 'summary']));
  assert.deepEqual(updated[2].tags, ['custom', 'summary']);
  assert.deepEqual(updated[3].tags, ['mine']);
  assert.equal(storage.getItem(TAG_BACKUP_KEY), raw);
  assert.equal(storage.getItem(TAG_MIGRATION_KEY), 'complete');
});

test('tag migration respects later edits and intentionally empty libraries on refresh', () => {
  const storage = storageWith([{ ...summaryPapers[1], tags: ['RL'] }]);
  migratePaperTags(storage);
  savePapers(storage, [{ ...summaryPapers[1], tags: ['my-choice'] }]);
  const edited = storage.getItem(STORAGE_KEY);
  migratePaperTags(storage);
  assert.equal(storage.getItem(STORAGE_KEY), edited);
  savePapers(storage, []);
  migratePaperTags(storage);
  assert.deepEqual(loadPapers(storage), []);
});

test('new and upgraded libraries support combined summary, sft and rl filters', () => {
  const storage = storageWith();
  importSummaryPapers(storage);
  importFeishuPapers(storage);
  migratePaperTags(storage);
  const papers = loadPapers(storage);
  const summary = filterPapers(papers, { tags: ['summary'] });
  assert.equal(summary.length, 65);
  const both = filterPapers(papers, { tags: ['summary', 'sft', 'rl'] });
  assert.ok(both.some(paper => paper.id === 'summary-resum'));
  assert.ok(both.some(paper => paper.id === 'summary-adacom'));
  assert.ok(both.some(paper => paper.id === 'summary-contextpilot'));
  assert.ok(!both.some(paper => paper.id === 'summary-agentfold'));
  assert.equal(filterPapers(papers, { tags: ['summary', 'SFT', 'RL'] }).length, both.length);
});

test('corrupt data and failed backup or data writes leave records intact and migration retryable', () => {
  for (const raw of ['{broken', '{}', 'null', '[null]']) {
    const storage = storageWith();
    storage.setItem(STORAGE_KEY, raw);
    assert.throws(() => migratePaperTags(storage));
    assert.equal(storage.getItem(STORAGE_KEY), raw);
    assert.equal(storage.getItem(TAG_BACKUP_KEY), null);
    assert.equal(storage.getItem(TAG_MIGRATION_KEY), null);
  }
  for (const failKey of [TAG_BACKUP_KEY, STORAGE_KEY]) {
    const storage = storageWith([{ ...summaryPapers[1], tags: ['RL'] }]);
    const raw = storage.getItem(STORAGE_KEY);
    const setItem = storage.setItem;
    storage.setItem = (key, value) => {
      if (key === failKey) throw new Error('Quota exceeded');
      setItem(key, value);
    };
    assert.throws(() => migratePaperTags(storage), /Quota exceeded/);
    assert.equal(storage.getItem(STORAGE_KEY), raw);
    assert.equal(storage.getItem(TAG_MIGRATION_KEY), null);
    storage.setItem = setItem;
    migratePaperTags(storage);
    assert.ok(loadPapers(storage)[0].tags.includes('sft'));
    assert.equal(storage.getItem(TAG_BACKUP_KEY), raw);
  }
});

test('interrupted completion retries without duplicating tags or replacing the original backup', () => {
  const storage = storageWith([{ ...summaryPapers[1], tags: ['RL'] }]);
  const raw = storage.getItem(STORAGE_KEY);
  const setItem = storage.setItem;
  storage.setItem = (key, value) => {
    if (key === TAG_MIGRATION_KEY) throw new Error('Interrupted');
    setItem(key, value);
  };
  assert.throws(() => migratePaperTags(storage), /Interrupted/);
  const migrated = storage.getItem(STORAGE_KEY);
  storage.setItem = setItem;
  migratePaperTags(storage);
  assert.equal(storage.getItem(STORAGE_KEY), migrated);
  assert.equal(storage.getItem(TAG_BACKUP_KEY), raw);
  assert.equal(storage.getItem(TAG_MIGRATION_KEY), 'complete');
});
