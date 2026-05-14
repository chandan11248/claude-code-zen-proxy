import test from "node:test";
import assert from "node:assert/strict";
import { chmodSync, copyFileSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

test("claude-zen prints setup guidance when .env.zen is missing", () => {
  const tempDir = mkdtempSync(join(tmpdir(), "claude-zen-missing-env-"));
  const scriptPath = join(tempDir, "claude-zen.sh");
  copyFileSync(new URL("../claude-zen.sh", import.meta.url), scriptPath);
  chmodSync(scriptPath, 0o755);

  const result = spawnSync("zsh", [scriptPath, "--version"], {
    encoding: "utf8",
  });

  assert.equal(result.status, 1);
  assert.match(result.stderr, /claude-zen: missing environment file/);
  assert.match(result.stderr, /cp \.env\.zen\.example \.env\.zen/);
});
