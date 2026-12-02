# Bundled libraries

- `marked/`: [Marked](https://github.com/markedjs/marked) 18.3.0, MIT license.
  Files are copied from the official npm package `marked@18.3.0`.
  The browser loads these local files, so Markdown rendering does not depend on a CDN.
- `katex/`: [KaTeX](https://github.com/KaTeX/KaTeX) 0.19.1, MIT license.
  The ESM renderer, CSS and WOFF2 fonts are copied from the official npm package
  `katex@0.19.1`. CSS font sources are reduced to the bundled WOFF2 files.
  Math uses `trust: false`, bounded expansion and the same renderer in preview and saved notes.

`../reading-markdown.js` disables raw HTML and checks link and image protocols.
Local raster images use `attachment:` references to blobs stored by `../reading-images.js`
in browser IndexedDB; arbitrary `blob:`, `file:` and SVG data URLs are not accepted in notes.
