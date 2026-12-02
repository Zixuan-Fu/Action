import test from 'node:test';
import assert from 'node:assert/strict';
import {
  STORAGE_KEY, normalizePapers, loadPapers, savePapers, filterPapers, collectTags,
  trashPaper, restorePaper, isPaperDeleted, importSummaryPapers, importFeishuPapers,
  migratePaperTags, simplifyPaperTags,
} from '../assets/reading-store.js';

function memoryStorage(papers) {
  const values = new Map([[STORAGE_KEY, JSON.stringify(papers)]]);
  return {
    getItem(key) { return values.get(key) ?? null; },
    setItem(key, value) { values.set(key, value); },
  };
}

const examples = () => normalizePapers([
  {
    id: 'keep', title: 'Keep this paper', category: 'rl', tags: ['shared'], status: 'done',
    notes: '# 其他论文的原笔记', custom: { keep: true },
  },
  {
    id: 'remove', title: 'Delete and restore', category: 'summary', status: 'queued',
    tags: ['summary', 'unique'], notes: '# 我的总结\n\n$ C_t $\n\n![截图](attachment:b4b05cdd-69f8-4b3b-a022-96d26f60ce05)',
    priority: 'P0', aliases: ['Original title'], custom: { keep: ['all fields'] },
  },
]);

test('deleting removes a paper from every active filter and tag count, while retaining its full record', () => {
  const original = examples();
  const storage = memoryStorage(original);
  trashPaper(storage, 'remove');
  const reloaded = loadPapers(storage);
  assert.deepEqual(filterPapers(reloaded).map(paper => paper.id), ['keep']);
  for (const filter of [{ category: 'summary' }, { status: 'queued' }, { query: 'Delete' }, { tags: ['unique'] }]) {
    assert.deepEqual(filterPapers(reloaded, filter), []);
  }
  assert.deepEqual(collectTags(reloaded), [{ tag: 'shared', count: 1 }]);
  const removed = reloaded.find(paper => paper.id === 'remove');
  assert.ok(isPaperDeleted(removed));
  assert.ok(Number.isFinite(Date.parse(removed.deletedAt)));
  const { deletedAt, ...retained } = removed;
  assert.deepEqual(retained, original[1]);
  assert.deepEqual(reloaded[0], original[0]);
});

test('restoration after reload retains the same ID, position, notes, image references and custom fields', () => {
  const original = examples();
  const storage = memoryStorage(original);
  trashPaper(storage, 'remove');
  assert.deepEqual(restorePaper(storage, 'remove'), original);
  assert.deepEqual(loadPapers(storage), original);
  assert.deepEqual(filterPapers(loadPapers(storage), { tags: ['unique'] }), [original[1]]);
});

test('delete and restore read the latest library, preserving changes from other tabs and other deleted entries', () => {
  const storage = memoryStorage(examples());
  const edited = loadPapers(storage);
  edited[1].notes = '另一页刚保存的笔记';
  edited.push(...normalizePapers([{ id: 'new', title: 'A new paper' }]));
  savePapers(storage, edited);
  trashPaper(storage, 'remove');
  trashPaper(storage, 'keep');
  const restored = restorePaper(storage, 'remove');
  assert.ok(isPaperDeleted(restored.find(paper => paper.id === 'keep')));
  assert.equal(restored.find(paper => paper.id === 'remove').notes, '另一页刚保存的笔记');
  assert.ok(restored.some(paper => paper.id === 'new'));
  assert.equal(restored.length, 3);
  const before = storage.getItem(STORAGE_KEY);
  assert.throws(() => restorePaper(storage, 'remove'), /已经恢复/);
  assert.throws(() => trashPaper(storage, 'keep'), /已经删除/);
  assert.throws(() => trashPaper(storage, 'missing'), /已不在/);
  assert.equal(storage.getItem(STORAGE_KEY), before);
});

test('deleting the final active paper stays empty after refresh and curated imports do not resurrect deleted papers', () => {
  const storage = memoryStorage([]);
  importSummaryPapers(storage);
  importFeishuPapers(storage);
  migratePaperTags(storage);
  simplifyPaperTags(storage);
  const selected = filterPapers(loadPapers(storage))[0];
  trashPaper(storage, selected.id);
  const before = storage.getItem(STORAGE_KEY);
  importSummaryPapers(storage);
  importFeishuPapers(storage);
  migratePaperTags(storage);
  simplifyPaperTags(storage);
  assert.equal(storage.getItem(STORAGE_KEY), before);
  assert.ok(!filterPapers(loadPapers(storage)).some(paper => paper.id === selected.id));

  const single = memoryStorage([examples()[1]]);
  trashPaper(single, 'remove');
  assert.deepEqual(filterPapers(loadPapers(single)), []);
  assert.deepEqual(collectTags(loadPapers(single)), []);
  assert.equal(loadPapers(single).filter(isPaperDeleted).length, 1);
});

test('failed deletion or restoration writes and corrupt data never replace the existing records', () => {
  for (const deleted of [false, true]) {
    const storage = memoryStorage(examples());
    if (deleted) trashPaper(storage, 'remove');
    const original = storage.getItem(STORAGE_KEY);
    storage.setItem = () => { throw new Error('QuotaExceededError'); };
    assert.throws(() => (deleted ? restorePaper : trashPaper)(storage, 'remove'), /原有记录没有改变/);
    assert.equal(storage.getItem(STORAGE_KEY), original);
  }
  const corrupt = memoryStorage([]);
  corrupt.setItem(STORAGE_KEY, '{broken');
  assert.throws(() => trashPaper(corrupt, 'remove'));
  assert.throws(() => restorePaper(corrupt, 'remove'));
  assert.equal(corrupt.getItem(STORAGE_KEY), '{broken');
});
