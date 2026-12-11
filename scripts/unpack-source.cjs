const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const root = process.cwd();
const singlePath = path.join(root, 'source-bundle.tar.gz.b64');
const parts = fs.readdirSync(root).filter((name) => /^source-bundle\.part-\d+\.b64$/.test(name)).sort();
const encoded = parts.length
  ? parts.map((name) => fs.readFileSync(path.join(root, name), 'utf8').trim()).join('')
  : fs.existsSync(singlePath) ? fs.readFileSync(singlePath, 'utf8').trim() : '';

if (encoded) {
  const archivePath = path.join(root, '.source-bundle.tar.gz');
  fs.writeFileSync(archivePath, Buffer.from(encoded, 'base64'));
  execFileSync('tar', ['-xzf', archivePath, '-C', root]);
  fs.unlinkSync(archivePath);
}