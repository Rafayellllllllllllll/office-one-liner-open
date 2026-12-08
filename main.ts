// Writes one office-life joke to entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, "I asked for a quick sync. They booked an hour, invited twelve people, and titled it Quick sync so nobody could decline.");
