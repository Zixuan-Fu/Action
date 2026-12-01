import test from 'node:test';
import assert from 'node:assert/strict';
import {
  STORAGE_KEY, SUMMARY_IMPORT_KEY, SUMMARY_BACKUP_KEY, FEISHU_IMPORT_KEY, FEISHU_BACKUP_KEY,
  defaultPapers, importSummaryPapers, importFeishuPapers, mergeFeishuPapers,
  loadPapers, savePapers, filterPapers, sourceInfo,
} from '../assets/reading-store.js';
import { summaryPapers } from '../assets/summary-papers.js';
import { feishuPapers } from '../assets/feishu-papers.js';

function storageWith(papers) {
  const values = new Map(papers === undefined ? [] : [[STORAGE_KEY, JSON.stringify(papers)]]);
  return {
    getItem: key => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
  };
}

function canonicalURL(paper) {
  return sourceInfo(paper.url).href.replace(/v\d+$/, '');
}

test('the document adds 21 unique verified papers to the existing 44-paper collection', () => {
  const storage = storageWith();
  importSummaryPapers(storage);
  importFeishuPapers(storage);
  const papers = loadPapers(storage);
  assert.equal(feishuPapers.length, 21);
  assert.equal(papers.length, defaultPapers.length + summaryPapers.length + feishuPapers.length);
  assert.equal(filterPapers(papers, { category: 'summary' }).length, 65);
  assert.equal(new Set(papers.map(paper => paper.id)).size, papers.length);
  assert.equal(new Set(papers.map(canonicalURL)).size, papers.length);
  for (const paper of feishuPapers) {
    assert.equal(paper.notes, '');
    assert.equal(paper.summary, '');
    assert.equal(paper.status, 'queued');
    assert.equal(paper.category, 'summary');
    assert.match(paper.publishedAt, /^\d{4}-\d{2}-\d{2}$/);
    assert.equal(paper.dateType, 'first-submission');
    assert.ok(paper.authors.length);
  }
  assert.equal(storage.getItem(FEISHU_IMPORT_KEY), 'complete');
});

test('upgrading an imported library preserves edits, deletions, IDs and the exact backup', () => {
  const storage = storageWith();
  importSummaryPapers(storage);
  const firstBackup = storage.getItem(SUMMARY_BACKUP_KEY);
  const papers = loadPapers(storage).filter(paper => paper.id !== summaryPapers[0].id);
  papers[0] = { ...papers[0], notes: '# 我的原有笔记', category: 'rsi', custom: { preserve: true } };
  savePapers(storage, papers);
  const raw = storage.getItem(STORAGE_KEY);
  importFeishuPapers(storage);
  const merged = JSON.parse(storage.getItem(STORAGE_KEY));
  assert.deepEqual(merged.slice(0, papers.length), papers);
  assert.equal(merged.length, papers.length + feishuPapers.length);
  assert.ok(!merged.some(paper => paper.id === summaryPapers[0].id));
  assert.equal(storage.getItem(FEISHU_BACKUP_KEY), raw);
  assert.equal(storage.getItem(SUMMARY_BACKUP_KEY), firstBackup);
  assert.equal(storage.getItem(SUMMARY_IMPORT_KEY), 'complete');
});

test('arXiv versions, alternate titles and short aliases do not create duplicate records', () => {
  const byURL = { id: 'mine-slipstream', title: '自定义标题',
    url: 'https://export.arxiv.org/pdf/2605.08580v4.pdf?download=1#page=3',
    notes: '保留原文', status: 'done', category: 'rl' };
  const byTitle = { id: 'mine-theory', title: 'CONTEXT — COMPACTION THEORY', url: '', notes: '已读' };
  const byAlias = { id: 'mine-memex', title: 'MemexRL', url: '', notes: '我自己的摘记' };
  const originals = [byURL, byTitle, byAlias];
  const merged = mergeFeishuPapers(originals);
  assert.deepEqual(merged.slice(0, originals.length), originals);
  assert.equal(merged.length, feishuPapers.length);
});

test('colliding IDs retain both papers and aliases remain searchable', () => {
  const old = { id: feishuPapers[0].id, title: 'An unrelated paper', notes: '保留' };
  const merged = mergeFeishuPapers([old]);
  assert.deepEqual(merged[0], old);
  assert.equal(new Set(merged.map(paper => paper.id)).size, merged.length);
  const papers = loadPapers(storageWith(merged));
  assert.equal(filterPapers(papers, { query: 'MemexRL' }).length, 1);
  assert.equal(filterPapers(papers, { query: 'AgeMem' }).length, 1);
  assert.equal(filterPapers(papers, { query: 'Questions That Come Later' }).length, 1);
});

test('reopening either entry page does not repeat the import or restore removed papers', () => {
  const storage = storageWith();
  importSummaryPapers(storage);
  importFeishuPapers(storage);
  const papers = loadPapers(storage).filter(paper => paper.id !== feishuPapers[0].id);
  papers.find(paper => paper.id === feishuPapers[1].id).notes = '# 继续保留';
  savePapers(storage, papers);
  const raw = storage.getItem(STORAGE_KEY);
  importSummaryPapers(storage);
  importFeishuPapers(storage);
  assert.equal(storage.getItem(STORAGE_KEY), raw);
});

test('malformed storage and failed writes do not replace data or mark the import complete', () => {
  for (const raw of ['{broken', 'null', '[null]', '{}']) {
    const storage = storageWith();
    storage.setItem(STORAGE_KEY, raw);
    assert.throws(() => importFeishuPapers(storage));
    assert.equal(storage.getItem(STORAGE_KEY), raw);
    assert.equal(storage.getItem(FEISHU_IMPORT_KEY), null);
  }
  for (const failKey of [FEISHU_BACKUP_KEY, STORAGE_KEY]) {
    const storage = storageWith([]);
    const setItem = storage.setItem;
    storage.setItem = (key, value) => {
      if (key === failKey) throw new Error('Quota exceeded');
      setItem(key, value);
    };
    assert.throws(() => importFeishuPapers(storage), /Quota exceeded/);
    assert.equal(storage.getItem(STORAGE_KEY), '[]');
    assert.equal(storage.getItem(FEISHU_IMPORT_KEY), null);
  }
});

test('interrupted completion can retry without duplicating papers or changing the backup', () => {
  const storage = storageWith([{ id: 'personal', title: 'Personal', notes: 'Keep' }]);
  const raw = storage.getItem(STORAGE_KEY);
  const setItem = storage.setItem;
  storage.setItem = (key, value) => {
    if (key === FEISHU_IMPORT_KEY) throw new Error('Interrupted');
    setItem(key, value);
  };
  assert.throws(() => importFeishuPapers(storage), /Interrupted/);
  storage.setItem = setItem;
  importFeishuPapers(storage);
  assert.equal(loadPapers(storage).length, feishuPapers.length + 1);
  assert.equal(storage.getItem(FEISHU_BACKUP_KEY), raw);
});
