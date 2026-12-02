import test from 'node:test';
import assert from 'node:assert/strict';
import { renderNotes } from '../assets/reading-markdown.js';
import { attachmentId, imageMarkdown, validateImage, MAX_IMAGE_BYTES } from '../assets/reading-images.js';

test('the reported context equation renders subscripts in inline and display math', () => {
  const source = String.raw`第 $t$ 步提供的上下文 $C_t$ 是一个三元组：$C_t = (Q, T, S_{t-2}, I_{t-1})$`;
  const html = renderNotes(source);
  assert.equal((html.match(/class="katex"/g) || []).length, 3);
  assert.match(html, /<msub>/);
  assert.match(html, /S_\{t-2\}/);
  assert.doesNotMatch(html, /<em>/);
  for (const equation of [String.raw`$$C_t = (Q, T, S_{t-2}, I_{t-1})$$`,
    String.raw`\[\sum_{i=1}^n x_i^2\]`, '$$\n\\begin{aligned} a &= b \\\\ c &= d \\end{aligned}\n$$']) {
    assert.match(renderNotes(equation), /class="katex-display"/);
    assert.doesNotMatch(renderNotes(equation), /katex-error/);
  }
  assert.match(renderNotes(String.raw`正文\(C_t\)之后`), /class="katex"/);
});

test('math cooperates with Markdown emphasis, lists, quotes, tables and code', () => {
  const html = renderNotes(String.raw`**上下文 $C_t$**

- 步数 $t$

> \(S_{t-2}\)

| 变量 | 含义 |
| --- | --- |
| $C_t$ | 上下文 |

` + '`$C_t$`\n\n```latex\n$$C_t$$\n```');
  assert.equal((html.match(/class="katex"/g) || []).length, 4);
  assert.match(html, /<strong>上下文 <span class="katex"/);
  assert.match(html, /<blockquote>/);
  assert.match(html, /<table>/);
  assert.match(html, /<code>\$C_t\$<\/code>/);
  assert.match(html, /<code class="language-latex">\$\$C_t\$\$/);
  assert.doesNotMatch(renderNotes(String.raw`费用 \$5 和 $10，未结束的 $C_t`), /class="katex"/);
  assert.doesNotMatch(renderNotes('$5 and $10'), /class="katex"/);
});

test('invalid math stays readable and TeX cannot introduce active links or HTML', () => {
  const invalid = renderNotes(String.raw`前文 $\frac{1}{$ 后文`);
  assert.match(invalid, /katex-error/);
  assert.match(invalid, /前文/);
  assert.match(invalid, /后文/);
  for (const formula of [String.raw`$\href{javascript:alert(1)}{run}$`,
    String.raw`$\htmlClass{exploit}{x}$`, String.raw`$\includegraphics{https://example.com/track.png}$`]) {
    const html = renderNotes(formula);
    assert.doesNotMatch(html, /<a |<img|class="exploit"|onerror=/);
  }
  assert.doesNotThrow(() => renderNotes(String.raw`$\def\a{\a}\a$`));
});

test('public, embedded raster and local attachment images share the renderer', () => {
  const id = '8c8aeab0-a7cb-49ac-aa4c-9b179f76df2b';
  const markdown = imageMarkdown(id, '图[1].png');
  assert.equal(attachmentId(`attachment:${id}`), id);
  assert.equal(attachmentId('attachment:../../private'), null);
  assert.throws(() => imageMarkdown('" onerror="bad'), /图片标识/);
  assert.match(markdown, /图\\\[1\\\]/);
  const local = renderNotes(markdown);
  assert.match(local, new RegExp(`data-attachment-id="${id}"`));
  assert.doesNotMatch(local, /src="attachment:/);
  assert.match(renderNotes('![公共图片](https://example.com/figure.png)'), /<img src="https:\/\/example.com\/figure.png"/);
  assert.match(renderNotes('![内嵌图片](data:image/png;base64,iVBORw0KGgo=)'), /src="data:image\/png;base64,/);
  for (const href of ['javascript:alert(1)', 'file:///tmp/private.png', 'blob:https://example.com/unknown',
    'data:image/svg+xml;base64,PHN2Zz4=', 'attachment:invalid']) {
    assert.doesNotMatch(renderNotes(`![图片](${href})`), /<img/);
  }
});

test('image uploads validate supported formats, actual headers and a useful size limit', async () => {
  const signatures = [
    ['image/png', [137, 80, 78, 71, 13, 10, 26, 10]],
    ['image/jpeg', [255, 216, 255, 224]],
    ['image/gif', new TextEncoder().encode('GIF89a')],
    ['image/webp', new TextEncoder().encode('RIFF1234WEBP')],
  ];
  for (const [type, bytes] of signatures) {
    await assert.doesNotReject(() => validateImage(new Blob([new Uint8Array(bytes)], { type })));
  }
  await assert.rejects(() => validateImage(new Blob(['<svg/>'], { type: 'image/svg+xml' })), /PNG/);
  await assert.rejects(() => validateImage(new Blob(['not an image'], { type: 'image/png' })), /文件内容/);
  await assert.rejects(() => validateImage(new Blob([], { type: 'image/png' })), /空文件/);
  await assert.rejects(() => validateImage({ type: 'image/png', size: MAX_IMAGE_BYTES + 1 }), /15 MB/);
});
