// TDD-lite checks for the One Word for the Boss entry.
// Run: node --test test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const repoDir = dirname(fileURLToPath(import.meta.url));
const mainTs = join(repoDir, "main.ts");

function runMain(outDir) {
  execFileSync("node", [mainTs], {
    env: { ...process.env, MAKEFUN_OUTPUT_DIR: outDir },
    stdio: "pipe",
  });
}

test("entry.txt exists and holds one word, 1-30 chars, no spaces", () => {
  const outDir = mkdtempSync(join(tmpdir(), "boss-out-"));
  runMain(outDir);
  const entry = join(outDir, "entry.txt");
  assert.ok(existsSync(entry), "entry.txt must exist");
  const text = readFileSync(entry, "utf8");
  assert.equal(text.trim(), text, "no surrounding whitespace");
  assert.ok(!/\s/.test(text), "no whitespace inside the word");
  assert.ok(text.length >= 1 && text.length <= 30, "1-30 characters");
  assert.ok(text.length > 0, "not empty");
});

test("deterministic: two runs write identical bytes", () => {
  const a = mkdtempSync(join(tmpdir(), "boss-a-"));
  const b = mkdtempSync(join(tmpdir(), "boss-b-"));
  runMain(a);
  runMain(b);
  assert.equal(readFileSync(join(a, "entry.txt"), "utf8"), readFileSync(join(b, "entry.txt"), "utf8"));
});

test("stdlib-only: main.ts imports only node: modules", () => {
  const src = readFileSync(mainTs, "utf8");
  const imports = [...src.matchAll(/from\s+["']([^"']+)["']/g)].map((m) => m[1]);
  assert.ok(imports.length > 0, "has imports");
  for (const imp of imports) {
    assert.ok(imp.startsWith("node:"), `non-stdlib import: ${imp}`);
  }
  assert.ok(!/require\(/.test(src), "no require()");
});
