import { Marked, Renderer } from './vendor/marked/marked.esm.js?v=18.3.0';
import katex from './vendor/katex/katex.mjs?v=0.19.1';
import { attachmentId } from './reading-images.js?v=20261202-media';

export function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;',
  }[char]));
}

function safeUrl(value, image = false) {
  const href = String(value).trim();
  if (!href || /[\u0000-\u001f\u007f]/.test(href)) return null;
  if (image && /^data:image\/(?:png|jpeg|gif|webp);base64,[a-z\d+/]+={0,2}$/i.test(href)) return href;
  try {
    const url = new URL(href, 'https://markdown.invalid/');
    if (!['http:', 'https:', ...(image ? [] : ['mailto:'])].includes(url.protocol)) return null;
    return href;
  } catch { return null; }
}

function mathToken(source, block = false) {
  const indent = block ? source.match(/^ {0,3}/)[0].length : 0;
  const text = source.slice(indent);
  const delimiters = block ? [['$$', '$$'], ['\\[', '\\]']]
    : [['$$', '$$'], ['\\[', '\\]'], ['\\(', '\\)'], ['$', '$']];
  for (const [open, close] of delimiters) {
    if (!text.startsWith(open)) continue;
    if (open === '$' && text.startsWith('$$')) return;
    let end = text.indexOf(close, open.length);
    while (end !== -1) {
      const slashes = text.slice(0, end).match(/\\+$/)?.[0].length || 0;
      if (slashes % 2 === 0) break;
      end = text.indexOf(close, end + close.length);
    }
    if (end === -1) return;
    const formula = text.slice(open.length, end);
    if (!formula.trim()) return;
    if (open === '$') {
      // Allow padding in pasted formulas without treating amounts followed
      // by prose ("$10，公式 $ C_t $") as the start of a formula.
      const after = text[end + 1] || '';
      const padded = /^\s|\s$/.test(formula);
      const priceWithProse = padded && /^\s*\d/.test(formula)
        && /\p{Script=Han}|[A-Za-z]{2,}/u.test(formula)
        && !/[\\_^{}=+*\/<>()\[\]-]/.test(formula);
      if (/\n/.test(formula) || /\d/.test(after) || priceWithProse) return;
    }
    let length = indent + end + close.length;
    if (block) {
      const tail = source.slice(length).match(/^[\t ]*(?:\n|$)/);
      if (!tail) return;
      length += tail[0].length;
    }
    return { type: block ? 'blockMath' : 'inlineMath', raw: source.slice(0, length),
      text: formula.trim(), display: open === '$$' || open === '\\[' };
  }
}

function renderMath(token) {
  const rendered = katex.renderToString(token.text, {
    displayMode: token.display, throwOnError: false, trust: false,
    strict: 'ignore', maxExpand: 1000, maxSize: 20, output: 'htmlAndMathml',
  });
  return token.type === 'blockMath' ? `<div class="notes-math">${rendered}</div>\n` : rendered;
}

// Use the same local parser in the preview and saved notes. Raw HTML stays text,
// and every generated link or image URL is checked before creating an element.
const markdown = new Marked({
  gfm: true,
  breaks: true,
  async: false,
  renderer: {
    html({ text }) { return escapeHtml(text); },
    heading({ tokens, depth }) {
      const level = Math.min(depth + 1, 6);
      return `<h${level}>${this.parser.parseInline(tokens)}</h${level}>\n`;
    },
    link({ href, title, tokens }) {
      const text = this.parser.parseInline(tokens);
      const url = safeUrl(href);
      if (!url) return text;
      return `<a href="${escapeHtml(url)}"${title ? ` title="${escapeHtml(title)}"` : ''} target="_blank" rel="noopener noreferrer">${text}</a>`;
    },
    image({ href, title, text }) {
      const id = attachmentId(href);
      const url = safeUrl(href, true);
      if (!url && !id) return escapeHtml(text);
      return `<span class="notes-image"><img ${id ? `data-attachment-id="${id}"` : `src="${escapeHtml(url)}"`} alt="${escapeHtml(text)}"${title ? ` title="${escapeHtml(title)}"` : ''} loading="lazy" decoding="async"><span class="image-feedback" role="status" hidden></span></span>`;
    },
    table(token) {
      return `<div class="markdown-table-scroll" tabindex="0" aria-label="表格">${Renderer.prototype.table.call(this, token)}</div>`;
    },
  },
  extensions: [
    { name: 'blockMath', level: 'block', start: source => source.search(/^(?: {0,3})(?:\$\$|\\\[)/m),
      tokenizer(source) { return mathToken(source, true); }, renderer: renderMath },
    { name: 'inlineMath', level: 'inline', start: source => source.search(/\$|\\[([]/),
      tokenizer(source) { return mathToken(source); }, renderer: renderMath },
  ],
});

export function renderNotes(value) {
  return markdown.parse(String(value));
}
