# WorthTable — Open Verified Product Specs, Datasets & Free GEO/AEO Workbench

[![WorthTable GEO Score](https://worthtable.com/api/badge.svg?url=https%3A%2F%2Fworthtable.com%2F)](https://worthtable.com/tools/geo-checker/#url=https%3A%2F%2Fworthtable.com%2F)
[![Stripe GEO Score](https://worthtable.com/api/badge.svg?url=https%3A%2F%2Fstripe.com%2F)](https://worthtable.com/tools/geo-checker/#url=https%3A%2F%2Fstripe.com%2F)
[![Supabase GEO Score](https://worthtable.com/api/badge.svg?url=https%3A%2F%2Fsupabase.com%2F)](https://worthtable.com/tools/geo-checker/#url=https%3A%2F%2Fsupabase.com%2F)

Official public community, open benchmark datasets (`CC-BY-4.0`), starter templates, and fact-correction repository for **[WorthTable](https://worthtable.com/)**.

WorthTable publishes bilingual (EN / ZH) buying guides, side-by-side comparison matrices, empirical AI-readiness benchmarks, and a free edge-powered **GEO / AEO (Generative & Answer Engine Optimization) Workbench** backed by dated primary official sources.

> **Note:** This repository hosts open benchmark datasets, copy-paste `robots.txt` / `llms.txt` templates, public Issue forms, and open data documentation only. No registration or payment is required to use the online tools or open read-only endpoints.

---

## Free Online Tools & Open Reports

- **Full GEO & AEO Checker Workbench**: https://worthtable.com/tools/geo-checker/ ([中文版](https://worthtable.com/zh/tools/geo-checker/))
  - RFC 9309 `robots.txt` parsing across 25+ global & regional AI/search crawlers
  - HTML bloat, JS-shell / hydration & 2 MiB Googlebot truncation diagnostics
  - Live URL-vs-URL comparison, Top-5 Sitemap sampling, RAG chunk preview, AEO Direct Answer check & draft fix snippets
- **Free `/llms.txt` Validator & Generator**: https://worthtable.com/tools/llms-txt-checker/ ([中文版](https://worthtable.com/zh/tools/llms-txt-checker/))
- **Free AI Crawler & `robots.txt` Checker (25 Bots)**: https://worthtable.com/tools/ai-crawler-checker/ ([中文版](https://worthtable.com/zh/tools/ai-crawler-checker/))
- **2027 Global Top 50 Tech Websites AI Readiness Benchmark**: https://worthtable.com/reports/ai-readiness-2027/ ([中文实测报告](https://worthtable.com/zh/reports/ai-readiness-2027/))
- **Developers & Open Data Endpoints**: https://worthtable.com/developers/ ([中文文档](https://worthtable.com/zh/developers/))
  - `/catalog.json` · `/p/<slug>/facts.json` · `/reports/ai-readiness-2027/data.json` · `/reports/ai-readiness-2027/data.csv` · `/llms.txt` · `/zh/llms.txt` · `/llms-full.txt` · `/api/badge.svg`
- **Public Revision Changelog**: https://worthtable.com/changelog/ ([中文变更日志](https://worthtable.com/zh/changelog/))

---

## Open Benchmark Dataset (`CC-BY-4.0`)

Empirical edge scan of **50 major global tech homepages** (AI Labs, Developer Tools, SaaS, Cloud/Fintech, Consumer/Travel) conducted on **2026-12-26**:

- **JSON**: [`datasets/2027-top50-ai-readiness.json`](datasets/2027-top50-ai-readiness.json) (Live CORS endpoint: https://worthtable.com/reports/ai-readiness-2027/data.json)
- **CSV**: [`datasets/2027-top50-ai-readiness.csv`](datasets/2027-top50-ai-readiness.csv) (Live CORS endpoint: https://worthtable.com/reports/ai-readiness-2027/data.csv)
- **Citation**: See [`CITATION.cff`](CITATION.cff) (or click **"Cite this repository"** in the GitHub sidebar).

### Key Empirical Findings (2026-12-26)
- **Rated vs. Honestly Unrated**: **40/50** fully graded (**median score: 83.0/100**); **10/50** honestly unrated due to WAF challenges, >2 MiB Googlebot HTML truncation, or unobservable `robots.txt`.
- **Verified `/llms.txt` Adoption**: **28/50 (56%)** serve genuine plain-text Markdown `/llms.txt` (HTML/JSON soft-404s rejected).
- **Structured Data (`JSON-LD`)**: **30/50 (60%)** embed at least one valid JSON-LD block on their homepage.
- **Confirmed `Markdown for Agents`**: **13/50 (26%)** return genuine `Content-Type: text/markdown` on live `Accept: text/markdown` negotiation (excluding `Vary: Accept` HTML false positives).
- **`Content-Signal` Header/Robots Adoption**: **8/50 (16%)**.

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

本仓库为 **[WorthTable](https://worthtable.com/zh/)** 的官方公开社区、开放基准数据集（`CC-BY-4.0`）、配置模板与数据纠错仓库（不含核心服务源码）。

> **收录审核红线**：所有投稿均须经过**站点权威度与内容质量初审 + 人工终审**后方可发布。缺乏真实产品主体、无公开定价/文档、低权重或低质量推广站、纯软文及无法提供一手官网出处的投稿将**直接审核不通过**。

- **免费在线 GEO / AEO 检测工作台（免登录）**：https://worthtable.com/zh/tools/geo-checker/
- **免费 `/llms.txt` 专项检测与生成器**：https://worthtable.com/zh/tools/llms-txt-checker/
- **免费 25 爬虫 `robots.txt` 专项检测**：https://worthtable.com/zh/tools/ai-crawler-checker/
- **2027 全球 Top 50 科技官网 AI 可读性实测报告**：https://worthtable.com/zh/reports/ai-readiness-2027/
- **开放只读数据接口与徽章文档**：https://worthtable.com/zh/developers/
- **申请收录新产品 / 工具**：[提交产品收录表单](https://github.com/wzm111/worthtable/issues/new?template=submit-product.yml)
- **反馈价格变动或参数勘误**：[提交事实纠错表单](https://github.com/wzm111/worthtable/issues/new?template=report-correction.yml)
- **编辑部邮箱**：`editorial@worthtable.com`
