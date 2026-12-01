import test from 'node:test';
import assert from 'node:assert/strict';
import {
  STORAGE_KEY, SUMMARY_IMPORT_KEY, FEISHU_IMPORT_KEY, TAG_MIGRATION_KEY,
  SIMPLE_TAG_MIGRATION_KEY, SIMPLE_TAG_BACKUP_KEY, summaryTagVocabulary,
  importSummaryPapers, importFeishuPapers, migratePaperTags, simplifyPaperTags,
  loadPapers, savePapers, filterPapers, collectTags,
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

test('the Summary collection has only ten common tags and separate searchable priorities', () => {
  assert.deepEqual(new Set(curated.flatMap(paper => paper.tags)), new Set(summaryTagVocabulary));
  for (const paper of curated) {
    assert.ok(paper.tags.includes('summary'));
    assert.ok(paper.tags.every(tag => summaryTagVocabulary.includes(tag)), paper.id);
    assert.match(paper.priority, /^P[012]$/);
    assert.ok(paper.keywords.every(keyword => !paper.tags.includes(keyword)));
    assert.ok(paper.tags.length <= 5);
  }
  assert.equal(filterPapers(curated, { tags: ['summary', 'sft', 'rl'] }).length, 11);
  assert.equal(filterPapers(curated, { tags: ['coding'] }).length, 9);
  assert.equal(filterPapers(curated, { query: 'P0' }).length, 24);
  assert.equal(filterPapers(curated, { query: 'SUPO' })[0].id, 'summary-supo');
  const byFormerTag = filterPapers(curated, { query: 'Agent Compact' });
  const formerlyTagged = curated.filter(paper => paper.keywords.includes('Agent Compact'));
  assert.equal(formerlyTagged.length, 20);
  assert.ok(formerlyTagged.every(paper => byFormerTag.some(found => found.id === paper.id)));
});

test('previously imported libraries simplify generated tags while retaining personal records', () => {
  const originals = [
    { id: 'mine-resum', title: '自定义标题', url: 'https://export.arxiv.org/pdf/2509.13313v3.pdf#page=1',
      category: 'rsi', status: 'done', tags: ['P1', 'Agent Compact', 'RL', 'Continuation', 'SFT', 'summary', '必读'],
      notes: '# 我的笔记', summary: '摘记', custom: { keep: true }, keywords: ['我的关键词'] },
    { id: 'mine-memex', title: 'MemexRL', category: 'summary', tags: ['P0', 'Agent Memory', 'Indexed Memory', 'MemexRL', 'sft', 'rl'] },
    { id: 'personal', title: 'Personal paper', category: 'summary', tags: ['custom', 'P0', 'Agent Compact', 'summary'] },
    { id: 'summary-agentfold', title: 'Unrelated ID collision', category: 'frontier', tags: ['P2', 'Agent Compact'] },
  ];
  const storage = storageWith(originals);
  for (const key of [SUMMARY_IMPORT_KEY, FEISHU_IMPORT_KEY, TAG_MIGRATION_KEY]) storage.setItem(key, 'complete');
  const raw = storage.getItem(STORAGE_KEY);
  importSummaryPapers(storage);
  importFeishuPapers(storage);
  migratePaperTags(storage);
  simplifyPaperTags(storage);
  const updated = JSON.parse(storage.getItem(STORAGE_KEY));
  assert.equal(updated.length, originals.length, 'deleted curated entries are not restored');
  assert.deepEqual(updated[0].tags, ['summary', 'sft', 'rl', '必读']);
  assert.equal(updated[0].priority, 'P1', 'a personal priority takes precedence over the seed');
  assert.ok(updated[0].keywords.includes('我的关键词'));
  assert.ok(updated[0].keywords.includes('Continuation'));
  assert.deepEqual(updated[1].tags, ['summary', 'sft', 'rl', 'memory']);
  assert.deepEqual(updated.slice(2), originals.slice(2));
  for (let index = 0; index < 2; index++) {
    const { tags, keywords, priority, ...fields } = updated[index];
    const { tags: oldTags, keywords: oldKeywords, ...oldFields } = originals[index];
    assert.deepEqual(fields, oldFields);
  }
  assert.equal(storage.getItem(SIMPLE_TAG_BACKUP_KEY), raw);
  assert.equal(storage.getItem(SIMPLE_TAG_MIGRATION_KEY), 'complete');
});

test('full upgrade of all legacy tags produces the same ten-tag collection as a fresh import', () => {
  const legacy = curated.map(paper => ({
    ...paper, priority: undefined, keywords: undefined,
    tags: [paper.priority, ...paper.tags.map(tag => tag === 'sft' || tag === 'rl' ? tag.toUpperCase() : tag), ...paper.keywords],
  }));
  const upgraded = storageWith(legacy);
  migratePaperTags(upgraded);
  simplifyPaperTags(upgraded);
  assert.deepEqual(loadPapers(upgraded).map(paper => paper.tags), curated.map(paper => paper.tags));
  assert.equal(collectTags(loadPapers(upgraded)).length, 10);
  const fresh = storageWith();
  importSummaryPapers(fresh);
  importFeishuPapers(fresh);
  migratePaperTags(fresh);
  simplifyPaperTags(fresh);
  const papers = loadPapers(fresh).filter(paper => paper.category === 'summary');
  assert.deepEqual(papers.map(paper => paper.tags), curated.map(paper => paper.tags));
  assert.equal(collectTags(papers).length, 10);
});

test('later personal edits and intentional deletions survive reopening either page', () => {
  const storage = storageWith([{ ...summaryPapers[0], priority: 'P2', tags: ['P0', 'Agent Compact', 'SFT'] }]);
  simplifyPaperTags(storage);
  assert.equal(loadPapers(storage)[0].priority, 'P2');
  const papers = loadPapers(storage);
  papers[0].tags = ['summary', 'personal'];
  savePapers(storage, papers);
  const raw = storage.getItem(STORAGE_KEY);
  simplifyPaperTags(storage);
  assert.equal(storage.getItem(STORAGE_KEY), raw);
  savePapers(storage, []);
  simplifyPaperTags(storage);
  assert.deepEqual(loadPapers(storage), []);
  const empty = storageWith([]);
  simplifyPaperTags(empty);
  assert.deepEqual(loadPapers(empty), []);
});

test('corrupt storage is left untouched and backup or data failures allow safe retry', () => {
  for (const raw of ['{broken', '{}', 'null', '[null]']) {
    const storage = storageWith();
    storage.setItem(STORAGE_KEY, raw);
    assert.throws(() => simplifyPaperTags(storage));
    assert.equal(storage.getItem(STORAGE_KEY), raw);
    assert.equal(storage.getItem(SIMPLE_TAG_BACKUP_KEY), null);
    assert.equal(storage.getItem(SIMPLE_TAG_MIGRATION_KEY), null);
  }
  for (const failKey of [SIMPLE_TAG_BACKUP_KEY, STORAGE_KEY]) {
    const storage = storageWith([{ ...summaryPapers[0], tags: ['P0', 'Agent Compact', 'SFT', 'Midtrain'] }]);
    const raw = storage.getItem(STORAGE_KEY);
    const setItem = storage.setItem;
    storage.setItem = (key, value) => {
      if (key === failKey) throw new Error('Quota exceeded');
      setItem(key, value);
    };
    assert.throws(() => simplifyPaperTags(storage), /Quota exceeded/);
    assert.equal(storage.getItem(STORAGE_KEY), raw);
    assert.equal(storage.getItem(SIMPLE_TAG_MIGRATION_KEY), null);
    storage.setItem = setItem;
    simplifyPaperTags(storage);
    assert.deepEqual(loadPapers(storage)[0].tags, ['summary', 'sft']);
    assert.equal(storage.getItem(SIMPLE_TAG_BACKUP_KEY), raw);
  }
});

test('interrupted completion retries without changing the original backup or duplicating keywords', () => {
  const storage = storageWith([{ ...summaryPapers[0], tags: ['P0', 'Agent Compact', 'SFT', 'Midtrain'] }]);
  const raw = storage.getItem(STORAGE_KEY);
  const setItem = storage.setItem;
  storage.setItem = (key, value) => {
    if (key === SIMPLE_TAG_MIGRATION_KEY) throw new Error('Interrupted');
    setItem(key, value);
  };
  assert.throws(() => simplifyPaperTags(storage), /Interrupted/);
  const migrated = storage.getItem(STORAGE_KEY);
  storage.setItem = setItem;
  simplifyPaperTags(storage);
  assert.equal(storage.getItem(STORAGE_KEY), migrated);
  assert.equal(storage.getItem(SIMPLE_TAG_BACKUP_KEY), raw);
  assert.equal(storage.getItem(SIMPLE_TAG_MIGRATION_KEY), 'complete');
});
