import fs from 'node:fs';
import path from 'node:path';
import pc from 'picocolors';
import { atomicWriteFile, getPackageRoot } from '../installer/platform.js';
import { generateChecksums, verifyChecksums } from '../installer/security.js';

const root = getPackageRoot();
const checksumsPath = path.join(root, 'checksums.json');
const writeMode = process.argv.includes('--write-checksums');

if (writeMode) {
  const manifest = generateChecksums(root);
  atomicWriteFile(checksumsPath, JSON.stringify(manifest, null, 2) + '\n');
  console.log(
    pc.green(`✓ Generated checksums.json (${Object.keys(manifest.files).length} files hashed with SHA-256)`)
  );
} else {
  const result = verifyChecksums(root, checksumsPath);
  if (result.valid) {
    console.log(pc.green(`✓ All ${result.checked} artifact checksums match checksums.json`));
  } else {
    console.error(
      pc.red(
        `✗ Checksum verification failed (${result.mismatches.length} mismatch, ${result.missing.length} missing)`
      )
    );
    for (const m of result.mismatches) console.error(pc.red(`  mismatch: ${m}`));
    for (const m of result.missing) console.error(pc.red(`  missing:  ${m}`));
    process.exit(1);
  }
}
