import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const ROOT = process.cwd();

function collectSourceFiles(dir: string): string[] {
  const out: string[] = [];
  for (const name of readdirSync(dir)) {
    if (name === '__tests__') continue;
    const full = join(dir, name);
    if (statSync(full).isDirectory()) {
      out.push(...collectSourceFiles(full));
    } else if (/\.(ts|tsx)$/.test(name)) {
      out.push(full);
    }
  }
  return out;
}

describe('Exercise 0.2 + Sprint 1 — Source hygiene', () => {
  it('hydrates with React 19 createRoot in src/main.tsx', () => {
    const mainSrc = readFileSync(join(ROOT, 'src', 'main.tsx'), 'utf8');
    expect(mainSrc).toMatch(/createRoot\s*\(/);
    expect(mainSrc).toMatch(/StrictMode/);
  });

  it('contains zero console.log statements or postDat typos in src/', () => {
    const files = collectSourceFiles(join(ROOT, 'src'));
    expect(files.length).toBeGreaterThan(0);
    for (const file of files) {
      const content = readFileSync(file, 'utf8');
      expect(content).not.toMatch(/\bconsole\.log\s*\(/);
      expect(content).not.toMatch(/\bpostDat\b/);
    }
  });
});
