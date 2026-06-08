import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const sourceDir = 'txt';
const outputFile = 'book.txt';

const files = (await readdir(sourceDir))
  .filter((file) => file.endsWith('.txt'))
  .sort((a, b) => a.localeCompare(b, 'zh-Hans-CN', { numeric: true }));

if (files.length === 0) {
  throw new Error(`No .txt files found in ${sourceDir}/`);
}

const chapters = await Promise.all(
  files.map(async (file) => {
    const text = await readFile(join(sourceDir, file), 'utf8');
    return text.trimEnd();
  }),
);

await writeFile(outputFile, `${chapters.join('\n\n')}\n`, 'utf8');

console.log(`Bundled ${files.length} files into ${outputFile}`);
