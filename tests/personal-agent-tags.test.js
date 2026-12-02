import test from 'node:test';
import assert from 'node:assert/strict';
import {
  STORAGE_KEY, PERSONAL_AGENT_TAG_MIGRATION_KEY, PERSONAL_AGENT_TAG_BACKUP_KEY,
  importSummaryPapers, importFeishuPapers, importContinualPapers,
  migratePersonalAgentTags, loadPapers, filterPapers,
} from '../assets/reading-store.js';

function storageWith(papers) {
  const values = new Map(papers === undefined ? [] : [[STORAGE_KEY, JSON.stringify(papers)]]);
  return {
    getItem: key => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
  };
}

test('a full library has three direct and two related papers, including the shared LongMemEval', () => {
  const storage = storageWith();
  importSummaryPapers(storage);
  importFeishuPapers(storage);
  importContinualPapers(storage);
  const before = loadPapers(storage);
  migratePersonalAgentTags(storage);
  const papers = loadPapers(storage);
  assert.equal(papers.length, before.length);
  const tagged = tag => filterPapers(papers, { category: 'continual-learning', tags: [tag] });
  assert.deepEqual(tagged('personal-agent').map(p => p.id).sort(), [
    'continual-locomo', 'continual-self-evolving-survey', 'summary-longmemeval',
  ]);
  assert.deepEqual(tagged('personal-agent-related').map(p => p.id).sort(), [
    'continual-lifelongagentbench', 'continual-memoryagentbench',
  ]);
  assert.equal(filterPapers(papers, { category: 'continual-learning' }).length, 16);
  assert.equal(papers.filter(p => p.url.includes('2410.10813')).length, 1);
});

test('an already imported library matches aliases and versioned sources while preserving personal data', () => {
  const originals = [
    { id: 'my-copy', title: '我的助手记忆论文', category: 'summary', status: 'done',
      url: 'https://export.arxiv.org/pdf/2410.10813v2.pdf?download=1#page=3',
      notes: '私人笔记 ![截图](attachment:mine)', tags: ['summary', 'Mine'], custom: { keep: true } },
    { id: 'deleted', title: 'MemoryAgentBench', category: 'rsi', tags: ['memory'],
      notes: '保留', deletedAt: '2026-12-01T00:00:00Z' },
    { id: 'continual-locomo', title: 'Unrelated ID collision', tags: ['custom'], notes: '不匹配' },
  ];
  const storage = storageWith(originals);
  const raw = storage.getItem(STORAGE_KEY);
  migratePersonalAgentTags(storage);
  const updated = JSON.parse(storage.getItem(STORAGE_KEY));
  assert.deepEqual(updated[0], { ...originals[0], tags: ['summary', 'Mine', 'personal-agent'] });
  assert.deepEqual(updated[1], { ...originals[1], tags: ['memory', 'personal-agent-related'] });
  assert.deepEqual(updated[2], originals[2]);
  assert.ok(!filterPapers(loadPapers(storage), { tags: ['personal-agent-related'] }).length);
  assert.equal(storage.getItem(PERSONAL_AGENT_TAG_BACKUP_KEY), raw);
  // Later user edits, including removing the new tag, survive refresh.
  updated[0].tags = ['summary', 'Mine'];
  storage.setItem(STORAGE_KEY, JSON.stringify(updated));
  migratePersonalAgentTags(storage);
  assert.deepEqual(JSON.parse(storage.getItem(STORAGE_KEY)), updated);
});

test('corrupt records and failed backup/save never mark migration complete and can be retried', () => {
  for (const raw of ['{broken', 'null', '[null]', '{}']) {
    const storage = storageWith();
    storage.setItem(STORAGE_KEY, raw);
    assert.throws(() => migratePersonalAgentTags(storage));
    assert.equal(storage.getItem(STORAGE_KEY), raw);
    assert.equal(storage.getItem(PERSONAL_AGENT_TAG_MIGRATION_KEY), null);
  }
  for (const failKey of [PERSONAL_AGENT_TAG_BACKUP_KEY, STORAGE_KEY, PERSONAL_AGENT_TAG_MIGRATION_KEY]) {
    const storage = storageWith([{ id: 'copy', title: 'LongMemEval', tags: [] }]);
    const raw = storage.getItem(STORAGE_KEY);
    const setItem = storage.setItem;
    storage.setItem = (key, value) => {
      if (key === failKey) throw new Error('Interrupted');
      setItem(key, value);
    };
    assert.throws(() => migratePersonalAgentTags(storage), /Interrupted/);
    assert.equal(storage.getItem(PERSONAL_AGENT_TAG_MIGRATION_KEY), null);
    if (failKey !== PERSONAL_AGENT_TAG_MIGRATION_KEY) assert.equal(storage.getItem(STORAGE_KEY), raw);
    storage.setItem = setItem;
    migratePersonalAgentTags(storage);
    assert.deepEqual(loadPapers(storage)[0].tags, ['personal-agent']);
    assert.equal(storage.getItem(PERSONAL_AGENT_TAG_BACKUP_KEY), raw);
    assert.equal(storage.getItem(PERSONAL_AGENT_TAG_MIGRATION_KEY), 'complete');
  }
});
