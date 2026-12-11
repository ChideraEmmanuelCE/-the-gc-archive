const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const root = process.cwd();
const encodedPath = path.join(root, 'source-bundle.tar.gz.b64');
const archivePath = path.join(root, '.source-bundle.tar.gz');

if (fs.existsSync(encodedPath)) {
  const encoded = fs.readFileSync(encodedPath, 'utf8').trim();
  fs.writeFileSync(archivePath, Buffer.from(encoded, 'base64'));
  execFileSync('tar', ['-xzf', archivePath, '-C', root]);
  fs.unlinkSync(archivePath);
}