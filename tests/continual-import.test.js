import test from 'node:test';
import assert from 'node:assert/strict';
import {
  STORAGE_KEY, CONTINUAL_IMPORT_KEY, CONTINUAL_BACKUP_KEY,
  importSummaryPapers, importFeishuPapers, importContinualPapers, mergeContinualPapers,
  loadPapers, savePapers, filterPapers, paperCategories, trashPaper, restorePaper,
} from '../assets/reading-store.js';
import { continualPapers } from '../assets/continual-papers.js';
import { renderNotes } from '../assets/reading-markdown.js';

function storageWith(papers) {
  const values = new Map(papers === undefined ? [] : [[STORAGE_KEY, JSON.stringify(papers)]]);
  return {
    getItem: key => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
  };
}

test('a previously seeded library gains the guide and papers while sharing LongMemEval', () => {
  const storage = storageWith();
  importSummaryPapers(storage);
  importFeishuPapers(storage);
  const before = loadPapers(storage);
  const raw = storage.getItem(STORAGE_KEY);
  importContinualPapers(storage);
  const papers = loadPapers(storage);
  assert.equal(papers.length, before.length + 15);
  assert.equal(filterPapers(papers, { category: 'summary' }).length, 65);
  assert.equal(filterPapers(papers, { category: 'continual-learning' }).length, 16);
  assert.equal(filterPapers(papers).length, papers.length);
  assert.equal(papers.filter(paper => paper.url.includes('2410.10813')).length, 1);
  const shared = papers.find(paper => paper.id === 'summary-longmemeval');
  assert.deepEqual(paperCategories(shared), ['summary', 'continual-learning']);
  const original = JSON.parse(raw).find(paper => paper.id === shared.id);
  const { collections, ...unchanged } = JSON.parse(storage.getItem(STORAGE_KEY)).find(paper => paper.id === shared.id);
  assert.deepEqual(unchanged, original);
  assert.equal(storage.getItem(CONTINUAL_BACKUP_KEY), raw);
});

test('versioned sources cross-list existing notes and deletions without duplicating or restoring them', () => {
  const originals = [
    { id: 'my-longmem', title: '我的记忆论文', category: 'summary', status: 'done',
      url: 'https://export.arxiv.org/pdf/2410.10813v2.pdf?download=1#page=3',
      notes: '# 私人笔记\n\n保留原图 ![截图](attachment:my-image)', tags: ['Mine'], custom: { keep: true } },
    { id: 'deleted-memory', title: 'MemoryAgentBench', category: 'rsi', status: 'reading',
      url: 'https://arxiv.org/abs/2507.05257', notes: '删除前的笔记', deletedAt: '2026-12-01T00:00:00.000Z',
      collections: ['summary'], tags: ['Mine'] },
    { id: 'continual-cl-survey', title: 'Unrelated ID collision', notes: '不要覆盖', tags: [] },
  ];
  const merged = mergeContinualPapers(originals);
  for (let i = 0; i < 2; i++) {
    const { collections, ...actual } = merged[i];
    const { collections: oldCollections, ...expected } = originals[i];
    assert.deepEqual(actual, expected);
    assert.deepEqual(collections, [...(oldCollections || []), 'continual-learning']);
  }
  assert.deepEqual(merged[2], originals[2]);
  assert.equal(new Set(merged.map(paper => paper.id)).size, merged.length);
  const storage = storageWith(merged);
  const papers = loadPapers(storage);
  assert.ok(!filterPapers(papers, { category: 'continual-learning' }).some(paper => paper.id === 'deleted-memory'));
  const restored = restorePaper(storage, 'deleted-memory');
  assert.ok(filterPapers(restored, { category: 'continual-learning' }).some(paper => paper.id === 'deleted-memory'));
});

test('shared papers participate in topic, search, status and tag filters and deletion together', () => {
  const storage = storageWith([{ id: 'shared', title: 'LongMemEval', category: 'summary',
    collections: ['continual-learning'], status: 'reading', tags: ['memory', 'benchmark'], notes: '跨会话推理' }]);
  const criteria = { category: 'continual-learning', query: 'continual learning 跨会话', status: 'reading', tags: ['MEMORY', 'benchmark'] };
  assert.deepEqual(filterPapers(loadPapers(storage), criteria).map(paper => paper.id), ['shared']);
  const deleted = trashPaper(storage, 'shared');
  assert.equal(filterPapers(deleted, { category: 'summary' }).length, 0);
  assert.equal(filterPapers(deleted, criteria).length, 0);
  assert.deepEqual(filterPapers(restorePaper(storage, 'shared'), criteria).map(paper => paper.id), ['shared']);
});

test('refresh preserves subsequent edits and intentional removals without importing again', () => {
  const storage = storageWith([]);
  importContinualPapers(storage);
  const papers = loadPapers(storage).filter(paper => paper.id !== 'continual-three-scenarios');
  papers[0].notes = '# 我更新后的导读';
  papers[0].status = 'done';
  savePapers(storage, papers);
  const raw = storage.getItem(STORAGE_KEY);
  importContinualPapers(storage);
  assert.equal(storage.getItem(STORAGE_KEY), raw);
});

test('corrupt data, failed backups and failed saves do not replace the original records', () => {
  for (const raw of ['{broken', 'null', '[null]', '{}']) {
    const storage = storageWith();
    storage.setItem(STORAGE_KEY, raw);
    assert.throws(() => importContinualPapers(storage));
    assert.equal(storage.getItem(STORAGE_KEY), raw);
    assert.equal(storage.getItem(CONTINUAL_IMPORT_KEY), null);
  }
  for (const failKey of [CONTINUAL_BACKUP_KEY, STORAGE_KEY]) {
    const storage = storageWith([]);
    const setItem = storage.setItem;
    storage.setItem = (key, value) => {
      if (key === failKey) throw new Error('Quota exceeded');
      setItem(key, value);
    };
    assert.throws(() => importContinualPapers(storage), /Quota exceeded/);
    assert.equal(storage.getItem(STORAGE_KEY), '[]');
    assert.equal(storage.getItem(CONTINUAL_IMPORT_KEY), null);
  }
});

test('interrupted completion retries without duplicate shared records or replacing the backup', () => {
  const storage = storageWith([{ id: 'my-copy', title: 'TRACE', url: 'https://arxiv.org/abs/2310.06762',
    category: 'rl', notes: '原笔记', tags: [] }]);
  const raw = storage.getItem(STORAGE_KEY);
  const setItem = storage.setItem;
  storage.setItem = (key, value) => {
    if (key === CONTINUAL_IMPORT_KEY) throw new Error('Interrupted');
    setItem(key, value);
  };
  assert.throws(() => importContinualPapers(storage), /Interrupted/);
  storage.setItem = setItem;
  importContinualPapers(storage);
  const papers = loadPapers(storage);
  assert.equal(papers.length, continualPapers.length);
  assert.deepEqual(papers[0].collections, ['continual-learning']);
  assert.equal(papers[0].notes, '原笔记');
  assert.equal(storage.getItem(CONTINUAL_BACKUP_KEY), raw);
});

test('the research guide renders its tables and formulas and remains distinct from personal paper notes', () => {
  assert.equal(continualPapers.length, 16);
  const guide = continualPapers.find(paper => paper.id === 'continual-learning-overview');
  assert.equal(guide.dateType, 'research-note');
  assert.match(guide.notes, /AI 辅助整理/);
  const html = renderNotes(guide.notes);
  assert.match(html, /<table>/);
  assert.match(html, /class="katex/);
  assert.doesNotMatch(html, /katex-error/);
  for (const paper of continualPapers.filter(paper => paper !== guide)) {
    assert.equal(paper.notes, '');
    assert.equal(paper.status, 'queued');
    assert.ok(paper.authors.length);
    assert.match(paper.publishedAt, /^\d{4}-\d{2}-\d{2}$/);
    assert.equal(paper.dateType, 'first-submission');
    assert.match(paper.url, /^https:\/\/arxiv.org\/abs\/\d{4}\.\d{4,5}$/);
  }
});
