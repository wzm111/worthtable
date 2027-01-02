# WorthTable — Free, No-Login GEO & AEO Checker, `llms.txt` Validator, Open Datasets & CI Action

[![Chrome Web Store](https://img.shields.io/badge/Chrome%20Web%20Store-What%20AI%20Sees%20v0.1.0-174d3c?logo=googlechrome&logoColor=white)](https://chromewebstore.google.com/detail/lhjdbjppfbdkhdhenjjbkgihffehabif)
[![GitHub Marketplace](https://img.shields.io/badge/GitHub%20Marketplace-WorthTable%20AI%20Check%20v1-174d3c?logo=github)](https://github.com/marketplace/actions/worthtable-ai-discovery-contract-check)
[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25648854.svg)](https://doi.org/10.5281/zenodo.25648854)
[![WorthTable GEO Score](https://worthtable.com/api/badge.svg?url=https%3A%2F%2Fworthtable.com%2F)](https://worthtable.com/tools/geo-checker/#url=https%3A%2F%2Fworthtable.com%2F)
[![Stripe GEO Score](https://worthtable.com/api/badge.svg?url=https%3A%2F%2Fstripe.com%2F)](https://worthtable.com/tools/geo-checker/#url=https%3A%2F%2Fstripe.com%2F)
[![Supabase GEO Score](https://worthtable.com/api/badge.svg?url=https%3A%2F%2Fsupabase.com%2F)](https://worthtable.com/tools/geo-checker/#url=https%3A%2F%2Fsupabase.com%2F)

Official public repository for **[WorthTable (`worthtable.com`)](https://worthtable.com/)** — a **100% free, no-login** bilingual (EN / 中文) **GEO / AEO (AI Search Readiness) Checker**, **`llms.txt` validator & generator**, **25-bot AI crawler checker**, **CC-BY-4.0 80-site AI readiness benchmark datasets**, and dated product comparison tables.

> **中文简介（WorthTable · `worthtable.com`）**：面向站长与开发者的 **免费免登录 GEO / AEO 与 AI 搜索可读性检测工具**（支持 `/llms.txt` 验真与生成、25 项全球/国内 AI 爬虫 `robots.txt` 与 WAF 穿透检测、离线 HTML 零上传体检、双站对比与 `.ics` 复检提醒）、**[Chrome / Edge 官方免费浏览器插件](https://chromewebstore.google.com/detail/lhjdbjppfbdkhdhenjjbkgihffehabif)**（MV3 最小权限 0 字节上传，支持 `localhost` 与登录态页面 SPA 盲区检测）、**80 个国内外头部科技官网 AI 可读性 CC-BY-4.0 公开数据集**，以及零依赖 MIT **GitHub Marketplace CI 契约检查 Action（`uses: wzm111/worthtable@v1`）**。

> **Scope & Transparency:** WorthTable focuses on **pre-publish technical AI readiness** (whether crawlers & agents can fetch, parse, and attribute your pages) and open empirical datasets. It does **not** sell paid tiers or track post-publish brand mention rates (use it upstream alongside monitoring tools like Otterly, Peec, or Profound).

---

## Pre-Deploy AI Discovery Contract GitHub Action (`MIT` · Zero Dependencies · [Marketplace](https://github.com/marketplace/actions/worthtable-ai-discovery-contract-check))

Catch accidental `noindex` / `nosnippet`, blocked AI search crawlers (`OAI-SearchBot`, `PerplexityBot`, `Claude-SearchBot`, `Googlebot`), invalid `/llms.txt`, broken JSON-LD, missing `Accept: text/markdown` negotiation, or tampered RFC v0.2.0 `agent-skills` SHA-256 digests right inside pull requests.

Runs on Node 20+ with **zero npm dependencies** (~1 second per run).

### Option A: Live URL Check (Post-Deploy or Staging)

```yaml
- name: AI Discovery Contract Check
  uses: wzm111/worthtable@v1
  with:
    url: https://example.com/
    fail-on-noindex: "true"
    fail-on-nosnippet: "true"
    fail-on-blocked-ai-search: "true"
    require-llms-txt: "false"
    require-markdown-negotiation: "false"
    require-agent-skills: "false"
```

### Option B: Offline Static Build Check (`./dist` Pre-Deploy)

```yaml
- name: Pre-Deploy Static Build AI Contract Check
  uses: wzm111/worthtable@v1
  with:
    dir: ./dist
    fail-on-noindex: "true"
    fail-on-nosnippet: "true"
    fail-on-blocked-ai-search: "true"
    require-llms-txt: "true"
    require-agent-skills: "false"
```

You can also run the same zero-dependency script locally:

```bash
node action/check.mjs --url https://worthtable.com/ --require-llms-txt --require-markdown-negotiation --require-agent-skills
node action/check.mjs --dir ./dist --require-llms-txt
```

## Installable Agent Skill (`worthtable-data`)

Want Claude Code, Codex, Cursor, or another Agent Skills-compatible assistant to fetch dated product specs and SHA-256 verified CC-BY-4.0 AI readiness datasets directly?

- Skill file: [`skills/worthtable-data/SKILL.md`](skills/worthtable-data/SKILL.md)
- Live RFC v0.2.0 Discovery Index: https://worthtable.com/.well-known/agent-skills/index.json
- Live RFC 9727 API Catalog: https://worthtable.com/.well-known/api-catalog
- Live A2A Agent Card: https://worthtable.com/.well-known/agent-card.json

---

## Free Online Tools, Chrome Extension & Open Reports

- **Chrome & Edge Extension (`$0` · MV3 · 0 Bytes Uploaded)**: [WorthTable — What AI Sees & GEO/AEO Inspector](https://chromewebstore.google.com/detail/lhjdbjppfbdkhdhenjjbkgihffehabif)
  - Inspect `localhost`, staging, and logged-in pages offline (`activeTab` + `scripting` only — zero browsing history or server uploads)
  - Compare raw static HTML vs. rendered DOM to expose SPA blind spots, inspect same-origin `robots.txt` / `/llms.txt`, and jump 1-click to live WAF & Markdown probing
- **Full GEO & AEO Checker Workbench**: https://worthtable.com/tools/geo-checker/ ([中文版](https://worthtable.com/zh/tools/geo-checker/))
  - RFC 9309 `robots.txt` parsing across 25+ global & regional AI/search crawlers
  - HTML bloat, JS-shell / hydration & 2 MiB Googlebot truncation diagnostics
  - Live URL-vs-URL comparison, Top-5 Sitemap sampling, RAG chunk preview, AEO Direct Answer check & draft fix snippets
- **Free `/llms.txt` Validator & Generator**: https://worthtable.com/tools/llms-txt-checker/ ([中文版](https://worthtable.com/zh/tools/llms-txt-checker/))
- **Free AI Crawler & `robots.txt` Checker (25 Bots)**: https://worthtable.com/tools/ai-crawler-checker/ ([中文版](https://worthtable.com/zh/tools/ai-crawler-checker/))
- **2027 Global Top 50 Tech Websites AI Readiness Benchmark**: https://worthtable.com/reports/ai-readiness-2027/ ([中文实测报告](https://worthtable.com/zh/reports/ai-readiness-2027/))
- **79-Site Domain AI Readiness Dossiers**: https://worthtable.com/reports/domains/ ([中文 79 站档案库](https://worthtable.com/zh/reports/domains/))
- **Developers & Open Data Endpoints**: https://worthtable.com/developers/ ([中文文档](https://worthtable.com/zh/developers/))
  - `/catalog.json` · `/p/<slug>/facts.json` · `/reports/ai-readiness-2027/data.json` · `/reports/ai-readiness-2027/data.csv` · `/llms.txt` · `/zh/llms.txt` · `/llms-full.txt` · `/api/badge.svg`
- **Public Revision Changelog**: https://worthtable.com/changelog/ ([中文变更日志](https://worthtable.com/zh/changelog/))

---

## Open Benchmark Dataset (`CC-BY-4.0`)

Empirical edge scan of **50 major global tech homepages** (AI Labs, Developer Tools, SaaS, Cloud/Fintech, Consumer/Travel) conducted on **2026-12-26**:

- **JSON**: [`datasets/2027-top50-ai-readiness.json`](datasets/2027-top50-ai-readiness.json) (Live CORS endpoint: https://worthtable.com/reports/ai-readiness-2027/data.json)
- **CSV**: [`datasets/2027-top50-ai-readiness.csv`](datasets/2027-top50-ai-readiness.csv) (Live CORS endpoint: https://worthtable.com/reports/ai-readiness-2027/data.csv)
- **Open Dataset Mirrors**: [Zenodo DOI (`10.5281/zenodo.25648854`)](https://doi.org/10.5281/zenodo.25648854) · [Hugging Face Datasets](https://huggingface.co/datasets/wzm124/ai-readiness-benchmarks-2027) · [Kaggle Datasets](https://www.kaggle.com/datasets/jammywang0124/2027-global-top-50-and-china-top-30-ai-readiness) · [GitHub Release v2027.1](https://github.com/wzm111/worthtable/releases/tag/v2027.1)
- **Citation**: See [`CITATION.cff`](CITATION.cff) (or click **"Cite this repository"** in the GitHub sidebar).

### Key Empirical Findings (2026-12-26)
- **Rated vs. Honestly Unrated**: **40/50** fully graded (**median score: 83.0/100**); **10/50** honestly unrated due to WAF challenges, >2 MiB Googlebot HTML truncation, or unobservable `robots.txt`.
- **Verified `/llms.txt` Adoption**: **28/50 (56%)** serve genuine plain-text Markdown `/llms.txt` (HTML/JSON soft-404s rejected).
- **Structured Data (`JSON-LD`)**: **30/50 (60%)** embed at least one valid JSON-LD block on their homepage.
- **Confirmed `Markdown for Agents`**: **13/50 (26%)** return genuine `Content-Type: text/markdown` on live `Accept: text/markdown` negotiation (excluding `Vary: Accept` HTML false positives).
- **`Content-Signal` Header/Robots Adoption**: **8/50 (16%)**.

### 2027 China Top 30 AI & Tech Websites Benchmark (`CC-BY-4.0`)
- **Report**: https://worthtable.com/reports/cn-ai-readiness-2027/ ([中文实测报告](https://worthtable.com/zh/reports/cn-ai-readiness-2027/))
- **JSON**: [`datasets/2027-cn-top30-ai-readiness.json`](datasets/2027-cn-top30-ai-readiness.json) (Live CORS: https://worthtable.com/reports/cn-ai-readiness-2027/data.json)
- **CSV**: [`datasets/2027-cn-top30-ai-readiness.csv`](datasets/2027-cn-top30-ai-readiness.csv) (Live CORS: https://worthtable.com/reports/cn-ai-readiness-2027/data.csv)
- **Headline Gap vs. Global Top 50 (2026-12-26)**: Median score **60/100** vs. **83/100** (-23 pts); verified `/llms.txt` **23%** (7/30) vs. **56%** (28/50); JSON-LD **30%** vs. **60%**; Markdown-for-Agents **0%** vs. **26%**; **37% (11/30)** serve empty client-side SPA shells (including 7/10 Chinese AI lab homepages).

<details>
<summary><strong>View Full 2027 China Top 30 AI & Tech Leaderboard (Static Snapshot · 2026-12-26)</strong></summary>

| # | Website | Sector | Score | `/llms.txt` | Static Tokens | JSON-LD | AI Search | CN Bots | Live Check |
|---:|---|---|---:|:---:|---:|---:|:---:|:---:|:---:|
| 1 | [PingCAP (TiDB)](https://www.pingcap.com/) | `cn_cloud_dev` | **98** (A) | Yes | 1362 | 2 | 13/13 | 4/4 | [复测](https://worthtable.com/zh/tools/geo-checker/#url=https%3A%2F%2Fwww.pingcap.com%2F) |
| 2 | [Sealos](https://sealos.run/) | `cn_cloud_dev` | **94** (A) | Yes | 1976 | 1 | 13/13 | 4/4 | [复测](https://worthtable.com/zh/tools/geo-checker/#url=https%3A%2F%2Fsealos.run%2F) |
| 3 | [Dify](https://dify.ai/) | `cn_cloud_dev` | **88** (B) | Yes | 737 | 3 | 13/13 | 4/4 | [复测](https://worthtable.com/zh/tools/geo-checker/#url=https%3A%2F%2Fdify.ai%2F) |
| 4 | [SiliconFlow (硅基流动)](https://siliconflow.cn/) | `cn_ai_labs` | **87** (B) | Yes | 929 | 2 | 13/13 | 4/4 | [复测](https://worthtable.com/zh/tools/geo-checker/#url=https%3A%2F%2Fsiliconflow.cn%2F) |
| 5 | [MiniMax](https://www.minimaxi.com/) | `cn_ai_labs` | **84** (B) | No | 447 | 1 | 13/13 | 4/4 | [复测](https://worthtable.com/zh/tools/geo-checker/#url=https%3A%2F%2Fwww.minimaxi.com%2F) |
| 6 | [Gitee (码云)](https://gitee.com/) | `cn_cloud_dev` | **82** (B) | Yes | 1797 | 1 | 13/13 | 4/4 | [复测](https://worthtable.com/zh/tools/geo-checker/#url=https%3A%2F%2Fgitee.com%2F) |
| 7 | [CSDN](https://www.csdn.net/) | `cn_tech_community` | **81** (B) | No | 3244 | 1 | 13/13 | 4/4 | [复测](https://worthtable.com/zh/tools/geo-checker/#url=https%3A%2F%2Fwww.csdn.net%2F) |
| 8 | [华为云](https://www.huaweicloud.com/) | `cn_cloud_dev` | **74** (C) | No | 4000 | 0 | 13/13 | 4/4 | [复测](https://worthtable.com/zh/tools/geo-checker/#url=https%3A%2F%2Fwww.huaweicloud.com%2F) |
| 9 | [Apifox](https://apifox.com/) | `cn_cloud_dev` | **72** (C) | No | 1834 | 0 | 13/13 | 4/4 | [复测](https://worthtable.com/zh/tools/geo-checker/#url=https%3A%2F%2Fapifox.com%2F) |
| 10 | [阿里云](https://www.aliyun.com/) | `cn_cloud_dev` | **65** (C) | No | 2136 | 0 | 13/13 | 4/4 | [复测](https://worthtable.com/zh/tools/geo-checker/#url=https%3A%2F%2Fwww.aliyun.com%2F) |
| 11 | [SegmentFault 思否](https://segmentfault.com/) | `cn_tech_community` | **64** (C) | No | 1246 | 0 | — | — | [复测](https://worthtable.com/zh/tools/geo-checker/#url=https%3A%2F%2Fsegmentfault.com%2F) |
| 12 | [火山引擎](https://www.volcengine.com/) | `cn_cloud_dev` | **64** (C) | No | 1086 | 0 | 13/13 | 4/4 | [复测](https://worthtable.com/zh/tools/geo-checker/#url=https%3A%2F%2Fwww.volcengine.com%2F) |
| 13 | [智谱清言 (Zhipu AI)](https://www.zhipuai.cn/) | `cn_ai_labs` | **62** (C) | No | 869 | 0 | 13/13 | 4/4 | [复测](https://worthtable.com/zh/tools/geo-checker/#url=https%3A%2F%2Fwww.zhipuai.cn%2F) |
| 14 | [阮一峰的网络日志](https://www.ruanyifeng.com/blog/) | `cn_tech_community` | **60** (C) | No | 193 | 0 | 13/13 | 4/4 | [复测](https://worthtable.com/zh/tools/geo-checker/#url=https%3A%2F%2Fwww.ruanyifeng.com%2Fblog%2F) |
| 15 | [博客园 (CNBlogs)](https://www.cnblogs.com/) | `cn_tech_community` | **57** (C) | No | 1669 | 0 | 13/13 | 4/4 | [复测](https://worthtable.com/zh/tools/geo-checker/#url=https%3A%2F%2Fwww.cnblogs.com%2F) |
| 16 | [少数派 (sspai)](https://sspai.com/) | `cn_tech_community` | **48** (D) | No | 273 | 0 | 13/13 | 4/4 | [复测](https://worthtable.com/zh/tools/geo-checker/#url=https%3A%2F%2Fsspai.com%2F) |
| 17 | [DeepSeek](https://www.deepseek.com/) | `cn_ai_labs` | **45** (D) | No | 53 (SPA) | 0 | 13/13 | 4/4 | [复测](https://worthtable.com/zh/tools/geo-checker/#url=https%3A%2F%2Fwww.deepseek.com%2F) |
| 18 | [稀土掘金](https://juejin.cn/) | `cn_tech_community` | **38** (D) | No | 0 (SPA) | 1 | 13/13 | 4/4 | [复测](https://worthtable.com/zh/tools/geo-checker/#url=https%3A%2F%2Fjuejin.cn%2F) |
| 19 | [腾讯云](https://cloud.tencent.com/) | `cn_cloud_dev` | **36** (D) | No | 31 (SPA) | 0 | 13/13 | 3/4 | [复测](https://worthtable.com/zh/tools/geo-checker/#url=https%3A%2F%2Fcloud.tencent.com%2F) |
| 20 | [开源中国 (OSChina)](https://www.oschina.net/) | `cn_tech_community` | **32** (D) | Yes | 0 | 0 | 13/13 | 4/4 | [复测](https://worthtable.com/zh/tools/geo-checker/#url=https%3A%2F%2Fwww.oschina.net%2F) |
| 21 | [Kimi (月之暗面)](https://www.kimi.com/) | `cn_ai_labs` | **30** (D) | No | 0 (SPA) | 0 | 13/13 | 4/4 | [复测](https://worthtable.com/zh/tools/geo-checker/#url=https%3A%2F%2Fwww.kimi.com%2F) |
| 22 | [飞书开放平台](https://open.feishu.cn/) | `cn_cloud_dev` | **29** (D) | Yes | 0 (SPA) | 0 | 13/13 | 4/4 | [复测](https://worthtable.com/zh/tools/geo-checker/#url=https%3A%2F%2Fopen.feishu.cn%2F) |
| 23 | [腾讯元宝](https://yuanbao.tencent.com/) | `cn_ai_labs` | **27** (D) | No | 12 (SPA) | 0 | 13/13 | 4/4 | [复测](https://worthtable.com/zh/tools/geo-checker/#url=https%3A%2F%2Fyuanbao.tencent.com%2F) |
| 24 | [语雀 (Yuque)](https://www.yuque.com/) | `cn_tech_community` | **27** (D) | No | 0 (SPA) | 0 | 13/13 | 4/4 | [复测](https://worthtable.com/zh/tools/geo-checker/#url=https%3A%2F%2Fwww.yuque.com%2F) |
| 25 | [豆包 (Doubao)](https://www.doubao.com/) | `cn_ai_labs` | **25** (D) | No | 0 (SPA) | 0 | 13/13 | 4/4 | [复测](https://worthtable.com/zh/tools/geo-checker/#url=https%3A%2F%2Fwww.doubao.com%2F) |
| 26 | [通义千问 (Qwen)](https://qwen.ai/) | `cn_ai_labs` | **25** (D) | No | 0 (SPA) | 0 | 13/13 | 4/4 | [复测](https://worthtable.com/zh/tools/geo-checker/#url=https%3A%2F%2Fqwen.ai%2F) |
| 27 | [阶跃星辰 (StepFun)](https://www.stepfun.com/) | `cn_ai_labs` | **25** (D) | No | 0 (SPA) | 0 | 13/13 | 4/4 | [复测](https://worthtable.com/zh/tools/geo-checker/#url=https%3A%2F%2Fwww.stepfun.com%2F) |
| 28 | [V2EX](https://www.v2ex.com/) | `cn_tech_community` | — (waf_blocked) | No | 0 | 0 | 13/13 | 4/4 | [复测](https://worthtable.com/zh/tools/geo-checker/#url=https%3A%2F%2Fwww.v2ex.com%2F) |
| 29 | [文心一言](https://yiyan.baidu.com/) | `cn_ai_labs` | — (restricted) | No | 0 (SPA) | 1 | 0/13 | 0/4 | [复测](https://worthtable.com/zh/tools/geo-checker/#url=https%3A%2F%2Fyiyan.baidu.com%2F) |
| 30 | [知乎](https://www.zhihu.com/) | `cn_tech_community` | — (unavailable) | No | 45 | 0 | 0/13 | 1/4 | [复测](https://worthtable.com/zh/tools/geo-checker/#url=https%3A%2F%2Fwww.zhihu.com%2F) |

</details>

### Ready-to-Use Starter Templates
- [`templates/robots-allow-ai-search.txt`](templates/robots-allow-ai-search.txt) — Allow AI search & citation bots while protecting private routes
- [`templates/robots-split-search-vs-training.txt`](templates/robots-split-search-vs-training.txt) — Allow AI search/retrieval, opt out of foundation-model training (`Content-Signal` included)
- [`templates/llms-starter.txt`](templates/llms-starter.txt) — Clean `llmstxt.org`-compliant starter file

<details>
<summary><strong>View Full 2027 Global Top 50 AI Readiness Leaderboard (Static Snapshot · 2026-12-26)</strong></summary>

| # | Website | Sector | Score | `/llms.txt` | JSON-LD | Markdown (`Accept`) | AI Search Bots | Live Check |
|---:|---|---|---:|:---:|:---:|:---:|:---:|:---:|
| 1 | [Holafly](https://esim.holafly.com/) | `consumer_travel` | **96** (A) | Yes | 1 | No | 13/13 | [Re-test](https://worthtable.com/tools/geo-checker/#url=https%3A%2F%2Fesim.holafly.com%2F) |
| 2 | [HubSpot](https://www.hubspot.com/) | `saas` | **96** (A) | Yes | 1 | No | 13/13 | [Re-test](https://worthtable.com/tools/geo-checker/#url=https%3A%2F%2Fwww.hubspot.com%2F) |
| 3 | [Atlassian](https://www.atlassian.com/) | `saas` | **95** (A) | Yes | 1 | Yes | 13/13 | [Re-test](https://worthtable.com/tools/geo-checker/#url=https%3A%2F%2Fwww.atlassian.com%2F) |
| 4 | [PayPal](https://www.paypal.com/) | `cloud_fintech` | **95** (A) | Yes | 1 | No | 13/13 | [Re-test](https://worthtable.com/tools/geo-checker/#url=https%3A%2F%2Fwww.paypal.com%2F) |
| 5 | [Stripe](https://stripe.com/) | `saas` | **94** (A) | Yes | 1 | No | 13/13 | [Re-test](https://worthtable.com/tools/geo-checker/#url=https%3A%2F%2Fstripe.com%2F) |
| 6 | [DigitalOcean](https://www.digitalocean.com/) | `cloud_fintech` | **93** (A) | Yes | 3 | No | 13/13 | [Re-test](https://worthtable.com/tools/geo-checker/#url=https%3A%2F%2Fwww.digitalocean.com%2F) |
| 7 | [Airwallex](https://www.airwallex.com/us) | `cloud_fintech` | **91** (A) | Yes | 2 | No | 13/13 | [Re-test](https://worthtable.com/tools/geo-checker/#url=https%3A%2F%2Fwww.airwallex.com%2Fus) |
| 8 | [Supabase](https://supabase.com/) | `dev_tools` | **91** (A) | Yes | 4 | Yes | 13/13 | [Re-test](https://worthtable.com/tools/geo-checker/#url=https%3A%2F%2Fsupabase.com%2F) |
| 9 | [Fly.io](https://fly.io/) | `cloud_fintech` | **88** (B) | Yes | 7 | No | 13/13 | [Re-test](https://worthtable.com/tools/geo-checker/#url=https%3A%2F%2Ffly.io%2F) |
| 10 | [Netlify](https://www.netlify.com/) | `dev_tools` | **88** (B) | Yes | 1 | Yes | 13/13 | [Re-test](https://worthtable.com/tools/geo-checker/#url=https%3A%2F%2Fwww.netlify.com%2F) |
| 11 | [Windsurf](https://windsurf.com/) | `dev_tools` | **88** (B) | Yes | 1 | Yes | 13/13 | [Re-test](https://worthtable.com/tools/geo-checker/#url=https%3A%2F%2Fwindsurf.com%2F) |
| 12 | [Postman](https://www.postman.com/) | `saas` | **87** (B) | Yes | 2 | Yes | 13/13 | [Re-test](https://worthtable.com/tools/geo-checker/#url=https%3A%2F%2Fwww.postman.com%2F) |
| 13 | [Replit](https://replit.com/) | `dev_tools` | **87** (B) | No | 1 | No | 13/13 | [Re-test](https://worthtable.com/tools/geo-checker/#url=https%3A%2F%2Freplit.com%2F) |
| 14 | [xAI](https://x.ai/) | `ai_labs` | **87** (B) | No | 2 | No | 13/13 | [Re-test](https://worthtable.com/tools/geo-checker/#url=https%3A%2F%2Fx.ai%2F) |
| 15 | [Cloudflare](https://www.cloudflare.com/) | `dev_tools` | **86** (B) | Yes | 3 | Yes | 13/13 | [Re-test](https://worthtable.com/tools/geo-checker/#url=https%3A%2F%2Fwww.cloudflare.com%2F) |
| 16 | [Neon](https://neon.tech/) | `cloud_fintech` | **86** (B) | Yes | 1 | Yes | 13/13 | [Re-test](https://worthtable.com/tools/geo-checker/#url=https%3A%2F%2Fneon.tech%2F) |
| 17 | [Google DeepMind](https://deepmind.google/) | `ai_labs` | **85** (B) | Yes | 2 | No | 13/13 | [Re-test](https://worthtable.com/tools/geo-checker/#url=https%3A%2F%2Fdeepmind.google%2F) |
| 18 | [Wise](https://wise.com/) | `cloud_fintech` | **85** (B) | No | 1 | No | 13/13 | [Re-test](https://worthtable.com/tools/geo-checker/#url=https%3A%2F%2Fwise.com%2F) |
| 19 | [Cursor](https://cursor.com/) | `dev_tools` | **84** (B) | Yes | 2 | No | 13/13 | [Re-test](https://worthtable.com/tools/geo-checker/#url=https%3A%2F%2Fcursor.com%2F) |
| 20 | [Anthropic](https://www.anthropic.com/) | `ai_labs` | **83** (B) | No | 1 | No | 13/13 | [Re-test](https://worthtable.com/tools/geo-checker/#url=https%3A%2F%2Fwww.anthropic.com%2F) |
| 21 | [Dropbox](https://www.dropbox.com/) | `consumer_travel` | **83** (B) | Yes | 3 | No | 13/13 | [Re-test](https://worthtable.com/tools/geo-checker/#url=https%3A%2F%2Fwww.dropbox.com%2F) |
| 22 | [Mistral AI](https://mistral.ai/) | `ai_labs` | **83** (B) | Yes | 1 | No | 13/13 | [Re-test](https://worthtable.com/tools/geo-checker/#url=https%3A%2F%2Fmistral.ai%2F) |
| 23 | [AWS](https://aws.amazon.com/) | `cloud_fintech` | **82** (B) | No | 2 | Yes | 13/13 | [Re-test](https://worthtable.com/tools/geo-checker/#url=https%3A%2F%2Faws.amazon.com%2F) |
| 24 | [Notion](https://www.notion.so/) | `saas` | **81** (B) | Yes | 1 | No | 12/13 | [Re-test](https://worthtable.com/tools/geo-checker/#url=https%3A%2F%2Fwww.notion.so%2F) |
| 25 | [Vercel](https://vercel.com/) | `dev_tools` | **81** (B) | Yes | 3 | Yes | 13/13 | [Re-test](https://worthtable.com/tools/geo-checker/#url=https%3A%2F%2Fvercel.com%2F) |
| 26 | [Slack](https://slack.com/) | `saas` | **80** (B) | Yes | 0 | No | 13/13 | [Re-test](https://worthtable.com/tools/geo-checker/#url=https%3A%2F%2Fslack.com%2F) |
| 27 | [Google Cloud](https://cloud.google.com/) | `cloud_fintech` | **78** (B) | No | 0 | No | 13/13 | [Re-test](https://worthtable.com/tools/geo-checker/#url=https%3A%2F%2Fcloud.google.com%2F) |
| 28 | [Shopify](https://www.shopify.com/) | `saas` | **77** (B) | Yes | 0 | No | 13/13 | [Re-test](https://worthtable.com/tools/geo-checker/#url=https%3A%2F%2Fwww.shopify.com%2F) |
| 29 | [GitHub](https://github.com/) | `dev_tools` | **76** (B) | Yes | 0 | No | 13/13 | [Re-test](https://worthtable.com/tools/geo-checker/#url=https%3A%2F%2Fgithub.com%2F) |
| 30 | [Airtable](https://www.airtable.com/) | `saas` | **74** (C) | No | 0 | No | 13/13 | [Re-test](https://worthtable.com/tools/geo-checker/#url=https%3A%2F%2Fwww.airtable.com%2F) |
| 31 | [Linear](https://linear.app/) | `dev_tools` | **73** (C) | Yes | 0 | Yes | 13/13 | [Re-test](https://worthtable.com/tools/geo-checker/#url=https%3A%2F%2Flinear.app%2F) |
| 32 | [Airalo](https://www.airalo.com/) | `consumer_travel` | **70** (C) | No | 0 | Yes | 13/13 | [Re-test](https://worthtable.com/tools/geo-checker/#url=https%3A%2F%2Fwww.airalo.com%2F) |
| 33 | [OpenAI](https://openai.com/) | `ai_labs` | **67** (C) | No | 0 | No | 13/13 | [Re-test](https://worthtable.com/tools/geo-checker/#url=https%3A%2F%2Fopenai.com%2F) |
| 34 | [Wikipedia](https://www.wikipedia.org/) | `consumer_travel` | **61** (C) | No | 0 | No | 13/13 | [Re-test](https://worthtable.com/tools/geo-checker/#url=https%3A%2F%2Fwww.wikipedia.org%2F) |
| 35 | [Groq](https://groq.com/) | `ai_labs` | **60** (C) | No | 0 | No | 13/13 | [Re-test](https://worthtable.com/tools/geo-checker/#url=https%3A%2F%2Fgroq.com%2F) |
| 36 | [Spotify](https://www.spotify.com/) | `consumer_travel` | **59** (C) | No | 0 | No | 13/13 | [Re-test](https://worthtable.com/tools/geo-checker/#url=https%3A%2F%2Fwww.spotify.com%2F) |
| 37 | [Airbnb](https://www.airbnb.com/) | `consumer_travel` | **56** (C) | No | 1 | No | 13/13 | [Re-test](https://worthtable.com/tools/geo-checker/#url=https%3A%2F%2Fwww.airbnb.com%2F) |
| 38 | [Render](https://render.com/) | `dev_tools` | **49** (D) | Yes | 3 | Yes | 13/13 | [Re-test](https://worthtable.com/tools/geo-checker/#url=https%3A%2F%2Frender.com%2F) |
| 39 | [Cohere](https://cohere.com/) | `ai_labs` | **47** (D) | Yes | 1 | No | 13/13 | [Re-test](https://worthtable.com/tools/geo-checker/#url=https%3A%2F%2Fcohere.com%2F) |
| 40 | [DeepSeek](https://www.deepseek.com/) | `ai_labs` | **45** (D) | No | 0 | No | 13/13 | [Re-test](https://worthtable.com/tools/geo-checker/#url=https%3A%2F%2Fwww.deepseek.com%2F) |
| 41 | [Booking.com](https://www.booking.com/) | `consumer_travel` | — (waf_blocked) | No | 0 | No | 13/13 | [Re-test](https://worthtable.com/tools/geo-checker/#url=https%3A%2F%2Fwww.booking.com%2F) |
| 42 | [Expedia](https://www.expedia.com/) | `consumer_travel` | — (unavailable) | Yes | 0 | No | 13/13 | [Re-test](https://worthtable.com/tools/geo-checker/#url=https%3A%2F%2Fwww.expedia.com%2F) |
| 43 | [Figma](https://www.figma.com/) | `saas` | — (partial) | No | 1 | No | — (rule_limit_hit) | [Re-test](https://worthtable.com/tools/geo-checker/#url=https%3A%2F%2Fwww.figma.com%2F) |
| 44 | [Hugging Face](https://huggingface.co/) | `ai_labs` | — (waf_blocked) | No | 0 | No | 13/13 | [Re-test](https://worthtable.com/tools/geo-checker/#url=https%3A%2F%2Fhuggingface.co%2F) |
| 45 | [Payoneer](https://www.payoneer.com/) | `cloud_fintech` | — (waf_blocked) | Yes | 0 | No | 12/13 | [Re-test](https://worthtable.com/tools/geo-checker/#url=https%3A%2F%2Fwww.payoneer.com%2F) |
| 46 | [Perplexity](https://www.perplexity.ai/) | `ai_labs` | — (waf_blocked) | No | 0 | No | 13/13 | [Re-test](https://worthtable.com/tools/geo-checker/#url=https%3A%2F%2Fwww.perplexity.ai%2F) |
| 47 | [Reddit](https://www.reddit.com/) | `consumer_travel` | — (restricted) | No | 0 | No | 0/13 | [Re-test](https://worthtable.com/tools/geo-checker/#url=https%3A%2F%2Fwww.reddit.com%2F) |
| 48 | [Revolut](https://www.revolut.com/) | `cloud_fintech` | — (waf_blocked) | No | 0 | No | 13/13 | [Re-test](https://worthtable.com/tools/geo-checker/#url=https%3A%2F%2Fwww.revolut.com%2F) |
| 49 | [Saily](https://saily.com/) | `consumer_travel` | — (waf_blocked) | No | 0 | No | — (permissive_4xx) | [Re-test](https://worthtable.com/tools/geo-checker/#url=https%3A%2F%2Fsaily.com%2F) |
| 50 | [Webflow](https://webflow.com/) | `saas` | — (partial) | No | 1 | Yes | — (network_error) | [Re-test](https://worthtable.com/tools/geo-checker/#url=https%3A%2F%2Fwebflow.com%2F) |

</details>

---

## Submit a Product or Report a Fact Correction

Every published specification on WorthTable requires a verifiable, dated first-party official source URL and passes **manual editorial quality & authority review** before publication.

### Editorial Inclusion Criteria (Quality Gate)
- **Real, established primary site**: Active official product domain with public documentation, transparent pricing/terms, and clear ownership.
- **Verifiable quantitative facts**: Concrete specs, limits, pricing, and known trade-offs backed by direct official URLs (YYYY-MM-DD).
- **Zero spam / low-authority SEO sites**: Link farms, thin affiliate sites, unverified promotional pitches, or low-quality/low-authority domains will be **declined**.
- **Final human approval**: Submitting an issue does not guarantee publication; passing submissions are compiled for final editorial sign-off prior to publishing.

- **Submit a product / service for editorial review**: [Open Submit Product Form](https://github.com/wzm111/worthtable/issues/new?template=submit-product.yml)
- **Report an outdated price, limit, or factual error**: [Open Fact Correction Form](https://github.com/wzm111/worthtable/issues/new?template=report-correction.yml)
- **Report a GEO Checker edge case or bug**: [Open a blank issue](https://github.com/wzm111/worthtable/issues/new)
- **Editorial email**: `editorial@worthtable.com`

---

## 中文说明

本仓库为 **[WorthTable](https://worthtable.com/zh/)** 的官方公开社区、开放基准数据集（`CC-BY-4.0`）、零依赖 MIT **AI 发现契约检查 GitHub Action**（`uses: wzm111/worthtable@v1`）、可安装 Agent Skill（`skills/worthtable-data/SKILL.md`）、配置模板与数据纠错仓库（不含主站后端私有服务源码）。

> **收录审核红线**：所有投稿均须经过**站点权威度与内容质量初审 + 人工终审**后方可发布。缺乏真实产品主体、无公开定价/文档、低权重或低质量推广站、纯软文及无法提供一手官网出处的投稿将**直接审核不通过**。

- **Chrome / Edge 官方免费插件（What AI Sees & GEO 体检）**：https://chromewebstore.google.com/detail/lhjdbjppfbdkhdhenjjbkgihffehabif（MV3 最小权限 0 上传，支持 `localhost` 与登录态页 SPA 盲区检测）
- **免费在线 GEO / AEO 检测工作台（免登录）**：https://worthtable.com/zh/tools/geo-checker/
- **免费 `/llms.txt` 专项检测与生成器**：https://worthtable.com/zh/tools/llms-txt-checker/
- **免费 25 爬虫 `robots.txt` 专项检测**：https://worthtable.com/zh/tools/ai-crawler-checker/
- **2027 全球 Top 50 科技官网 AI 可读性实测报告**：https://worthtable.com/zh/reports/ai-readiness-2027/
- **2027 中国 Top 30 AI 与科技官网实测报告**：https://worthtable.com/zh/reports/cn-ai-readiness-2027/
- **开放只读数据接口与徽章文档**：https://worthtable.com/zh/developers/
- **申请收录新产品 / 工具**：[提交产品收录表单](https://github.com/wzm111/worthtable/issues/new?template=submit-product.yml)
- **反馈价格变动或参数勘误**：[提交事实纠错表单](https://github.com/wzm111/worthtable/issues/new?template=report-correction.yml)
- **编辑部邮箱**：`editorial@worthtable.com`
