import * as esbuild from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const docsDir = path.join(root, 'docs');
const androidDir = path.join(root, 'app', 'src', 'main', 'assets', 'www');

fs.rmSync(docsDir, { recursive: true, force: true });
fs.mkdirSync(docsDir, { recursive: true });

await esbuild.build({
  entryPoints: [path.join(root, 'web', 'src', 'main.js')],
  bundle: true,
  format: 'iife',
  target: ['es2019'],
  minify: true,
  outfile: path.join(docsDir, 'game.bundle.js'),
  logLevel: 'info',
});

for (const file of ['index.html', 'style.css']) {
  fs.copyFileSync(path.join(root, 'web', file), path.join(docsDir, file));
}

// Mirror exact offline bundle into Android assets/www
fs.rmSync(androidDir, { recursive: true, force: true });
fs.mkdirSync(androidDir, { recursive: true });
for (const file of fs.readdirSync(docsDir)) {
  fs.copyFileSync(path.join(docsDir, file), path.join(androidDir, file));
}

console.log('Built offline bundle to docs/ and app/src/main/assets/www/');
