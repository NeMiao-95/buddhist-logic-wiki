import { cp, mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sourceDir = path.join(repo, 'pasakakevali');
const output = path.resolve(repo, process.argv[2] ?? 'public/pasakakevali');

await mkdir(output, { recursive: true });
await cp(path.join(sourceDir, 'index.html'), path.join(output, 'index.html'));
await writeFile(path.join(output, '.nojekyll'), '');

console.log(`Pāśakakevalī → ${output}`);
