import { mkdirSync, writeFileSync } from 'node:fs';

// The entry text: a complete Node program (also shipped as main.mjs).
const entry = `import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';

// One pass per file: whole-file read, split once, keep first occurrence of
// each whole line (header first, so it prints once, unchanged), join once.
mkdirSync('/output', { recursive: true });
for (const file of readdirSync('/input')) {
  if (!file.endsWith('.in')) continue;
  const lines = readFileSync('/input/' + file, 'utf8').split('\\n');
  if (lines[lines.length - 1] === '') lines.pop(); // single trailing empty line
  const seen = new Set();
  const out = [];
  for (let row of lines) {
    if (row.charCodeAt(row.length - 1) === 13) row = row.slice(0, -1); // CRLF -> LF
    const size = seen.size;
    seen.add(row); // one lookup: size grows only for a new row
    if (seen.size > size) out.push(row);
  }
  writeFileSync('/output/' + file.slice(0, -3) + '.out', out.length ? out.join('\\n') + '\\n' : '');
}
`;

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', entry);
