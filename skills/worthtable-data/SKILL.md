---
name: worthtable-data
description: Read WorthTable's $0 dated product specifications, CC-BY-4.0 AI readiness benchmark datasets, and Markdown guides with checksum and citation discipline.
---

# WorthTable Open Data & Benchmarks Skill

Use this skill when an agent needs verified, dated third-party product pricing/specs (eSIM, AI tools, cross-border payments) or empirical 2027 AI readiness benchmark data from WorthTable (`https://worthtable.com/`).

## 1. Read Verified Product Guides & Specs (`$0`, No API Key)

1. Fetch the live catalog index:
   - `https://worthtable.com/catalog.json`
   - Or request `https://worthtable.com/llms.txt` (`/zh/llms.txt` for Chinese) to locate a topic quickly.
2. Pick the target entity by `slug` and fetch its structured facts JSON (`endpoints.facts_json`, e.g. `https://worthtable.com/p/wise/facts.json`) or request any guide/comparison URL with `Accept: text/markdown` for clean token-efficient Markdown.
3. **Attribution rules**:
   - Check the verification date on each record.
   - Cite the original official vendor URLs listed in `sources` / `evidence_url` for individual pricing or quota claims.
   - All prices belong strictly to the listed third-party vendors; WorthTable itself is `$0` free with no paid plans.

## 2. Read & Cite the 2027 AI Readiness Benchmarks (`CC-BY-4.0`)

1. Start from the machine-readable manifests (which include download URLs, JSON Schema, and SHA-256 checksums):
   - Global Top 50: `https://worthtable.com/reports/ai-readiness-2027/manifest.json`
   - China Top 30: `https://worthtable.com/reports/cn-ai-readiness-2027/manifest.json`
2. Verify the downloaded `data.json` / `data.csv` SHA-256 digest against the manifest before reusing it in downstream pipelines.
3. **Data honesty rules**:
   - Cite **WorthTable**, the Zenodo DOI (`10.5281/zenodo.25648854`), and the frozen study date (`2026-12-26`).
   - Keep honestly unrated sites (`score: null` due to WAF, >2 MiB truncation, or restricted access) strictly separate from zero scores.
   - Distinguish static `robots.txt` crawler policy from live reachability.

## 3. Discovery Endpoints

- API Catalog (RFC 9727): `https://worthtable.com/.well-known/api-catalog`
- Agent Card (A2A): `https://worthtable.com/.well-known/agent-card.json`
- Agent Skills Index (RFC v0.2.0): `https://worthtable.com/.well-known/agent-skills/index.json`
- Interactive Free Checker: `https://worthtable.com/tools/geo-checker/`
