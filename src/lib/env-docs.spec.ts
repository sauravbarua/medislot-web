import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const names = readFileSync('.env.example', 'utf8')
  .split(/\r?\n/)
  .filter((line) => /^[A-Z]/.test(line))
  .map((line) => line.slice(0, line.indexOf('=')));

describe('environment documentation', () => {
  it.each(['README.md', 'README.en.md'])('%s lists every variable', (file) => {
    const readme = readFileSync(file, 'utf8');
    expect(names.filter((name) => !readme.includes(`\`${name}\``))).toEqual([]);
  });
});
