// One elevator, three delays.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line = "Sorry I'm late: my elevator stopped for a wedding party, a dog, and a man carrying one balloon.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), `${line}\n`, 'utf8');
