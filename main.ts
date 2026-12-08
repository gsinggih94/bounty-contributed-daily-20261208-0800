// Entry program for the make.fun money-contributed bounty.
//
// The bounties named in BOUNTY.json are the entry itself: the house reads
// their counted entrants and paid entry fees from make.fun's own database.
// This program only hands that list to the grader, unchanged, at
// /output/BOUNTY.json. It validates the list's shape first so a malformed
// file fails loudly here instead of silently scoring zero.
//
// Local run:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const MAX_BOUNTIES = 100;
const MAX_ITEM_CHARS = 2048;
const MAX_FILE_BYTES = 16384;

function fail(message: string): never {
  console.error(`BOUNTY.json: ${message}`);
  process.exit(1);
}

function checkShape(parsed: unknown): void {
  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
    fail('top level must be a JSON object');
  }
  const record = parsed as Record<string, unknown>;
  const hasList = 'bounties' in record;
  const hasUrl = 'url' in record;
  if (hasList && hasUrl) {
    fail('name bounties or url, not both');
  }
  if (!hasList && !hasUrl) {
    fail('object must name bounties (or a single url)');
  }
  const items: unknown[] = hasList
    ? (Array.isArray(record.bounties) ? record.bounties : fail('bounties must be an array'))
    : [record.url];
  if (items.length < 1 || items.length > MAX_BOUNTIES) {
    fail(`list must name 1 to ${MAX_BOUNTIES} bounties, got ${items.length}`);
  }
  for (const item of items) {
    if (typeof item !== 'string' || item.trim() === '') {
      fail('every bounty must be a non-empty string');
    }
    if (item.length > MAX_ITEM_CHARS) {
      fail(`a bounty address exceeds ${MAX_ITEM_CHARS} characters`);
    }
  }
  const seen = new Set(items as string[]);
  if (seen.size !== items.length) {
    fail('the same bounty address is listed more than once');
  }
}

function main(): void {
  const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  const sourcePath = join(botDir, 'BOUNTY.json');

  let raw: Buffer;
  try {
    raw = readFileSync(sourcePath);
  } catch (err) {
    fail(`could not be read from ${botDir}: ${(err as Error).message}`);
  }
  if (raw.length > MAX_FILE_BYTES) {
    fail(`file is ${raw.length} bytes, over the ${MAX_FILE_BYTES}-byte cap`);
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw.toString('utf8'));
  } catch (err) {
    fail(`is not valid JSON: ${(err as Error).message}`);
  }
  checkShape(parsed);

  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, 'BOUNTY.json'), raw);
}

main();
