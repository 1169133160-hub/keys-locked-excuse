import * as fs from 'node:fs';
import * as path from 'node:path';

const SENTENCE =
  "We keys were dangling innocently from your carabiner when your spring latch got dramatic and slammed the door, so let's call it a group project.";

try {
  if (process.platform !== 'linux') {
    throw new Error('Non-Linux host: use local output fallback.');
  }
  fs.mkdirSync('/output', { recursive: true });
  fs.writeFileSync('/output/entry.txt', SENTENCE, 'utf8');
} catch {
  const fallbackDir = path.join(process.cwd(), 'output');
  fs.mkdirSync(fallbackDir, { recursive: true });
  fs.writeFileSync(path.join(fallbackDir, 'entry.txt'), SENTENCE, 'utf8');
}
