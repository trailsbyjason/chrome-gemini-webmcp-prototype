/**
 * Static build for Catalyst Slate / CI deploy.
 * Copies HTML, CSS, and JS into dist/ (no bundler required).
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'dist');

const COPY_ITEMS = ['index.html', 'page1.html', 'page2.html', 'css', 'js'];

function copyEntry(src, dest) {
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    fs.mkdirSync(dest, { recursive: true });
    for (const name of fs.readdirSync(src)) {
      copyEntry(path.join(src, name), path.join(dest, name));
    }
    return;
  }
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(src, dest);
}

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

for (const item of COPY_ITEMS) {
  const src = path.join(ROOT, item);
  if (!fs.existsSync(src)) {
    console.warn(`Skip missing: ${item}`);
    continue;
  }
  copyEntry(src, path.join(OUT, item));
}

console.log('Build complete → dist/');
