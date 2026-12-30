import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import {
  inspectAgentSkillsIndex,
  inspectHtml,
  inspectLlmsTxt,
  isBotAllowed,
  parseRobotsTxt,
  renderMarkdownSummary,
  runLocalDirAudit,
  sha256Digest,
} from "./check.mjs";

test("RFC 9309 robots.txt honors specific agent group, longest match, and Allow tie-break", () => {
  const robots = parseRobotsTxt(`
User-agent: *
Disallow: /private/
Allow: /private/public-doc
Content-Signal: ai-train=no, search=yes, ai-input=yes

User-agent: OAI-SearchBot
Disallow: /
Allow: /docs/
`);

  assert.deepEqual(robots.contentSignals, ["ai-train=no, search=yes, ai-input=yes"]);
  assert.equal(isBotAllowed(robots, "OAI-SearchBot", "/").allowed, false);
  assert.equal(isBotAllowed(robots, "OAI-SearchBot", "/docs/api").allowed, true);
  assert.equal(isBotAllowed(robots, "PerplexityBot", "/").allowed, true);
  assert.equal(isBotAllowed(robots, "PerplexityBot", "/private/secret").allowed, false);
  assert.equal(isBotAllowed(robots, "PerplexityBot", "/private/public-doc").allowed, true);
});

test("inspectHtml detects noindex, nosnippet, max-snippet:0, metadata and broken JSON-LD", () => {
  const badHtml = `<!doctype html>
  <html lang="en">
    <head>
      <title>Staging</title>
      <meta name="robots" content="noindex, max-snippet:0">
      <script type="application/ld+json">{ bad json }</script>
    </head>
    <body>Hello</body>
  </html>`;

  const info = inspectHtml(badHtml);
  assert.equal(info.hasNoindex, true);
  assert.equal(info.hasNosnippet, true);
  assert.equal(info.htmlLang, "en");
  assert.equal(info.title, "Staging");
  assert.equal(info.canonical, null);
  assert.equal(info.invalidJsonLd.length, 1);

  const headerBlocked = inspectHtml("<html><head><title>Ok</title></head></html>", "nosnippet");
  assert.equal(headerBlocked.hasNoindex, false);
  assert.equal(headerBlocked.hasNosnippet, true);
});

test("inspectLlmsTxt rejects HTML soft-404 and validates clean Markdown budget", () => {
  const soft404 = inspectLlmsTxt("<!DOCTYPE html><html><body>Not found</body></html>", "text/html");
  assert.equal(soft404.valid, false);

  const valid = inspectLlmsTxt("# Acme\n\n> Docs\n\n- [Guide](https://acme.example/docs)\n", "text/plain", 500);
  assert.equal(valid.valid, true);
  assert.equal(valid.hasH1, true);
  assert.equal(valid.linkCount, 1);
  assert.equal(valid.withinBudget, true);
});

test("inspectAgentSkillsIndex verifies RFC v0.2.0 schema and catches SHA-256 tamper", async () => {
  const skillBody = Buffer.from("---\nname: demo\ndescription: Demo skill.\n---\n# Demo\n", "utf8");
  const goodDigest = sha256Digest(skillBody);

  const goodIdx = JSON.stringify({
    $schema: "https://schemas.agentskills.io/discovery/0.2.0/schema.json",
    skills: [{ name: "demo", type: "skill-md", description: "Demo", url: "/.well-known/agent-skills/demo/SKILL.md", digest: goodDigest }],
  });
  const ok = await inspectAgentSkillsIndex(goodIdx, async () => skillBody);
  assert.equal(ok.status, "verified");
  assert.equal(ok.digestErrors, 0);

  const tamperedIdx = goodIdx.replace(goodDigest, "sha256:0000000000000000000000000000000000000000000000000000000000000000");
  const bad = await inspectAgentSkillsIndex(tamperedIdx, async () => skillBody);
  assert.equal(bad.status, "invalid");
  assert.equal(bad.digestErrors, 1);
});

test("runLocalDirAudit passes clean static build and fails when robots blocks AI search", async () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "wt-action-test-"));
  try {
    fs.writeFileSync(
      path.join(tmpDir, "index.html"),
      `<!doctype html><html lang="en"><head><title>Acme</title><link rel="canonical" href="https://acme.example/"><script type="application/ld+json">{"@context":"https://schema.org","@type":"WebSite"}</script></head><body>Hi</body></html>`
    );
    fs.writeFileSync(path.join(tmpDir, "robots.txt"), "User-agent: *\nAllow: /\n");
    fs.writeFileSync(path.join(tmpDir, "llms.txt"), "# Acme\n\n- [Home](https://acme.example/)\n");
    const skillDir = path.join(tmpDir, ".well-known", "agent-skills", "read-docs");
    fs.mkdirSync(skillDir, { recursive: true });
    const skillContent = "---\nname: read-docs\ndescription: Read docs.\n---\n# Read Docs\n";
    fs.writeFileSync(path.join(skillDir, "SKILL.md"), skillContent);
    fs.writeFileSync(
      path.join(tmpDir, ".well-known", "agent-skills", "index.json"),
      JSON.stringify({
        $schema: "https://schemas.agentskills.io/discovery/0.2.0/schema.json",
        skills: [
          {
            name: "read-docs",
            type: "skill-md",
            description: "Read docs.",
            url: "https://acme.example/.well-known/agent-skills/read-docs/SKILL.md",
            digest: sha256Digest(skillContent),
          },
        ],
      })
    );

    const cfg = {
      failOnNoindex: true,
      failOnNosnippet: true,
      failOnBlockedAiSearch: true,
      requireLlmsTxt: true,
      requireAgentSkills: true,
      maxLlmsTokens: 50000,
    };
    const passReport = await runLocalDirAudit(tmpDir, cfg);
    assert.equal(passReport.passed, true);
    assert.equal(passReport.failuresCount, 0);
    assert.match(renderMarkdownSummary(passReport), /PASSED/);

    fs.writeFileSync(path.join(tmpDir, "robots.txt"), "User-agent: PerplexityBot\nDisallow: /\n");
    const failReport = await runLocalDirAudit(tmpDir, cfg);
    assert.equal(failReport.passed, false);
    assert.equal(failReport.failuresCount, 1);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});
