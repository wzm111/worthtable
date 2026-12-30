#!/usr/bin/env node
/**
 * WorthTable AI Discovery Contract Check (MIT, Zero Dependencies, Node 20+)
 *
 * Audits open web discovery contracts either against a live public URL (--url)
 * or offline against a built static directory (--dir):
 *   - HTML indexability guards (noindex, nosnippet, max-snippet:0)
 *   - Basic HTML metadata & JSON-LD syntax validity
 *   - RFC 9309 robots.txt rules for core AI/web search crawlers
 *   - /llms.txt presence, non-HTML verification & approximate token budget
 *   - Live Accept: text/markdown negotiation & Content-Signal / Content-Usage headers
 *   - /.well-known/agent-card.json, /.well-known/api-catalog (RFC 9727),
 *     and /.well-known/agent-skills/index.json (RFC v0.2.0 + SHA-256 digests)
 */

import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const CORE_SEARCH_BOTS = [
  "OAI-SearchBot",
  "PerplexityBot",
  "Claude-SearchBot",
  "Googlebot",
];

const USER_AGENT = "WorthTable-Contract-Check/1.0 (+https://worthtable.com/developers/)";

export function parseBool(value, fallback = false) {
  if (value === undefined || value === null || value === "") return fallback;
  const s = String(value).trim().toLowerCase();
  if (["1", "true", "yes", "on"].includes(s)) return true;
  if (["0", "false", "no", "off"].includes(s)) return false;
  return fallback;
}

/**
 * Bounded linear-time RFC 9309 pattern matcher supporting '*' and trailing '$'.
 */
export function matchRobotsPattern(pattern, targetPath) {
  if (!pattern) return false;
  const anchoredEnd = pattern.endsWith("$");
  const core = anchoredEnd ? pattern.slice(0, -1) : pattern;
  const segments = core.split("*");

  let pos = 0;
  for (let i = 0; i < segments.length; i++) {
    const seg = segments[i];
    if (!seg) continue;
    if (i === 0) {
      if (!targetPath.startsWith(seg)) return false;
      pos = seg.length;
    } else {
      const idx = targetPath.indexOf(seg, pos);
      if (idx === -1) return false;
      pos = idx + seg.length;
    }
  }
  if (anchoredEnd) {
    if (segments.length === 1) return targetPath === core;
    const lastSeg = segments[segments.length - 1];
    if (!lastSeg) return true;
    return targetPath.endsWith(lastSeg) && targetPath.length >= pos;
  }
  return true;
}

/**
 * Parse robots.txt into RFC 9309 user-agent rule groups plus Content-Signal directives.
 */
export function parseRobotsTxt(rawText) {
  const lines = String(rawText || "").split(/\r?\n/);
  const groups = [];
  const contentSignals = [];
  let currentAgents = [];
  let currentRules = [];
  let seenRule = false;

  const flush = () => {
    if (currentAgents.length > 0) {
      groups.push({ agents: currentAgents, rules: currentRules });
    }
    currentAgents = [];
    currentRules = [];
    seenRule = false;
  };

  for (const rawLine of lines) {
    const line = rawLine.replace(/#.*$/, "").trim();
    if (!line) continue;
    const colon = line.indexOf(":");
    if (colon === -1) continue;
    const field = line.slice(0, colon).trim().toLowerCase();
    const value = line.slice(colon + 1).trim();

    if (field === "user-agent") {
      if (seenRule) flush();
      if (value) currentAgents.push(value.toLowerCase());
    } else if (field === "allow" || field === "disallow") {
      seenRule = true;
      currentRules.push({ type: field, path: value });
    } else if (field === "content-signal") {
      seenRule = true;
      if (value) contentSignals.push(value);
    }
  }
  flush();
  return { groups, contentSignals };
}

/**
 * Evaluate whether a specific crawler is allowed to fetch targetPath under RFC 9309.
 */
export function isBotAllowed(parsedRobots, botName, targetPath = "/") {
  const needle = botName.toLowerCase();
  const specificRules = [];
  const wildcardRules = [];

  for (const g of parsedRobots.groups) {
    const hasExact = g.agents.some((a) => a === needle);
    const hasWild = g.agents.includes("*");
    if (hasExact) specificRules.push(...g.rules);
    if (hasWild) wildcardRules.push(...g.rules);
  }

  const applicable = specificRules.length > 0 ? specificRules : wildcardRules;
  if (applicable.length === 0) return { allowed: true, matchedRule: null };

  let best = null;
  for (const rule of applicable) {
    if (rule.type === "disallow" && rule.path === "") continue;
    if (!matchRobotsPattern(rule.path, targetPath)) continue;
    const specLen = rule.path.length;
    if (
      !best ||
      specLen > best.specLen ||
      (specLen === best.specLen && rule.type === "allow" && best.type !== "allow")
    ) {
      best = { ...rule, specLen };
    }
  }

  if (!best) return { allowed: true, matchedRule: null };
  return {
    allowed: best.type === "allow",
    matchedRule: `${best.type === "allow" ? "Allow" : "Disallow"}: ${best.path}`,
  };
}

/**
 * Inspect HTML string for indexability guards, basic metadata, and JSON-LD syntax.
 */
export function inspectHtml(html, xRobotsHeader = "") {
  const text = String(html || "");
  const directives = [];

  const metaRegex = /<meta\b[^>]*>/gi;
  let m;
  while ((m = metaRegex.exec(text)) !== null) {
    const tag = m[0];
    const nameMatch = tag.match(/\bname\s*=\s*["']([^"']+)["']/i);
    const contentMatch = tag.match(/\bcontent\s*=\s*["']([^"']+)["']/i);
    if (!nameMatch || !contentMatch) continue;
    const name = nameMatch[1].trim().toLowerCase();
    if (name === "robots" || name === "googlebot" || name === "bingbot") {
      directives.push({ scope: name, raw: contentMatch[1] });
    }
  }

  if (xRobotsHeader) {
    directives.push({ scope: "x-robots-tag", raw: xRobotsHeader });
  }

  let hasNoindex = false;
  let hasNosnippet = false;
  for (const d of directives) {
    const tokens = d.raw.toLowerCase().split(/[,;\s]+/).filter(Boolean);
    if (tokens.includes("noindex") || tokens.includes("none")) hasNoindex = true;
    if (tokens.includes("nosnippet") || /\bmax-snippet\s*:\s*0\b/i.test(d.raw)) {
      hasNosnippet = true;
    }
  }

  const htmlLangMatch = text.match(/<html\b[^>]*\blang\s*=\s*["']([^"']+)["']/i);
  const titleMatch = text.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
  const canonicalMatch = text.match(/<link\b[^>]*\brel\s*=\s*["'][^"']*\bcanonical\b[^"']*["'][^>]*\bhref\s*=\s*["']([^"']+)["']/i)
    || text.match(/<link\b[^>]*\bhref\s*=\s*["']([^"']+)["'][^>]*\brel\s*=\s*["'][^"']*\bcanonical\b[^"']*["']/i);

  const jsonLdScripts = [];
  const invalidJsonLd = [];
  const ldRegex = /<script\b[^>]*type\s*=\s*["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  while ((m = ldRegex.exec(text)) !== null) {
    const raw = m[1].trim();
    if (!raw) continue;
    try {
      const parsed = JSON.parse(raw);
      jsonLdScripts.push(parsed);
    } catch (err) {
      invalidJsonLd.push(err.message);
    }
  }

  return {
    hasNoindex,
    hasNosnippet,
    htmlLang: htmlLangMatch ? htmlLangMatch[1].trim() : null,
    title: titleMatch ? titleMatch[1].replace(/\s+/g, " ").trim() : null,
    canonical: canonicalMatch ? canonicalMatch[1].trim() : null,
    jsonLdCount: jsonLdScripts.length,
    invalidJsonLd,
  };
}

/**
 * Validate /llms.txt content (rejects HTML soft-404s, checks Markdown structure & token budget).
 */
export function inspectLlmsTxt(rawText, contentType = "", maxTokens = 50000) {
  const text = String(rawText || "");
  const trimmed = text.trim();
  const looksLikeHtml =
    /text\/html/i.test(contentType) ||
    /^<!doctype\s+html\b|^<html\b/i.test(trimmed);

  if (!trimmed || looksLikeHtml) {
    return {
      valid: false,
      reason: looksLikeHtml ? "returned HTML instead of plain-text Markdown" : "empty file",
      bytes: Buffer.byteLength(text, "utf8"),
      approxTokens: 0,
      hasH1: false,
      linkCount: 0,
      withinBudget: false,
    };
  }

  const bytes = Buffer.byteLength(text, "utf8");
  const approxTokens = Math.ceil(bytes / 4);
  const hasH1 = /^#\s+\S+/m.test(text);
  const linkMatches = text.match(/\[[^\]]+\]\(https?:\/\/[^)]+\)/g) || [];
  return {
    valid: true,
    reason: null,
    bytes,
    approxTokens,
    hasH1,
    linkCount: linkMatches.length,
    withinBudget: approxTokens <= maxTokens,
  };
}

export function sha256Digest(bufferOrString) {
  const hash = crypto.createHash("sha256").update(bufferOrString).digest("hex");
  return `sha256:${hash}`;
}

/**
 * Validate RFC v0.2.0 /.well-known/agent-skills/index.json structure and verify digests.
 */
export async function inspectAgentSkillsIndex(rawJson, resolveSkillBytes) {
  let parsed;
  try {
    parsed = JSON.parse(rawJson);
  } catch (err) {
    return { status: "invalid", reason: `invalid JSON: ${err.message}`, skills: [] };
  }

  if (!parsed || typeof parsed !== "object" || !Array.isArray(parsed.skills)) {
    return { status: "invalid", reason: "missing skills[] array", skills: [] };
  }

  const schema = String(parsed.$schema || "");
  const isRfc02 = schema.includes("schemas.agentskills.io/discovery/0.2.0");
  const results = [];
  let digestErrors = 0;

  for (const skill of parsed.skills) {
    const entry = {
      name: skill?.name || "(unnamed)",
      url: skill?.url || "",
      digestDeclared: skill?.digest || null,
      digestVerified: null,
      error: null,
    };

    if (!skill?.name || !skill?.url || !skill?.type) {
      entry.error = "missing required name/type/url fields";
      digestErrors++;
      results.push(entry);
      continue;
    }

    if (resolveSkillBytes) {
      try {
        const bytes = await resolveSkillBytes(skill.url);
        if (bytes === null) {
          entry.error = "skill document not found";
          digestErrors++;
        } else if (entry.digestDeclared) {
          const actual = sha256Digest(bytes);
          entry.digestVerified = actual === entry.digestDeclared;
          if (!entry.digestVerified) {
            entry.error = `digest mismatch (declared ${entry.digestDeclared}, actual ${actual})`;
            digestErrors++;
          }
        }
      } catch (err) {
        entry.error = err.message;
        digestErrors++;
      }
    }
    results.push(entry);
  }

  const status =
    digestErrors > 0 ? "invalid" : isRfc02 && results.length > 0 ? "verified" : "partial";
  return {
    status,
    isRfc02,
    schema,
    skillCount: results.length,
    digestErrors,
    skills: results,
    reason: digestErrors > 0 ? `${digestErrors} skill entry error(s)` : null,
  };
}

async function fetchWithTimeout(url, options = {}, timeoutMs = 10000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      ...options,
      redirect: "follow",
      signal: controller.signal,
      headers: {
        "User-Agent": USER_AGENT,
        ...(options.headers || {}),
      },
    });
    const buf = Buffer.from(await res.arrayBuffer());
    return {
      ok: res.ok,
      status: res.status,
      url: res.url,
      headers: res.headers,
      buffer: buf,
      text: buf.toString("utf8"),
    };
  } finally {
    clearTimeout(timer);
  }
}

export async function runLiveAudit(targetUrl, cfg) {
  const parsedUrl = new URL(targetUrl);
  const origin = parsedUrl.origin;
  const pagePath = parsedUrl.pathname || "/";
  const checks = [];
  const addCheck = (id, label, status, detail, required = false) => {
    checks.push({ id, label, status, detail, required });
  };

  // 1. Primary HTML fetch
  let htmlRes;
  try {
    htmlRes = await fetchWithTimeout(
      parsedUrl.toString(),
      { headers: { Accept: "text/html,application/xhtml+xml;q=0.9,*/*;q=0.8" } },
      cfg.timeoutMs
    );
  } catch (err) {
    addCheck("http", "Target HTTP Reachability", "fail", `Fetch error: ${err.message}`, true);
    return finalizeReport("live", parsedUrl.toString(), checks);
  }

  if (htmlRes.status >= 400) {
    addCheck("http", "Target HTTP Reachability", "fail", `HTTP ${htmlRes.status}`, true);
  } else {
    addCheck("http", "Target HTTP Reachability", "pass", `HTTP ${htmlRes.status} (${htmlRes.buffer.length} bytes)`, true);
  }

  const xRobots = htmlRes.headers.get("x-robots-tag") || "";
  const contentSignalHeader = htmlRes.headers.get("content-signal") || "";
  const contentUsageHeader = htmlRes.headers.get("content-usage") || "";
  const htmlInfo = inspectHtml(htmlRes.text, xRobots);

  addCheck(
    "noindex",
    "Noindex Guard",
    htmlInfo.hasNoindex ? "fail" : "pass",
    htmlInfo.hasNoindex ? "Detected noindex in meta/X-Robots-Tag" : "Indexable",
    cfg.failOnNoindex
  );
  addCheck(
    "nosnippet",
    "Nosnippet / max-snippet:0 Guard",
    htmlInfo.hasNosnippet ? "fail" : "pass",
    htmlInfo.hasNosnippet ? "Detected nosnippet or max-snippet:0 (suppresses AI citations)" : "Snippets allowed",
    cfg.failOnNosnippet
  );
  addCheck(
    "html_meta",
    "HTML Metadata & JSON-LD Syntax",
    htmlInfo.invalidJsonLd.length > 0
      ? "fail"
      : htmlInfo.htmlLang && htmlInfo.title && htmlInfo.canonical
        ? "pass"
        : "warn",
    `lang=${htmlInfo.htmlLang || "missing"}, canonical=${htmlInfo.canonical ? "set" : "missing"}, JSON-LD=${htmlInfo.jsonLdCount}` +
      (htmlInfo.invalidJsonLd.length > 0 ? ` (${htmlInfo.invalidJsonLd.length} invalid JSON-LD block)` : ""),
    htmlInfo.invalidJsonLd.length > 0
  );

  // 2. robots.txt
  try {
    const robotsRes = await fetchWithTimeout(`${origin}/robots.txt`, {}, cfg.timeoutMs);
    if (robotsRes.status === 200) {
      const parsedRobots = parseRobotsTxt(robotsRes.text);
      const blocked = [];
      for (const bot of CORE_SEARCH_BOTS) {
        const verdict = isBotAllowed(parsedRobots, bot, pagePath);
        if (!verdict.allowed) blocked.push(`${bot} (${verdict.matchedRule})`);
      }
      const signalNote = parsedRobots.contentSignals.length
        ? `; Content-Signal: ${parsedRobots.contentSignals[0]}`
        : "";
      addCheck(
        "robots_ai_search",
        "robots.txt Core AI Search Bots",
        blocked.length > 0 ? "fail" : "pass",
        blocked.length > 0
          ? `Blocked: ${blocked.join(", ")}`
          : `All ${CORE_SEARCH_BOTS.length}/${CORE_SEARCH_BOTS.length} allowed (${CORE_SEARCH_BOTS.join(", ")})${signalNote}`,
        cfg.failOnBlockedAiSearch
      );
    } else if (robotsRes.status === 404) {
      addCheck("robots_ai_search", "robots.txt Core AI Search Bots", "warn", "HTTP 404 (implicitly permissive)", false);
    } else {
      addCheck("robots_ai_search", "robots.txt Core AI Search Bots", "warn", `Unverified (HTTP ${robotsRes.status})`, false);
    }
  } catch (err) {
    addCheck("robots_ai_search", "robots.txt Core AI Search Bots", "warn", `Unverified (${err.message})`, false);
  }

  // 3. /llms.txt
  try {
    const llmsRes = await fetchWithTimeout(`${origin}/llms.txt`, {}, cfg.timeoutMs);
    if (llmsRes.status === 200) {
      const info = inspectLlmsTxt(llmsRes.text, llmsRes.headers.get("content-type") || "", cfg.maxLlmsTokens);
      if (!info.valid) {
        addCheck("llms_txt", "/llms.txt Contract", cfg.requireLlmsTxt ? "fail" : "warn", `Invalid: ${info.reason}`, cfg.requireLlmsTxt);
      } else if (!info.withinBudget) {
        addCheck(
          "llms_txt",
          "/llms.txt Contract",
          cfg.requireLlmsTxt ? "fail" : "warn",
          `Exceeds token budget (~${info.approxTokens} > ${cfg.maxLlmsTokens} tokens)`,
          cfg.requireLlmsTxt
        );
      } else {
        addCheck(
          "llms_txt",
          "/llms.txt Contract",
          "pass",
          `Valid Markdown (~${info.approxTokens} tokens, ${info.linkCount} links, H1=${info.hasH1 ? "yes" : "no"})`,
          cfg.requireLlmsTxt
        );
      }
    } else {
      addCheck("llms_txt", "/llms.txt Contract", cfg.requireLlmsTxt ? "fail" : "warn", `Not found (HTTP ${llmsRes.status})`, cfg.requireLlmsTxt);
    }
  } catch (err) {
    addCheck("llms_txt", "/llms.txt Contract", cfg.requireLlmsTxt ? "fail" : "warn", `Fetch error: ${err.message}`, cfg.requireLlmsTxt);
  }

  // 4. Live Accept: text/markdown negotiation
  try {
    const mdRes = await fetchWithTimeout(
      parsedUrl.toString(),
      { headers: { Accept: "text/markdown, text/html;q=0.5" } },
      cfg.timeoutMs
    );
    const ct = (mdRes.headers.get("content-type") || "").toLowerCase();
    const isMd = mdRes.status === 200 && ct.includes("text/markdown");
    const mdTokens = mdRes.headers.get("x-markdown-tokens");
    const policies = [
      contentSignalHeader ? `Content-Signal: ${contentSignalHeader}` : null,
      contentUsageHeader ? `Content-Usage: ${contentUsageHeader}` : null,
    ].filter(Boolean);
    addCheck(
      "markdown_negotiation",
      "Accept: text/markdown Negotiation",
      isMd ? "pass" : cfg.requireMarkdownNegotiation ? "fail" : "warn",
      isMd
        ? `Confirmed text/markdown${mdTokens ? ` (${mdTokens} tokens)` : ""}${policies.length ? ` · ${policies.join(" · ")}` : ""}`
        : `Returned ${ct || "unknown"} (HTTP ${mdRes.status})${policies.length ? ` · ${policies.join(" · ")}` : ""}`,
      cfg.requireMarkdownNegotiation
    );
  } catch (err) {
    addCheck(
      "markdown_negotiation",
      "Accept: text/markdown Negotiation",
      cfg.requireMarkdownNegotiation ? "fail" : "warn",
      `Fetch error: ${err.message}`,
      cfg.requireMarkdownNegotiation
    );
  }

  // 5. /.well-known/agent-skills/index.json (RFC v0.2.0) + agent-card + api-catalog
  try {
    const skillsRes = await fetchWithTimeout(`${origin}/.well-known/agent-skills/index.json`, {}, cfg.timeoutMs);
    if (skillsRes.status === 200) {
      const idx = await inspectAgentSkillsIndex(skillsRes.text, async (skillUrl) => {
        const resolved = new URL(skillUrl, origin).toString();
        const r = await fetchWithTimeout(resolved, {}, cfg.timeoutMs);
        return r.status === 200 ? r.buffer : null;
      });
      addCheck(
        "agent_skills",
        "RFC v0.2.0 Agent Skills Discovery",
        idx.status === "verified" ? "pass" : idx.status === "invalid" ? "fail" : cfg.requireAgentSkills ? "fail" : "warn",
        idx.status === "verified"
          ? `Verified ${idx.skillCount} skill(s) with valid SHA-256 digests`
          : idx.reason || `Schema partial (${idx.skillCount} skill(s))`,
        cfg.requireAgentSkills || idx.status === "invalid"
      );
    } else {
      addCheck(
        "agent_skills",
        "RFC v0.2.0 Agent Skills Discovery",
        cfg.requireAgentSkills ? "fail" : "warn",
        `Not published (HTTP ${skillsRes.status})`,
        cfg.requireAgentSkills
      );
    }
  } catch (err) {
    addCheck("agent_skills", "RFC v0.2.0 Agent Skills Discovery", cfg.requireAgentSkills ? "fail" : "warn", `Fetch error: ${err.message}`, cfg.requireAgentSkills);
  }

  // 6. Optional advisory discovery checks: agent-card.json & api-catalog (RFC 9727)
  const wellKnownStatus = [];
  for (const [wkPath, validator] of [
    ["/.well-known/agent-card.json", (obj) => obj && typeof obj === "object" && Boolean(obj.name && obj.url)],
    ["/.well-known/api-catalog", (obj) => obj && typeof obj === "object" && Array.isArray(obj.linkset) && obj.linkset.length > 0],
  ]) {
    try {
      const r = await fetchWithTimeout(`${origin}${wkPath}`, {}, cfg.timeoutMs);
      if (r.status === 200) {
        const parsed = JSON.parse(r.text);
        wellKnownStatus.push(`${wkPath}: ${validator(parsed) ? "verified" : "invalid"}`);
      } else {
        wellKnownStatus.push(`${wkPath}: HTTP ${r.status}`);
      }
    } catch {
      wellKnownStatus.push(`${wkPath}: unverified`);
    }
  }
  const allWkOk = wellKnownStatus.every((s) => s.endsWith("verified"));
  addCheck(
    "well_known_discovery",
    "A2A Agent Card & RFC 9727 API Catalog",
    allWkOk ? "pass" : "warn",
    wellKnownStatus.join(" · "),
    false
  );

  return finalizeReport("live", parsedUrl.toString(), checks);
}

export async function runLocalDirAudit(rootDir, cfg) {
  const absDir = path.resolve(rootDir);
  const checks = [];
  const addCheck = (id, label, status, detail, required = false) => {
    checks.push({ id, label, status, detail, required });
  };

  if (!fs.existsSync(absDir) || !fs.statSync(absDir).isDirectory()) {
    addCheck("dir", "Build Directory", "fail", `Directory not found: ${absDir}`, true);
    return finalizeReport("dir", absDir, checks);
  }

  const indexPath = path.join(absDir, "index.html");
  if (!fs.existsSync(indexPath)) {
    addCheck("index_html", "Root index.html", "fail", "Missing index.html in build output", true);
  } else {
    const html = fs.readFileSync(indexPath, "utf8");
    const htmlInfo = inspectHtml(html);
    addCheck(
      "noindex",
      "Noindex Guard",
      htmlInfo.hasNoindex ? "fail" : "pass",
      htmlInfo.hasNoindex ? "Detected noindex in index.html" : "Indexable",
      cfg.failOnNoindex
    );
    addCheck(
      "nosnippet",
      "Nosnippet / max-snippet:0 Guard",
      htmlInfo.hasNosnippet ? "fail" : "pass",
      htmlInfo.hasNosnippet ? "Detected nosnippet or max-snippet:0 in index.html" : "Snippets allowed",
      cfg.failOnNosnippet
    );
    addCheck(
      "html_meta",
      "HTML Metadata & JSON-LD Syntax",
      htmlInfo.invalidJsonLd.length > 0
        ? "fail"
        : htmlInfo.htmlLang && htmlInfo.title && htmlInfo.canonical
          ? "pass"
          : "warn",
      `lang=${htmlInfo.htmlLang || "missing"}, canonical=${htmlInfo.canonical ? "set" : "missing"}, JSON-LD=${htmlInfo.jsonLdCount}` +
        (htmlInfo.invalidJsonLd.length > 0 ? ` (${htmlInfo.invalidJsonLd.length} invalid JSON-LD block)` : ""),
      htmlInfo.invalidJsonLd.length > 0
    );
  }

  // robots.txt
  const robotsPath = path.join(absDir, "robots.txt");
  if (fs.existsSync(robotsPath)) {
    const parsedRobots = parseRobotsTxt(fs.readFileSync(robotsPath, "utf8"));
    const blocked = [];
    for (const bot of CORE_SEARCH_BOTS) {
      const verdict = isBotAllowed(parsedRobots, bot, "/");
      if (!verdict.allowed) blocked.push(`${bot} (${verdict.matchedRule})`);
    }
    addCheck(
      "robots_ai_search",
      "robots.txt Core AI Search Bots",
      blocked.length > 0 ? "fail" : "pass",
      blocked.length > 0
        ? `Blocked: ${blocked.join(", ")}`
        : `All ${CORE_SEARCH_BOTS.length}/${CORE_SEARCH_BOTS.length} allowed (${CORE_SEARCH_BOTS.join(", ")})`,
      cfg.failOnBlockedAiSearch
    );
  } else {
    addCheck("robots_ai_search", "robots.txt Core AI Search Bots", "warn", "robots.txt not found in build output", false);
  }

  // llms.txt
  const llmsPath = path.join(absDir, "llms.txt");
  if (fs.existsSync(llmsPath)) {
    const info = inspectLlmsTxt(fs.readFileSync(llmsPath, "utf8"), "text/plain", cfg.maxLlmsTokens);
    addCheck(
      "llms_txt",
      "/llms.txt Contract",
      info.valid && info.withinBudget ? "pass" : cfg.requireLlmsTxt ? "fail" : "warn",
      info.valid
        ? `Valid Markdown (~${info.approxTokens} tokens, ${info.linkCount} links, H1=${info.hasH1 ? "yes" : "no"})`
        : `Invalid: ${info.reason}`,
      cfg.requireLlmsTxt
    );
  } else {
    addCheck("llms_txt", "/llms.txt Contract", cfg.requireLlmsTxt ? "fail" : "warn", "llms.txt not found in build output", cfg.requireLlmsTxt);
  }

  // .well-known/agent-skills/index.json (verifies local SKILL.md SHA-256 digests offline!)
  const skillsIdxPath = path.join(absDir, ".well-known", "agent-skills", "index.json");
  if (fs.existsSync(skillsIdxPath)) {
    const idx = await inspectAgentSkillsIndex(fs.readFileSync(skillsIdxPath, "utf8"), async (skillUrl) => {
      let relPath = skillUrl;
      if (/^https?:\/\//i.test(skillUrl)) {
        relPath = new URL(skillUrl).pathname;
      }
      const cleanRel = relPath.replace(/^\/+/, "");
      const candidate = path.resolve(absDir, cleanRel);
      if (!candidate.startsWith(absDir + path.sep)) return null;
      return fs.existsSync(candidate) ? fs.readFileSync(candidate) : null;
    });
    addCheck(
      "agent_skills",
      "RFC v0.2.0 Agent Skills Discovery",
      idx.status === "verified" ? "pass" : idx.status === "invalid" ? "fail" : cfg.requireAgentSkills ? "fail" : "warn",
      idx.status === "verified"
        ? `Verified ${idx.skillCount} local skill(s) with matching SHA-256 digests`
        : idx.reason || `Schema partial (${idx.skillCount} skill(s))`,
      cfg.requireAgentSkills || idx.status === "invalid"
    );
  } else {
    addCheck(
      "agent_skills",
      "RFC v0.2.0 Agent Skills Discovery",
      cfg.requireAgentSkills ? "fail" : "warn",
      ".well-known/agent-skills/index.json not present",
      cfg.requireAgentSkills
    );
  }

  return finalizeReport("dir", absDir, checks);
}

function finalizeReport(mode, target, checks) {
  const failures = checks.filter((c) => c.status === "fail" && c.required);
  const warnings = checks.filter((c) => c.status === "warn" || (c.status === "fail" && !c.required));
  return {
    tool: "worthtable-ai-discovery-contract-check",
    mode,
    target,
    passed: failures.length === 0,
    failuresCount: failures.length,
    warningsCount: warnings.length,
    checks,
  };
}

export function renderMarkdownSummary(report) {
  const icon = (s) => (s === "pass" ? "PASS" : s === "fail" ? "FAIL" : "WARN");
  const lines = [
    `### WorthTable AI Discovery Contract Check — ${report.passed ? "PASSED" : "FAILED"}`,
    "",
    `- **Target (${report.mode})**: \`${report.target}\``,
    `- **Result**: ${report.failuresCount} failure(s), ${report.warningsCount} warning(s)`,
    "",
    "| Check | Status | Details |",
    "| --- | :---: | --- |",
  ];
  for (const c of report.checks) {
    lines.push(`| ${c.label} | ${icon(c.status)} | ${String(c.detail).replace(/\|/g, "\\|")} |`);
  }
  lines.push("");
  lines.push(
    "_Need full HTML bloat, RAG chunk preview, 25-bot crawler matrix & copy-paste fixes? Run a free check at [worthtable.com/tools/geo-checker/](https://worthtable.com/tools/geo-checker/)._"
  );
  return lines.join("\n");
}

function parseCliArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (!a.startsWith("--")) continue;
    const key = a.slice(2);
    const next = argv[i + 1];
    if (!next || next.startsWith("--")) {
      args[key] = "true";
    } else {
      args[key] = next;
      i++;
    }
  }
  return args;
}

async function main() {
  const cli = parseCliArgs(process.argv.slice(2));
  const url = cli.url || process.env.INPUT_URL || "";
  const dir = cli.dir || process.env.INPUT_DIR || "";

  if ((!url && !dir) || (url && dir)) {
    console.error("Error: Provide exactly one of --url <https://...> or --dir <./dist> (or INPUT_URL / INPUT_DIR).");
    process.exit(2);
  }

  const cfg = {
    failOnNoindex: parseBool(cli["fail-on-noindex"] ?? process.env.INPUT_FAIL_ON_NOINDEX, true),
    failOnNosnippet: parseBool(cli["fail-on-nosnippet"] ?? process.env.INPUT_FAIL_ON_NOSNIPPET, true),
    failOnBlockedAiSearch: parseBool(cli["fail-on-blocked-ai-search"] ?? process.env.INPUT_FAIL_ON_BLOCKED_AI_SEARCH, true),
    requireLlmsTxt: parseBool(cli["require-llms-txt"] ?? process.env.INPUT_REQUIRE_LLMS_TXT, false),
    requireMarkdownNegotiation: parseBool(cli["require-markdown-negotiation"] ?? process.env.INPUT_REQUIRE_MARKDOWN_NEGOTIATION, false),
    requireAgentSkills: parseBool(cli["require-agent-skills"] ?? process.env.INPUT_REQUIRE_AGENT_SKILLS, false),
    maxLlmsTokens: Math.max(100, Number(cli["max-llms-tokens"] ?? process.env.INPUT_MAX_LLMS_TOKENS ?? 50000) || 50000),
    timeoutMs: Math.max(1000, Number(cli["timeout-ms"] ?? process.env.INPUT_TIMEOUT_MS ?? 10000) || 10000),
  };

  const report = url ? await runLiveAudit(url, cfg) : await runLocalDirAudit(dir, cfg);
  const summaryMd = renderMarkdownSummary(report);

  if (cli.json === "true") {
    console.log(JSON.stringify(report, null, 2));
  } else {
    console.log(summaryMd);
  }

  if (process.env.GITHUB_STEP_SUMMARY) {
    fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, summaryMd + "\n", "utf8");
  }
  if (process.env.GITHUB_OUTPUT) {
    const outLines = [
      `passed=${report.passed}`,
      `failures_count=${report.failuresCount}`,
      `warnings_count=${report.warningsCount}`,
      `report_json=${JSON.stringify(report)}`,
    ];
    fs.appendFileSync(process.env.GITHUB_OUTPUT, outLines.join("\n") + "\n", "utf8");
  }

  process.exit(report.passed ? 0 : 1);
}

const thisFile = fileURLToPath(import.meta.url);
if (process.argv[1] && path.resolve(process.argv[1]) === thisFile) {
  main().catch((err) => {
    console.error(err);
    process.exit(2);
  });
}
