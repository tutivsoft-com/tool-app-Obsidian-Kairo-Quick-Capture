import assert from "node:assert/strict";
import test from "node:test";
import {
  appendText, dailyNotePath, diagnosticSummary, formatTimestamp,
  normalizeVaultPath, renderTemplate,
} from "../src/core.ts";

test("daily paths use local time and vault separators", () => {
  const date = new Date(2026, 0, 2, 3, 4, 5);
  assert.equal(formatTimestamp(date, "YYYY-MM-DD HH:mm:ss"), "2026-01-02 03:04:05");
  assert.equal(dailyNotePath("/Notes/", date, "YYYY/MM/DD"), "Notes/2026/01/02.md");
  assert.equal(normalizeVaultPath(" /a\\b/ "), "a/b");
});

test("a template cannot silently omit the capture", () => {
  const context = { time: "03", id: "1", source: "Test", text: "one" };
  assert.equal(renderTemplate("{{TIME}} {{source}} {{ id }}", context), "03 Test 1\none");
  assert.equal(renderTemplate("{{text}}", context), "one");
  assert.equal(appendText("a\n", "b"), "a\nb");
});

test("a failed delivery identifies the queued item and destination", () => {
  assert.equal(diagnosticSummary("Inbox.md", new Error("offline"), "1"),
    "Kairo could not deliver capture 1. Destination: Inbox.md. Reason: offline");
});
