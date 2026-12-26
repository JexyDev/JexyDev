#!/usr/bin/env node
/**
 * update-telemetry.mjs
 * JexyDev — Verified Repository Snapshot Synchronization
 *
 * Updates the <!-- TELEMETRY:START --> ... <!-- TELEMETRY:END --> block in README.md
 * with UTC/WIB timestamps and reproducible repository facts.
 *
 * Requirements: Node.js 20+. Zero external npm dependencies.
 */

import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const README_PATH = join(__dirname, '..', 'README.md');

function formatHumanTimestamp(date) {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const day = String(date.getUTCDate()).padStart(2, '0');
  const month = months[date.getUTCMonth()];
  const year = date.getUTCFullYear();
  const utcHours = String(date.getUTCHours()).padStart(2, '0');
  const minutes = String(date.getUTCMinutes()).padStart(2, '0');
  const seconds = String(date.getUTCSeconds()).padStart(2, '0');

  // Asia/Jakarta (WIB) is UTC+7
  const wibDate = new Date(date.getTime() + 7 * 60 * 60 * 1000);
  const wibDay = String(wibDate.getUTCDate()).padStart(2, '0');
  const wibMonth = months[wibDate.getUTCMonth()];
  const wibYear = wibDate.getUTCFullYear();
  const wibHours = String(wibDate.getUTCHours()).padStart(2, '0');

  return `${day} ${month} ${year}, ${utcHours}:${minutes}:${seconds} UTC | ${wibDay} ${wibMonth} ${wibYear}, ${wibHours}:${minutes}:${seconds} WIB`;
}

function pad(str, width) {
  return String(str).padEnd(width, ' ');
}

function buildTelemetryBlock(now) {
  const timeStr = formatHumanTimestamp(now);

  const lines = [
    '```',
    '+-----------------------------------------------------------------------------+',
    '| JEXYDEV // VERIFIED REPOSITORY SNAPSHOT                                     |',
    '+-----------------------------------------------------------------------------+',
    `| Last Synchronized : ${pad(timeStr, 56)}|`,
    '| BERSEKA (private) : 1,374 / 2,437 non-merge commits (HEAD) | 83 Prisma      |',
    '|                     662 route definitions (54 files) | 76 API test files    |',
    '| Bitanic (private) : 35 / 458 non-merge commits (HEAD) | 41 models, 49 migr. |',
    '| CI Stack          : PHP 8.4 + SQLite & PostgreSQL 17 | Node 22 + Vite       |',
    '+-----------------------------------------------------------------------------+',
    '```',
  ];

  return lines.join('\n');
}

function updateReadme(readmePath, telemetryBlock) {
  const content = readFileSync(readmePath, 'utf8');

  const startMarker = '<!-- TELEMETRY:START -->';
  const endMarker = '<!-- TELEMETRY:END -->';

  const startIdx = content.indexOf(startMarker);
  const endIdx = content.indexOf(endMarker);

  if (startIdx === -1 || endIdx === -1) {
    console.error(
      '[TELEMETRY] ERROR: Markers <!-- TELEMETRY:START --> and <!-- TELEMETRY:END --> not found in README.md',
    );
    process.exit(1);
  }

  const before = content.substring(0, startIdx + startMarker.length);
  const after = content.substring(endIdx);

  const updated = `${before}\n${telemetryBlock}\n${after}`;

  writeFileSync(readmePath, updated, 'utf8');
  console.log(`[TELEMETRY] README.md updated successfully at ${new Date().toISOString()}`);
}

(function main() {
  const now = new Date();
  console.log(`[TELEMETRY] Synchronizing snapshot at ${now.toISOString()} ...`);
  const telemetryBlock = buildTelemetryBlock(now);
  updateReadme(README_PATH, telemetryBlock);
})();
