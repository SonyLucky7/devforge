# Updating & Version Management

UACMS uses **Semantic Versioning**, SHA-256 file integrity tracking in `uacms-manifest.json`, local-modification protection, and one-command rollback.

---

## 1. Check Status & Local Integrity

Inspect your current installation without modifying any files:

```bash
npx universal-ai-coding update --check --scope project
```

To also query the latest published version on `registry.npmjs.org` over HTTPS:

```bash
npx universal-ai-coding update --check --remote --scope project
```

---

## 2. Apply an Update Safely

```bash
npx universal-ai-coding update --scope project
# or for global installations:
npx universal-ai-coding update --scope global
```

### Local Modification Protection
UACMS hashes every managed file at install time. If you customized any UACMS skill file locally:
- `uacms update` **pauses and lists every modified file** instead of silently overwriting your edits.
- After inspecting your changes, pass `--force` to apply the update. UACMS automatically writes a full timestamped backup under `.uacms-backup/<timestamp>/` before touching a single file.

---

## 3. Roll Back to a Previous Version

Every install and update records a timestamped backup directory containing `backup-manifest.json` and exact file snapshots. Restore it anytime:

```bash
npx universal-ai-coding update --rollback ./.uacms-backup/<timestamp>
```

---

## 4. Maintainer Release Checksums

When updating skills or core docs inside the UACMS repository itself, regenerate SHA-256 release checksums before committing:

```bash
npm run update:checksums
npm run verify
```
