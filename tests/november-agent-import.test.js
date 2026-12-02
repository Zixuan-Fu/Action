import test from 'node:test';
import assert from 'node:assert/strict';
import {
  STORAGE_KEY, NOVEMBER_AGENT_IMPORT_KEY, NOVEMBER_AGENT_BACKUP_KEY,
  categories, summaryTagVocabulary, paperCategories, filterPapers, loadPapers, savePapers,
  importSummaryPapers, importFeishuPapers, importContinualPapers,
  importNovemberAgentPapers, mergeNovemberAgentPapers, trashPaper, restorePaper,
} from '../assets/reading-store.js';
import { novemberAgentPapers } from '../assets/november-agent-papers.js';

function storageWith(papers) {
  const values = new Map(papers === undefined ? [] : [[STORAGE_KEY, JSON.stringify(papers)]]);
  return {
    getItem: key => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
  };
}

test('the November list adds 18 unique entries to an already imported library', () => {
  const storage = storageWith();
  importSummaryPapers(storage);
  importFeishuPapers(storage);
  importContinualPapers(storage);
  const before = loadPapers(storage);
  const raw = storage.getItem(STORAGE_KEY);
  importNovemberAgentPapers(storage);
  const papers = loadPapers(storage);
  assert.equal(papers.length, before.length + 18);
  assert.deepEqual(papers.slice(0, before.length), before);
  assert.equal(papers.filter(p => p.url.includes('2611.34147')).length, 1);
  assert.equal(storage.getItem(NOVEMBER_AGENT_BACKUP_KEY), raw);
  assert.equal(storage.getItem(NOVEMBER_AGENT_IMPORT_KEY), 'complete');
  for (const { id } of categories) {
    const expected = novemberAgentPapers.filter(p => paperCategories(p).includes(id)).length;
    assert.equal(filterPapers(papers, { category: id }).length,
      filterPapers(before, { category: id }).length + expected);
  }
});

test('existing versioned links and aliases are reused and cross-listed without replacing personal data', () => {
  const originals = [
    { id: 'my-context', title: '我的上下文论文', category: 'rsi', status: 'done',
      url: 'https://export.arxiv.org/pdf/2611.34147v2.pdf?download=1#page=3',
      notes: '# 原笔记\n\n![原图](attachment:keep-me)', summary: '我写的简介',
      tags: ['Mine'], custom: { keep: true } },
    { id: 'my-somem', title: 'SoMem', category: 'rl', tags: ['memory'], notes: '保留',
      collections: ['infra'], deletedAt: '2026-12-01T00:00:00.000Z' },
    { id: 'november-efficientskill', title: 'Unrelated ID collision', tags: [], notes: '不相关条目' },
  ];
  const snapshot = structuredClone(originals);
  const merged = mergeNovemberAgentPapers(originals);
  assert.deepEqual(originals, snapshot);
  assert.equal(merged.length, originals.length + novemberAgentPapers.length - 2);
  assert.equal(new Set(merged.map(p => p.id)).size, merged.length);
  for (let i = 0; i < 2; i++) {
    const { tags, collections, ...actual } = merged[i];
    const { tags: oldTags, collections: oldCollections, ...expected } = originals[i];
    assert.deepEqual(actual, expected);
    assert.ok(oldTags.every(tag => tags.includes(tag)));
  }
  assert.deepEqual(merged[0].collections, ['summary', 'infra']);
  assert.deepEqual(merged[1].collections, ['infra', 'continual-learning', 'summary']);
  assert.deepEqual(merged[2], originals[2]);
  const storage = storageWith(merged);
  assert.ok(!filterPapers(loadPapers(storage)).some(p => p.id === 'my-somem'));
  const restored = restorePaper(storage, 'my-somem');
  assert.ok(filterPapers(restored, { category: 'summary', tags: ['memory'] })
    .some(p => p.id === 'my-somem'));
});

test('refresh keeps edits and deletions and does not import the list again', () => {
  const storage = storageWith([]);
  importNovemberAgentPapers(storage);
  const papers = loadPapers(storage);
  papers[0].notes = '# 我的笔记';
  papers[0].category = 'frontier';
  papers[0].tags = ['custom'];
  papers[0].status = 'done';
  savePapers(storage, papers);
  trashPaper(storage, papers[0].id);
  const raw = storage.getItem(STORAGE_KEY);
  importNovemberAgentPapers(storage);
  assert.equal(storage.getItem(STORAGE_KEY), raw);
  assert.equal(filterPapers(loadPapers(storage)).length, 17);
  const restored = restorePaper(storage, papers[0].id).find(p => p.id === papers[0].id);
  assert.equal(restored.notes, '# 我的笔记');
  assert.equal(restored.category, 'frontier');
  assert.deepEqual(restored.tags, ['custom']);
});

test('invalid records and failed backups or saves preserve the original data for retry', () => {
  for (const raw of ['{broken', 'null', '[null]', '{}']) {
    const storage = storageWith();
    storage.setItem(STORAGE_KEY, raw);
    assert.throws(() => importNovemberAgentPapers(storage));
    assert.equal(storage.getItem(STORAGE_KEY), raw);
    assert.equal(storage.getItem(NOVEMBER_AGENT_IMPORT_KEY), null);
  }
  for (const failKey of [NOVEMBER_AGENT_BACKUP_KEY, STORAGE_KEY]) {
    const storage = storageWith([]);
    const setItem = storage.setItem;
    storage.setItem = (key, value) => {
      if (key === failKey) throw new Error('Quota exceeded');
      setItem(key, value);
    };
    assert.throws(() => importNovemberAgentPapers(storage), /Quota exceeded/);
    assert.equal(storage.getItem(STORAGE_KEY), '[]');
    assert.equal(storage.getItem(NOVEMBER_AGENT_IMPORT_KEY), null);
  }
});

test('an interrupted completion can retry without duplicating cross-listed papers', () => {
  const storage = storageWith([{ id: 'existing', title: 'Letting Models Manage Their Own Context',
    category: 'frontier', tags: [], notes: '原有笔记' }]);
  const raw = storage.getItem(STORAGE_KEY);
  const setItem = storage.setItem;
  storage.setItem = (key, value) => {
    if (key === NOVEMBER_AGENT_IMPORT_KEY) throw new Error('Interrupted');
    setItem(key, value);
  };
  assert.throws(() => importNovemberAgentPapers(storage), /Interrupted/);
  storage.setItem = setItem;
  importNovemberAgentPapers(storage);
  const papers = loadPapers(storage);
  assert.equal(papers.length, novemberAgentPapers.length);
  assert.equal(papers[0].notes, '原有笔记');
  assert.deepEqual(papers[0].collections, ['summary', 'infra']);
  assert.equal(storage.getItem(NOVEMBER_AGENT_BACKUP_KEY), raw);
});

test('the source list distinguishes the official guide and uses a small reviewed vocabulary', () => {
  assert.equal(novemberAgentPapers.length, 18);
  assert.equal(new Set(novemberAgentPapers.map(p => p.url)).size, 18);
  const guide = novemberAgentPapers.filter(p => p.dateType === 'article');
  assert.equal(guide.length, 1);
  assert.equal(guide[0].sourceName, 'Anthropic');
  assert.match(guide[0].meta, /官方指南/);
  const allowedTags = new Set([...summaryTagVocabulary, 'personal-agent', 'personal-agent-related']);
  for (const paper of novemberAgentPapers) {
    assert.equal(paper.status, 'queued');
    assert.equal(paper.notes, '');
    assert.ok(paper.authors.length);
    assert.match(paper.publishedAt, /^2026-11-\d{2}$/);
    assert.ok(paper.summary);
    assert.ok(paper.abstract);
    assert.ok(paper.tags.every(tag => allowedTags.has(tag)));
    assert.equal(paperCategories(paper).length, 1 + (paper.collections?.length || 0));
    if (paperCategories(paper).includes('summary')) assert.ok(paper.tags.includes('summary'));
  }
  assert.deepEqual(novemberAgentPapers.filter(p => p.tags.includes('rl')).map(p => p.id),
    ['november-autorl', 'november-s3']);
  assert.deepEqual(novemberAgentPapers.filter(p => p.tags.includes('sft')).map(p => p.id),
    ['november-controllable-cot']);
});
