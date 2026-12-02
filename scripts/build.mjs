import { spawnSync } from 'node:child_process';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const vite = path.join(root, 'node_modules', 'vite', 'bin', 'vite.js');
const output = path.join(root, 'dist');

await fs.rm(output, { recursive: true, force: true });

for (const [app, base] of [['gomruk-akademiyasi', '/akademiyasi/'], ['gomruk-asestati', '/asestati/']]) {
  const result = spawnSync(process.execPath, [
    vite, 'build', '--base', base, '--outDir', path.join(output, app === 'gomruk-akademiyasi' ? 'akademiyasi' : 'asestati'), '--emptyOutDir'
  ], { cwd: path.join(root, app), stdio: 'inherit' });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status || 1);
}
