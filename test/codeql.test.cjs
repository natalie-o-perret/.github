const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const test = require("node:test");

test("CodeQL steps use the same pinned revision", () => {
  const workflow = readFileSync(
    require.resolve("../.github/workflows/reusable-codeql.yml"),
    "utf8",
  );
  const steps = [...workflow.matchAll(/github\/codeql-action\/(\w+)@(\S+)/g)];
  assert.deepEqual(
    steps.map((step) => step[1]),
    ["init", "autobuild", "analyze"],
  );
  assert.equal(new Set(steps.map((step) => step[2])).size, 1);
});
