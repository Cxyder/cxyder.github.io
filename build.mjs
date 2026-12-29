import assert from 'node:assert/strict';
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const canonical = 'EchoRelay';
const target = 'https://cxyder.github.io/EchoRelay/?v=2';
const output = '_site';
const redirect = `<!doctype html>
<html lang="it">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="referrer" content="no-referrer">
  <meta name="robots" content="noindex">
  <link rel="canonical" href="${target}">
  <meta http-equiv="refresh" content="0;url=${target}">
  <title>EchoRelay · Test microfono</title>
  <style>body{margin:10vh 7vw;background:#0e191d;color:#f3f5f2;font:1.3rem/1.5 system-ui,sans-serif}a{color:#85e0bf}</style>
</head>
<body><a href="${target}">Apri il test del microfono di EchoRelay</a></body>
</html>
`;

function variants(base) {
  let forms = [''];
  for (const letter of base) {
    forms = forms.flatMap(prefix => [prefix + letter.toLowerCase(), prefix + letter.toUpperCase()]);
  }
  return forms.filter(form => form !== base);
}

const aliases = variants(canonical);
assert.equal(new Set(aliases).size, 511);
assert.equal(new URL(target).pathname, '/' + canonical + '/');
await mkdir(output, { recursive: true });
assert.deepEqual(await readdir(output), [], 'Use a fresh output directory');
for (const name of aliases) {
  assert.match(name, /^echorelay$/i);
  assert.notEqual(name, canonical);
  const path = join(output, name);
  await mkdir(path);
  await writeFile(join(path, 'index.html'), redirect, { flag: 'wx' });
}
// Check all spellings independently by comparing the result to all case bitmasks.
const entries = new Set(await readdir(output));
assert.equal(entries.size, 511);
for (let mask = 0; mask < 512; mask++) {
  const name = [...canonical].map((c, i) => mask & (1 << i) ? c.toUpperCase() : c.toLowerCase()).join('');
  assert.equal(entries.has(name), name !== canonical);
  if (name === canonical) continue;
  assert.equal(await readFile(join(output, name, 'index.html'), 'utf8'), redirect);
}
console.log('Verified all 512 spellings. Only the 511 aliases are published here.');
