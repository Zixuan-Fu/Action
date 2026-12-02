import { summaryPapers } from './summary-papers.js?v=20261202-simple-tags';
import { feishuPapers } from './feishu-papers.js?v=20261202-simple-tags';
import { continualPapers } from './continual-papers.js?v=20261202-personal-agent';
import { novemberAgentPapers } from './november-agent-papers.js?v=20261202';

export const STORAGE_KEY = 'xing-paper-library';
export const SUMMARY_IMPORT_KEY = `${STORAGE_KEY}:summary-20261201`;
export const SUMMARY_BACKUP_KEY = `${SUMMARY_IMPORT_KEY}:backup`;
export const FEISHU_IMPORT_KEY = `${STORAGE_KEY}:feishu-20261201`;
export const FEISHU_BACKUP_KEY = `${FEISHU_IMPORT_KEY}:backup`;
export const CONTINUAL_IMPORT_KEY = `${STORAGE_KEY}:continual-20261202`;
export const CONTINUAL_BACKUP_KEY = `${CONTINUAL_IMPORT_KEY}:backup`;
export const NOVEMBER_AGENT_IMPORT_KEY = `${STORAGE_KEY}:november-agents-20261202`;
export const NOVEMBER_AGENT_BACKUP_KEY = `${NOVEMBER_AGENT_IMPORT_KEY}:backup`;
export const TAG_MIGRATION_KEY = `${STORAGE_KEY}:tags-20261202`;
export const TAG_BACKUP_KEY = `${TAG_MIGRATION_KEY}:backup`;
export const SIMPLE_TAG_MIGRATION_KEY = `${STORAGE_KEY}:simple-tags-20261202`;
export const SIMPLE_TAG_BACKUP_KEY = `${SIMPLE_TAG_MIGRATION_KEY}:backup`;
export const PERSONAL_AGENT_TAG_MIGRATION_KEY = `${STORAGE_KEY}:personal-agent-tags-20261202`;
export const PERSONAL_AGENT_TAG_BACKUP_KEY = `${PERSONAL_AGENT_TAG_MIGRATION_KEY}:backup`;

export const summaryTagVocabulary = [
  'summary', 'sft', 'rl', 'training-free', 'memory', 'coding',
  'benchmark', 'survey', 'theory', 'dataset',
];

export const categories = [
  { id: 'frontier', label: '前沿模型' },
  { id: 'rl', label: 'RL' },
  { id: 'infra', label: 'infra' },
  { id: 'rsi', label: 'RSI' },
  { id: 'summary', label: 'Summary' },
  { id: 'continual-learning', label: 'continual learning' },
];

export const statuses = [
  { id: 'queued', label: '待读' },
  { id: 'reading', label: '在读' },
  { id: 'done', label: '已读' },
];

export const defaultPapers = [
  {
    id: '001', title: 'Attention Is All You Need', meta: 'Vaswani et al. · 2017',
    url: 'https://arxiv.org/abs/1706.03762', category: 'frontier',
    tags: ['transformer', 'foundation'], status: 'done', notes: '',
    summary: '以注意力机制替代循环结构，重新定义序列建模的基本单位。',
  },
  {
    id: '002', title: 'The Bitter Lesson', meta: 'Rich Sutton · 2019',
    url: 'http://www.incompleteideas.net/IncIdeas/BitterLesson.html', category: 'rl',
    sourceName: 'Incomplete Ideas', tags: ['reinforcement learning', 'scaling'],
    status: 'reading', notes: '',
    summary: '关于通用方法、计算规模和研究直觉之间关系的一则短文。',
  },
  {
    id: '003', title: 'A Survey on Large Language Model based Autonomous Agents',
    meta: 'Wang et al. · 2023', url: 'https://arxiv.org/abs/2308.11432', category: 'rsi',
    tags: ['agents', 'survey'], status: 'queued', notes: '',
    summary: '建立智能体研究的地图：记忆、规划、工具使用与反馈闭环。',
  },
];

export const categoryLabel = id => categories.find(item => item.id === id)?.label || '前沿模型';
export const statusLabel = id => statuses.find(item => item.id === id)?.label || '待读';
export const tagKey = tag => String(tag).trim().toLocaleLowerCase();

export function paperCategories(paper) {
  return [...new Set([paper.category, ...(Array.isArray(paper.collections) ? paper.collections : [])])]
    .filter(id => categories.some(item => item.id === id));
}

export function normalizeTags(value) {
  const tags = Array.isArray(value) ? value : String(value || '').split(/[,，;；\n]/);
  const seen = new Set();
  return tags.map(tag => {
    const text = String(tag).trim();
    const key = tagKey(text);
    return summaryTagVocabulary.includes(key) ? key : text;
  }).filter(tag => {
    const key = tagKey(tag);
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function paperTags(paper) {
  return normalizeTags([
    ...normalizeTags(paper.tags),
    ...(paper.category === 'summary' ? ['summary'] : []),
  ]);
}

function inferCategory(paper) {
  const known = defaultPapers.find(item => item.id === String(paper.id) && item.title === paper.title);
  if (known) return known.category;
  const text = [paper.title, ...normalizeTags(paper.tags)].join(' ').toLowerCase();
  if (/\brsi\b|self.improv|self.evolv|autonomous agent/.test(text)) return 'rsi';
  if (/\binfra\b|inference|distributed|\bvllm\b|\bgpu\b/.test(text)) return 'infra';
  if (/reinforcement|\brl\b|\brlhf\b|\brlvr\b|\bdpo\b/.test(text)) return 'rl';
  return 'frontier';
}

export function normalizePapers(papers) {
  if (!Array.isArray(papers) || papers.some(paper => !paper || typeof paper !== 'object' || Array.isArray(paper))) {
    throw new Error('阅读记录的格式不正确，请先备份浏览器中的原始记录。');
  }
  const used = new Set();
  return papers.map((paper, index) => {
    const base = String(paper.id || `entry-${index + 1}`);
    let id = base;
    while (used.has(id)) id += `-${index + 1}`;
    used.add(id);
    const category = categories.some(item => item.id === paper.category) ? paper.category : inferCategory(paper);
    return {
      ...paper, id,
      title: String(paper.title || '未命名文章'),
      meta: String(paper.meta || ''), url: String(paper.url || ''),
      sourceName: String(paper.sourceName || ''),
      category,
      status: statuses.some(item => item.id === paper.status) ? paper.status : 'queued',
      tags: paperTags({ ...paper, category }), summary: String(paper.summary || ''),
      notes: String(paper.notes || ''),
    };
  });
}

export function loadPapers(storage) {
  const raw = storage.getItem(STORAGE_KEY);
  return normalizePapers(raw === null ? defaultPapers : JSON.parse(raw));
}

function paperKeys(paper) {
  const titles = [paper.title, ...(Array.isArray(paper.aliases) ? paper.aliases : [])]
    .map(title => String(title || '').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu, ''))
    .filter(Boolean);
  const source = sourceInfo(paper.url)?.href;
  const url = source ? new URL(source) : null;
  if (url) { url.hash = ''; url.search = ''; }
  const canonical = url ? url.href.replace(/v\d+$/, '').replace(/\/$/, '').replace(/^http:/, 'https:') : '';
  return [...titles.map(title => `title:${title}`), canonical && `url:${canonical}`].filter(Boolean);
}

function mergePaperCollection(existing, incoming) {
  // Validate before changing storage, while preserving every existing field verbatim.
  normalizePapers(existing);
  const merged = [...existing];
  const keys = new Set(existing.flatMap(paperKeys));
  const ids = new Set(existing.map(paper => String(paper.id)));
  for (const paper of incoming) {
    const ownKeys = paperKeys(paper);
    if (ownKeys.some(key => keys.has(key))) continue;
    let id = paper.id;
    while (ids.has(id)) id += '-import';
    merged.push({ ...paper, id, tags: [...paper.tags], authors: [...paper.authors] });
    ids.add(id);
    ownKeys.forEach(key => keys.add(key));
  }
  return merged;
}

export function mergeSummaryPapers(existing) {
  return mergePaperCollection(existing, summaryPapers);
}

export function mergeFeishuPapers(existing) {
  return mergePaperCollection(existing, feishuPapers);
}

export function mergeContinualPapers(existing) {
  const curatedKeys = new Set(continualPapers.flatMap(paperKeys));
  return mergePaperCollection(existing, continualPapers).map(paper => {
    if (paper.category === 'continual-learning' || !paperKeys(paper).some(key => curatedKeys.has(key))) {
      return paper;
    }
    // Cross-list an existing paper without moving it or replacing personal data.
    return { ...paper, collections: [...new Set([
      ...(Array.isArray(paper.collections) ? paper.collections : []), 'continual-learning',
    ])] };
  });
}

export function mergeNovemberAgentPapers(existing) {
  const curatedByKey = new Map();
  for (const paper of novemberAgentPapers) {
    for (const key of paperKeys(paper)) curatedByKey.set(key, paper);
  }
  return mergePaperCollection(existing, novemberAgentPapers).map(paper => {
    const curated = paperKeys(paper).map(key => curatedByKey.get(key)).find(Boolean);
    if (!curated) return paper;
    const collections = [...new Set([
      ...(Array.isArray(paper.collections) ? paper.collections : []),
      ...paperCategories(curated).filter(category => category !== paper.category),
    ])];
    // Reuse existing copies, including deleted records, without replacing personal data.
    return {
      ...paper,
      ...(collections.length ? { collections } : {}),
      tags: normalizeTags([...normalizeTags(paper.tags), ...curated.tags]),
    };
  });
}

function importPaperCollection(storage, incoming, importKey, backupKey, merge = existing => mergePaperCollection(existing, incoming)) {
  if (storage.getItem(importKey) === 'complete') return;
  const raw = storage.getItem(STORAGE_KEY);
  const merged = merge(raw === null ? defaultPapers : JSON.parse(raw));
  if (raw !== null && storage.getItem(backupKey) === null) {
    storage.setItem(backupKey, raw);
  }
  // Write the completion marker last so an interrupted import can safely retry.
  savePapers(storage, merged);
  storage.setItem(importKey, 'complete');
}

export function importSummaryPapers(storage) {
  importPaperCollection(storage, summaryPapers, SUMMARY_IMPORT_KEY, SUMMARY_BACKUP_KEY);
}

export function importFeishuPapers(storage) {
  importPaperCollection(storage, feishuPapers, FEISHU_IMPORT_KEY, FEISHU_BACKUP_KEY);
}

export function importContinualPapers(storage) {
  importPaperCollection(storage, continualPapers, CONTINUAL_IMPORT_KEY, CONTINUAL_BACKUP_KEY, mergeContinualPapers);
}

export function importNovemberAgentPapers(storage) {
  importPaperCollection(storage, novemberAgentPapers, NOVEMBER_AGENT_IMPORT_KEY,
    NOVEMBER_AGENT_BACKUP_KEY, mergeNovemberAgentPapers);
}

export function migratePaperTags(storage) {
  if (storage.getItem(TAG_MIGRATION_KEY) === 'complete') return;
  const raw = storage.getItem(STORAGE_KEY);
  const existing = raw === null ? defaultPapers : JSON.parse(raw);
  normalizePapers(existing);
  const requiredTags = new Map();
  for (const paper of [...summaryPapers, ...feishuPapers]) {
    const tags = paper.tags.filter(tag => ['sft', 'rl', 'summary'].includes(tag));
    for (const key of paperKeys(paper)) requiredTags.set(key, tags);
  }
  const updated = existing.map(paper => ({
    ...paper,
    // Match paper identity, never seed IDs: users can rename or move an entry.
    tags: paperTags({ ...paper, tags: [
      ...normalizeTags(paper.tags),
      ...paperKeys(paper).flatMap(key => requiredTags.get(key) || []),
    ] }),
  }));
  if (raw !== null && storage.getItem(TAG_BACKUP_KEY) === null) storage.setItem(TAG_BACKUP_KEY, raw);
  savePapers(storage, updated);
  storage.setItem(TAG_MIGRATION_KEY, 'complete');
}

export function simplifyPaperTags(storage) {
  if (storage.getItem(SIMPLE_TAG_MIGRATION_KEY) === 'complete') return;
  const raw = storage.getItem(STORAGE_KEY);
  const existing = raw === null ? defaultPapers : JSON.parse(raw);
  normalizePapers(existing);
  const curatedByKey = new Map();
  for (const paper of [...summaryPapers, ...feishuPapers]) {
    for (const key of paperKeys(paper)) curatedByKey.set(key, paper);
  }
  const updated = existing.map(paper => {
    const curated = paperKeys(paper).map(key => curatedByKey.get(key)).find(Boolean);
    if (!curated) return paper;
    const tags = normalizeTags(paper.tags);
    const retired = new Set(curated.keywords.map(tagKey));
    return {
      ...paper,
      tags: normalizeTags([...curated.tags, ...tags.filter(tag =>
        !retired.has(tagKey(tag)) && !/^p[012]$/i.test(tag))]),
      priority: paper.priority ?? tags.find(tag => /^p[012]$/i.test(tag))?.toUpperCase() ?? curated.priority,
      // Former tag details stay searchable without crowding the filter controls.
      keywords: normalizeTags([
        ...(Array.isArray(paper.keywords) ? paper.keywords : []), ...curated.keywords,
      ]),
    };
  });
  if (raw !== null && storage.getItem(SIMPLE_TAG_BACKUP_KEY) === null) {
    storage.setItem(SIMPLE_TAG_BACKUP_KEY, raw);
  }
  savePapers(storage, updated);
  storage.setItem(SIMPLE_TAG_MIGRATION_KEY, 'complete');
}

export function savePapers(storage, papers) {
  storage.setItem(STORAGE_KEY, JSON.stringify(papers.map(paper => ({ ...paper, tags: paperTags(paper) }))));
}

// Apply the reviewed topic tags even when this collection was imported earlier.
// Match by paper identity so shared entries and renamed user copies also receive them.
export function migratePersonalAgentTags(storage) {
  if (storage.getItem(PERSONAL_AGENT_TAG_MIGRATION_KEY) === 'complete') return;
  const raw = storage.getItem(STORAGE_KEY);
  const existing = raw === null ? defaultPapers : JSON.parse(raw);
  normalizePapers(existing);
  const tagsByKey = new Map();
  for (const paper of continualPapers) {
    const tags = paper.tags.filter(tag => ['personal-agent', 'personal-agent-related'].includes(tag));
    if (tags.length) for (const key of paperKeys(paper)) tagsByKey.set(key, tags);
  }
  const updated = existing.map(paper => {
    const tags = paperKeys(paper).flatMap(key => tagsByKey.get(key) || []);
    return tags.length ? { ...paper, tags: normalizeTags([...normalizeTags(paper.tags), ...tags]) } : paper;
  });
  if (raw !== null && storage.getItem(PERSONAL_AGENT_TAG_BACKUP_KEY) === null) {
    storage.setItem(PERSONAL_AGENT_TAG_BACKUP_KEY, raw);
  }
  savePapers(storage, updated);
  storage.setItem(PERSONAL_AGENT_TAG_MIGRATION_KEY, 'complete');
}

export const isPaperDeleted = paper => typeof paper.deletedAt === 'string' && !!paper.deletedAt;

function changePaperDeletion(storage, id, deleted) {
  const latest = loadPapers(storage);
  const paper = latest.find(item => item.id === id);
  if (!paper) throw new Error('这篇论文已不在当前浏览器的记录中，请刷新后重试。');
  if (isPaperDeleted(paper) === deleted) {
    throw new Error(deleted ? '这篇论文已经删除。' : '这篇论文已经恢复，无需重复操作。');
  }
  const updated = latest.map(item => {
    if (item.id !== id) return item;
    if (deleted) return { ...item, deletedAt: new Date().toISOString() };
    const { deletedAt, ...restored } = item;
    return restored;
  });
  // Keep the record and its deletion marker in the same atomic storage write.
  // Imports still see its identity, and restoring preserves IDs, order and notes.
  try { savePapers(storage, updated); }
  catch { throw new Error('操作未能保存，请检查浏览器储存空间后重试。原有记录没有改变。'); }
  return updated;
}

export const trashPaper = (storage, id) => changePaperDeletion(storage, id, true);
export const restorePaper = (storage, id) => changePaperDeletion(storage, id, false);

export function filterPapers(papers, { category = 'all', status = 'all', query = '', tags = [] } = {}) {
  const words = query.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
  return papers.filter(paper => {
    if (isPaperDeleted(paper)) return false;
    if (category !== 'all' && !paperCategories(paper).includes(category)) return false;
    if (status !== 'all' && paper.status !== status) return false;
    const ownTags = paper.tags.map(tagKey);
    if (!tags.every(tag => ownTags.includes(tagKey(tag)))) return false;
    const text = [paper.title, paper.meta, paper.summary, paper.notes, paper.sourceName,
      paper.url, ...paperCategories(paper).map(categoryLabel), ...paper.tags,
      paper.priority, ...(Array.isArray(paper.keywords) ? paper.keywords : []),
      ...(Array.isArray(paper.aliases) ? paper.aliases : [])].join(' ').toLocaleLowerCase();
    return words.every(word => text.includes(word));
  });
}

export function collectTags(papers) {
  const result = new Map();
  for (const paper of papers) {
    if (isPaperDeleted(paper)) continue;
    for (const tag of paper.tags) {
      const key = tagKey(tag);
      const current = result.get(key) || { tag, count: 0 };
      current.count += 1;
      result.set(key, current);
    }
  }
  return [...result.values()].sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}

export function sourceInfo(value, sourceName = '') {
  let url;
  try {
    url = new URL(value);
    if (!['http:', 'https:'].includes(url.protocol)) return null;
  } catch { return null; }
  const host = url.hostname.toLowerCase().replace(/^www\./, '');
  if (host === 'arxiv.org' || host === 'export.arxiv.org') {
    const id = url.pathname.replace(/^\/(abs|pdf|html)\//, '').replace(/\.pdf$/, '').replace(/\/$/, '');
    if (/^(\d{4}\.\d{4,5}(v\d+)?|[a-z-]+(\.[a-z]{2})?\/\d{7}(v\d+)?)$/i.test(id)) {
      return { label: `arXiv:${id}`, href: `https://arxiv.org/abs/${id}` };
    }
  }
  const known = {
    'github.com': 'GitHub', 'huggingface.co': 'Hugging Face',
    'incompleteideas.net': 'Incomplete Ideas', 'openai.com': 'OpenAI',
    'anthropic.com': 'Anthropic', 'deepmind.google': 'Google DeepMind',
    'nature.com': 'Nature', 'distill.pub': 'Distill', 'medium.com': 'Medium',
  };
  return { label: sourceName.trim() || known[host] || host, href: url.href };
}
