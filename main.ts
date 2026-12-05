import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = 'I successfully reproduced the outage in all 4 regions, so disaster recovery is green.';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const characterCount = Array.from(entry).length;

if (characterCount < 1 || characterCount > 140 || !entry.trim()) {
  throw new Error('entry must be one non-empty line of at most 140 characters');
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), entry, 'utf8');
