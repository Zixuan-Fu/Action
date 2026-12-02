const DATABASE = 'xing-reading-images';
const STORE = 'images';
export const MAX_IMAGE_BYTES = 15 * 1024 * 1024;
const TYPES = ['image/png', 'image/jpeg', 'image/webp', 'image/gif'];
let databasePromise;

export function attachmentId(value) {
  return String(value).match(/^attachment:([a-f\d]{8}-[a-f\d]{4}-[a-f\d]{4}-[a-f\d]{4}-[a-f\d]{12})$/i)?.[1] || null;
}

export function imageMarkdown(id, name = '图片') {
  if (!attachmentId(`attachment:${id}`)) throw new Error('图片标识无效。');
  const label = String(name).replace(/\.[^.]+$/, '').replace(/[\r\n]+/g, ' ').replace(/[\\[\]]/g, '\\$&');
  return `![${label || '图片'}](attachment:${id})`;
}

export async function validateImage(file) {
  if (!TYPES.includes(file.type)) throw new Error('请选择 PNG、JPEG、WebP 或 GIF 图片。');
  if (!file.size) throw new Error('这张图片是空文件，请重新选择。');
  if (file.size > MAX_IMAGE_BYTES) throw new Error('单张图片不能超过 15 MB，请缩小后再插入。');
  const bytes = new Uint8Array(await file.slice(0, 12).arrayBuffer());
  const ascii = (from, to) => String.fromCharCode(...bytes.slice(from, to));
  const valid = {
    'image/png': [137, 80, 78, 71, 13, 10, 26, 10].every((byte, index) => bytes[index] === byte),
    'image/jpeg': bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255,
    'image/gif': ['GIF87a', 'GIF89a'].includes(ascii(0, 6)),
    'image/webp': ascii(0, 4) === 'RIFF' && ascii(8, 12) === 'WEBP',
  }[file.type];
  if (!valid) throw new Error('图片格式与文件内容不符，请重新导出图片。');
}

function openDatabase() {
  if (!databasePromise) {
    databasePromise = new Promise((resolve, reject) => {
      if (!globalThis.indexedDB) { reject(new Error('当前浏览器无法保存图片。')); return; }
      const request = indexedDB.open(DATABASE, 1);
      request.onupgradeneeded = () => request.result.createObjectStore(STORE, { keyPath: 'id' });
      request.onsuccess = () => {
        const database = request.result;
        database.onversionchange = () => { database.close(); databasePromise = undefined; };
        resolve(database);
      };
      request.onerror = () => reject(request.error);
      request.onblocked = () => reject(new Error('请关闭其他正在升级图片库的页面后重试。'));
    }).catch(error => { databasePromise = undefined; throw error; });
  }
  return databasePromise;
}

async function imageRecord(mode, operation) {
  const database = await openDatabase();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(STORE, mode);
    const request = operation(transaction.objectStore(STORE));
    transaction.oncomplete = () => resolve(request.result);
    transaction.onabort = () => reject(transaction.error || request.error || new Error('图片未能保存。'));
    transaction.onerror = () => reject(transaction.error || request.error);
  });
}

export async function saveImage(file) {
  await validateImage(file);
  const id = crypto.randomUUID();
  try {
    await imageRecord('readwrite', store => store.put({ id, blob: file, name: file.name || '图片' }));
  } catch {
    throw new Error('图片未能保存，请检查浏览器储存空间后重试。原来的总结仍保留。');
  }
  return imageMarkdown(id, file.name);
}

export function hydrateNoteImages(root) {
  for (const img of root.querySelectorAll('.notes-image img')) {
    const feedback = img.parentElement.querySelector('.image-feedback');
    const failed = text => {
      img.hidden = true;
      feedback.textContent = text;
      feedback.hidden = false;
    };
    img.addEventListener('error', () => failed(img.dataset.attachmentId
      ? '这张本地图片无法读取，请重新插入。'
      : '图片未能加载，请检查图片链接是否公开可访问。'), { once: true });
    if (img.dataset.attachmentId) {
      imageRecord('readonly', store => store.get(img.dataset.attachmentId)).then(record => {
        if (!img.isConnected) return;
        if (!record?.blob) { failed('此浏览器中找不到这张图片，请重新插入。'); return; }
        const url = URL.createObjectURL(record.blob);
        // Eager loading guarantees URL cleanup even if a preview is closed quickly.
        img.loading = 'eager';
        const release = () => URL.revokeObjectURL(url);
        img.addEventListener('load', release, { once: true });
        img.addEventListener('error', release, { once: true });
        img.src = url;
      }).catch(() => failed('当前浏览器无法读取已保存的图片，请稍后重试。'));
    } else if (img.complete && !img.naturalWidth) {
      failed('图片未能加载，请检查图片链接是否公开可访问。');
    }
  }
}
