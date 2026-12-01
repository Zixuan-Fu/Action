import test from 'node:test';
import assert from 'node:assert/strict';
import {
  STORAGE_KEY, SUMMARY_IMPORT_KEY, SUMMARY_BACKUP_KEY, defaultPapers,
  categories, importSummaryPapers, mergeSummaryPapers, loadPapers, savePapers, filterPapers,
} from '../assets/reading-store.js';
import { summaryPapers } from '../assets/summary-papers.js';

function storageWith(papers) {
  const values = new Map(papers === undefined ? [] : [[STORAGE_KEY, JSON.stringify(papers)]]);
  return {
    values,
    getItem: key => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
  };
}

test('new library receives all curated papers with searchable priority and topic tags', () => {
  const storage = storageWith();
  importSummaryPapers(storage);
  const papers = loadPapers(storage);
  assert.ok(categories.some(item => item.id === 'summary'));
  assert.equal(papers.length, defaultPapers.length + summaryPapers.length);
  assert.equal(filterPapers(papers, { category: 'summary', status: 'queued' }).length, 44);
  const found = filterPapers(papers, { category: 'summary', tags: ['P0', 'SFT'], query: 'AgentFold' });
  assert.equal(found.length, 1);
  for (const paper of summaryPapers) {
    assert.equal(paper.notes, '');
    assert.equal(paper.summary, '');
    assert.equal(paper.status, 'queued');
    assert.match(paper.publishedAt, /^\d{4}(?:-\d{2}(?:-\d{2})?)?$/);
    assert.ok(paper.authors.length);
    assert.equal(new URL(paper.url).protocol, 'https:');
    assert.ok(paper.tags.some(tag => /^P[012]$/.test(tag)));
    assert.ok(paper.tags.length >= 2);
  }
  assert.equal(new Set(papers.map(paper => paper.id)).size, papers.length);
  assert.equal(storage.getItem(SUMMARY_IMPORT_KEY), 'complete');
});

test('legacy entries, custom fields and exact original backup survive import', () => {
  const original = [{ id: 'legacy', title: 'My paper', status: 'done', category: 'rsi',
    notes: '# 私人笔记\n\n不要覆盖', summary: '旧摘记', custom: { nested: true }, tags: ['Mine'] }];
  const storage = storageWith(original);
  const raw = storage.getItem(STORAGE_KEY);
  importSummaryPapers(storage);
  assert.deepEqual(JSON.parse(storage.getItem(STORAGE_KEY))[0], original[0]);
  assert.equal(storage.getItem(SUMMARY_BACKUP_KEY), raw);
  assert.equal(loadPapers(storage).length, original.length + summaryPapers.length);
});

test('title variants and arXiv PDF, HTML, host and version variants are deduplicated', () => {
  const first = summaryPapers[0];
  const byTitle = { ...first, id: 'personal', title: first.title.toUpperCase().replaceAll(':', ' — '),
    url: 'https://example.com/paper', status: 'done', notes: '我的版本', category: 'rl' };
  const byURL = { ...summaryPapers[1], id: 'another', title: 'My ReSum title',
    url: summaryPapers[1].url.replace('arxiv.org/abs/', 'export.arxiv.org/pdf/') + 'v3.pdf?download=1',
    status: 'reading', notes: '继续读' };
  const merged = mergeSummaryPapers([byTitle, byURL]);
  assert.equal(merged.length, summaryPapers.length);
  assert.deepEqual(merged.slice(0, 2), [byTitle, byURL]);
});

test('ID collision with a different paper retains both working detail destinations', () => {
  const original = { id: summaryPapers[0].id, title: 'Unrelated', url: '', notes: 'Keep me' };
  const merged = mergeSummaryPapers([original]);
  assert.deepEqual(merged[0], original);
  assert.equal(merged.length, summaryPapers.length + 1);
  assert.equal(new Set(merged.map(paper => paper.id)).size, merged.length);
});

test('refresh does not duplicate papers, reset edits or restore intentionally removed entries', () => {
  const storage = storageWith();
  importSummaryPapers(storage);
  let papers = loadPapers(storage);
  papers = papers.filter(paper => paper.id !== summaryPapers[0].id);
  const edited = papers.find(paper => paper.id === summaryPapers[1].id);
  edited.notes = '# 已经读过';
  edited.status = 'done';
  savePapers(storage, papers);
  const saved = storage.getItem(STORAGE_KEY);
  importSummaryPapers(storage);
  assert.equal(storage.getItem(STORAGE_KEY), saved);
});

test('corrupt storage is not replaced and a failed write never marks the import complete', () => {
  for (const raw of ['{broken', 'null', '[null]', '{}']) {
    const storage = storageWith();
    storage.setItem(STORAGE_KEY, raw);
    assert.throws(() => importSummaryPapers(storage));
    assert.equal(storage.getItem(STORAGE_KEY), raw);
    assert.equal(storage.getItem(SUMMARY_IMPORT_KEY), null);
  }
  const storage = storageWith([]);
  const setItem = storage.setItem;
  storage.setItem = (key, value) => {
    if (key === STORAGE_KEY) throw new Error('Quota exceeded');
    setItem(key, value);
  };
  assert.throws(() => importSummaryPapers(storage), /Quota exceeded/);
  assert.equal(storage.getItem(STORAGE_KEY), '[]');
  assert.equal(storage.getItem(SUMMARY_IMPORT_KEY), null);
  storage.setItem = setItem;
  importSummaryPapers(storage);
  assert.equal(loadPapers(storage).length, summaryPapers.length);
});

test('retry after marker failure is idempotent and leaves the original backup intact', () => {
  const storage = storageWith([{ id: 'old', title: 'Old', notes: 'Keep' }]);
  const original = storage.getItem(STORAGE_KEY);
  const setItem = storage.setItem;
  storage.setItem = (key, value) => {
    if (key === SUMMARY_IMPORT_KEY) throw new Error('Interrupted');
    setItem(key, value);
  };
  assert.throws(() => importSummaryPapers(storage), /Interrupted/);
  storage.setItem = setItem;
  importSummaryPapers(storage);
  assert.equal(loadPapers(storage).length, summaryPapers.length + 1);
  assert.equal(storage.getItem(SUMMARY_BACKUP_KEY), original);
});
