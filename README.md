# LLM API pricing 2026: what does your workload cost?

**2026-12-29 · USD per one million text tokens · 18 model names · 23 verified routes across 7 ecosystems.** Compare one workload across routes, not just model names. A cache hit changes the input bill; it does not make the reply cheaper.

[中文摘要](#zh) · [日本語の要点](#ja) · [Download the pricing JSON](./llm-api-pricing.json) · [DeepSeek API cost guide](https://www.aiboss88.com/en/news/deepseek-ecosystem-api-cost-guide-2026)

**Three client-side calculators:** Price a token workload with the [LLM API Cost Calculator](https://www.aiboss88.com/en/calculators/llm-api-cost), estimate memory with the [Local LLM VRAM Calculator](https://www.aiboss88.com/en/calculators/local-llm-vram), or compare a monthly fee with the same workload in the [Subscription vs API Break-Even Calculator](https://www.aiboss88.com/en/calculators/subscription-vs-api).

## Subscription vs API: where is the break-even point?

Choose one of six subscription presets checked on **2026-12-26**, or enter a custom fee. The calculator pairs each preset with an example API route from the **2026-12-29** pricing snapshot. Change the route, turns per day, active days, token counts and cache hit rate to match your work.

| Subscription | Monthly reference (USD) | Example API row ID |
|---|---:|---|
| ChatGPT Plus | 20.00 | `gpt-6-2-sol` |
| ChatGPT Pro | 200.00 | `gpt-6-3-astra` |
| Claude Pro | 20.00 | `claude-sonnet-5-6` |
| Claude Max (5x) | 100.00 | `claude-opus-5-6` |
| Google AI Pro | 19.99 | `gemini-neon` |
| Cursor Pro | 20.00 | `claude-sonnet-5-6` |

For example, at the Sonnet rate used below, a turn with 2,000 uncached input and 500 output tokens costs $0.009. A $20 monthly fee falls between **2,222 turns ($19.998)** and **2,223 turns ($20.007)**. The first whole turn at or above the fee is turn 2,223. This compares spending only: the plan may have usage limits, different features or regional prices. A subscription does not imply API credits or access to the example model.

The separate `ai-subscriptions.json` on the site supplies plan presets. This repository's `llm-api-pricing.json` still contains only API rates. Source links marked “in JSON” go to the matching `officialPricingUrl` in the snapshot.

## Text rates

Standard on-demand rates unless the route says otherwise. Prices exclude taxes, tools, cache writes, storage, platform fees and special regional processing. A dash means no verified rate that can safely be applied here. It does not mean zero. Each source is the billing channel's own page or catalog, not a reseller estimate.

| Model | Channel | Input | Output | Cache read | Batch cut | Context / input limit | Source |
|---|---|---:|---:|---:|---:|---:|---|
| DeepSeek-V4.1-Flash-1214 | Official Direct (Peak) | 0.3 | 1.2 | 0.006 | — | 1,000,000 | [DeepSeek](https://api-docs.deepseek.com/quick_start/pricing/) |
| DeepSeek-V4.1-Flash-1214 | Official Direct (Off-Peak) | 0.15 | 0.6 | 0.003 | — | 1,000,000 | [DeepSeek](https://api-docs.deepseek.com/quick_start/pricing/) |
| DeepSeek-V4-Pro-0813 | Official Direct (Peak) | 1.32 | 3.96 | 0.044 | — | 1,000,000 | [DeepSeek](https://api-docs.deepseek.com/quick_start/pricing/) |
| DeepSeek-V4-Pro-0813 | Official Direct (Off-Peak) | 0.66 | 1.98 | 0.022 | — | 1,000,000 | [DeepSeek](https://api-docs.deepseek.com/quick_start/pricing/) |
| DeepSeek-V4.1-Flash-1214 | Cloudflare Workers AI | 0.3 | 1.2 | 0.006 | — | 1,048,576 | [DeepSeek](https://developers.cloudflare.com/workers-ai/platform/pricing/) |
| DeepSeek-V4.1-Flash-1214 | OpenRouter | 0.02 | 0.1 | 0.018 | — | 1,048,576 | [DeepSeek](https://openrouter.ai/api/v1/models) |
| GPT-6.3 Astra | API Standard (short) | 8 | 40 | 0.4 | 50% | 1,050,000 | [OpenAI in JSON](https://github.com/aiboss88/llm-api-pricing-2026/blob/main/llm-api-pricing.json#L131) |
| GPT-6.2 Sol | API Standard (short) | 2 | 10 | 0.1 | 50% | 1,050,000 | [OpenAI in JSON](https://github.com/aiboss88/llm-api-pricing-2026/blob/main/llm-api-pricing.json#L149) |
| Claude Opus 5.6 | Claude API | 4 | 20 | 0.2 | 50% | 1,000,000 | [Anthropic in JSON](https://github.com/aiboss88/llm-api-pricing-2026/blob/main/llm-api-pricing.json#L167) |
| Claude Sonnet 5.6 | Claude API | 2 | 10 | 0.1 | 50% | 1,000,000 | [Anthropic in JSON](https://github.com/aiboss88/llm-api-pricing-2026/blob/main/llm-api-pricing.json#L185) |
| Gemini Carbon | Gemini API Standard | 4 | 20 | 0.2 | 50% | 1,048,576 | [Google in JSON](https://github.com/aiboss88/llm-api-pricing-2026/blob/main/llm-api-pricing.json#L203) |
| Gemini Neon | Gemini API Standard | 3 | 15 | 0.15 | 50% | 1,048,576 | [Google in JSON](https://github.com/aiboss88/llm-api-pricing-2026/blob/main/llm-api-pricing.json#L221) |
| qwen3.7-max | Model Studio International (Singapore) | 2.5 | 7.5 | 0.25 | — | 1,000,000 | [Alibaba](https://www.alibabacloud.com/help/en/model-studio/qwen3-7-max) |
| GLM-5.4 | Z.AI international | 1.4 | 4.4 | 0.26 | — | 1,000,000 | [Zhipu GLM](https://docs.z.ai/guides/overview/pricing) |
| GLM-5.3 | Z.AI international | 1.4 | 4.4 | 0.26 | — | 1,000,000 | [Zhipu GLM](https://docs.z.ai/guides/overview/pricing) |
| GLM-5.3-Flash | Z.AI international | 0.15 | 0.5 | 0.03 | — | 1,000,000 | [Zhipu GLM](https://docs.z.ai/guides/overview/pricing) |
| GPT-6.1 Terra | API Standard (short) | 1 | 5 | 0.05 | 50% | 1,050,000 | [OpenAI in JSON](https://github.com/aiboss88/llm-api-pricing-2026/blob/main/llm-api-pricing.json#L311) |
| Claude Fable 5.2 | Claude API | 8 | 40 | 0.2 | 50% | 1,000,000 | [Anthropic in JSON](https://github.com/aiboss88/llm-api-pricing-2026/blob/main/llm-api-pricing.json#L329) |
| Gemini Helium | Gemini API Standard | 1.5 | 7.5 | 0.075 | 50% | 1,048,576 | [Google in JSON](https://github.com/aiboss88/llm-api-pricing-2026/blob/main/llm-api-pricing.json#L347) |
| qwen3.8-max | Model Studio International (Singapore) | 2 | 6 | 0.17 | — | 1,000,000 | [Alibaba in JSON](https://github.com/aiboss88/llm-api-pricing-2026/blob/main/llm-api-pricing.json#L365) |
| qwen4-max | Model Studio International (Singapore) | 1.5 | 4.5 | — | — | 1,000,000 | [Alibaba in JSON](https://github.com/aiboss88/llm-api-pricing-2026/blob/main/llm-api-pricing.json#L383) |
| Grok 4.7 | Global API (short, under 200K) | 2 | 6 | 0.5 | 20% | 500,000 | [xAI in JSON](https://github.com/aiboss88/llm-api-pricing-2026/blob/main/llm-api-pricing.json#L401) |
| Grok 4.7 | Global API (long, 200K+) | 4 | 12 | 1 | 20% | 500,000 | [xAI in JSON](https://github.com/aiboss88/llm-api-pricing-2026/blob/main/llm-api-pricing.json#L419) |

### Which row applies?

- **DeepSeek direct:** peak hours are 01:00–04:00 and 06:00–10:00 UTC, Monday to Friday except Chinese public holidays. Other times, including weekends and those holidays, use off-peak rates. Split usage by billing interval. deepseek-flash and deepseek-v4-pro are the direct model IDs. A schedule discount is not Batch.
- **Cloudflare and OpenRouter:** Cloudflare lists per-token charges before allowances. OpenRouter's [model listing](https://openrouter.ai/deepseek/deepseek-v4.1-flash-1214) and public catalog are route snapshots, not a guaranteed provider quote. Its separate batch route does not imply a common discount for reads, input and output. Do not transfer the direct schedule to either platform.
- **OpenAI:** use standard text prices through 272,000 input tokens. Above that, the entire request costs 2× for input and cache operations and 1.5× for output. The context window is not the price threshold. Exclude Fast and regional surcharges.
- **Claude:** five-minute cache writes cost 1.25× base input on these rows (and one-hour writes cost 2×, e.g. $10 / $16 on Claude Fable 5.2). Cache reads are 0.05× on Opus/Sonnet 5.6 and $0.20 (0.025×) on Claude Fable 5.2; verify access eligibility and regional pricing separately.
- **Gemini:** the paid, standard tier includes thinking tokens in billed output. These three models (Gemini Carbon, Gemini Neon, Gemini Helium) support implicit caching only. The window covers input and output together; output also has a separate ceiling. Google has announced a change to caching charges for January 2027. Recheck before projecting across that date.
- **Qwen:** Singapore International only; no regional mixing. Explicit cache reads, automatic hits and cache creation have different [rates](https://www.alibabacloud.com/help/en/model-studio/qwen3-7-max). For **qwen3.8-max**, eligible offline batch jobs receive 50% off only up to a **256K** per-request context limit; because the calculator does not enforce that cap, `batchDiscountPct` stays `null` (never auto-applied or stacked with cache discounts). For **qwen4-max**, unverified cache and batch fields stay `null` (`null != 0`, never treated as free). **GLM:** the international USD schedule applies; a storage promotion does not waive read charges.
- **xAI (Grok 4.7):** Global API standard rates with a 500,000-token context window and 20% eligible Batch discount. Prompts strictly under 200,000 tokens use the short row; prompts at or above 200,000 tokens reprice the entire request to the long row. US regional routing adds 10%.

## Two reproducible estimates

For 1,000 calls with 2,000 input and 500 output tokens each, total input is **2M**, not 2M plus cached tokens. With no hits or discounts, Claude Sonnet 5.6 costs `2 × $2 + 0.5 × $10 = $9`.

**Prompt caching.** Start with an empty five-minute cache. Each call has the same eligible 1,600-token prefix and a new 400-token suffix. Suppose one write and 999 hits are actually billed, with no expiry in between. The write costs 0.0016 × $2.50; the reads cost 1.5984 × $0.10. Add 0.4 × $2 for uncached suffixes and 0.5 × $10 for output. Total **$5.96384**, saving **$3.03616 (33.74%)**. Check the usage counters: repeated words alone do not prove a hit.

**Batch.** If the same work can run asynchronously on the eligible Claude Batch rate in the Sonnet row, use no caching in this comparison. Input costs 2 × $1 and output costs 0.5 × $5. Total **$4.50**, saving **$4.50 (50%)**. These are alternatives, not cumulative discounts.

## Read the file

Use the same unmodified [JSON](./llm-api-pricing.json) for the calculator and this table. No API key, package or live model request is needed. For monthly estimates, compute each day's tiers separately before summing. For a steady workload, multiply daily cost by 30 or 365.

| Field | Meaning |
|---|---|
| `schema`, `verifiedAt`, `currency`, `unit` | `aiboss88-llm-api-pricing/v1`, snapshot date, USD, `per_1m_tokens`. |
| `disclaimer`, `models` | Localized scope and an array of rate cards. |
| `id`, `provider`, `channel`, `modelName` | Unique row key, model family owner, billing route and display name. Do not join on display name alone. |
| `inputPer1M`, `outputPer1M` | Uncached input and billable output rates, respectively. |
| `cachedInputPer1M` | Price for a million read hits. A write is separate. |
| `batchDiscountPct` | Percentage points off eligible standard input and output, not a multiplier. Null disables the discount in this estimator. |
| `contextWindowTokens` | Published context window. A label of 1M is recorded as 1,000,000 unless the vendor gives an exact integer. Not a promise of that many output tokens. |
| `verifiedAt`, `officialPricingUrl`, `notes` | Row date, official source and scope in zh, en and ja. |

For uncached input U, cache reads H and output O in tokens, use `(U × inputPer1M + H × cachedInputPer1M + O × outputPer1M) / 1000000`. Exclude newly written tokens from U if priced separately. When H is positive and the read price is missing, stop and request a rate. Never substitute zero. To estimate eligible uncached Batch work, use H = 0 and multiply by `1 - batchDiscountPct / 100` only for a confirmed numeric discount. Never stack discounts by default.

## zh

2026-12-29 快照覆盖 7 大生态、23 条核验计费路由（含 xAI Grok 4.7 长短档、GPT-6.1 Terra、Claude Fable 5.2、Gemini Helium、qwen3.8-max 与 qwen4-max），按每百万文本令牌的美元价比较。先选渠道和计费时段，再区分普通输入、缓存读取和输出。严格遵循 `null != 0`（空值不是免费）；`qwen3.8-max` 256K 上限离线批量折扣不自动套用；缓存写入另算。上例中，同一批请求原价 9 美元，使用缓存约 5.96 美元，独立使用批处理为 4.50 美元。两种方案不能直接叠加。

[订阅与 API 成本临界点计算器](https://www.aiboss88.com/calculators/subscription-vs-api)可选六档月费或输入自定义金额。费用相近不代表功能和用量上限相同，订阅费也不等于 API 余额。

## ja

2026-12-29 時点の 7 エコシステム・23 経路（xAI Grok 4.7 短文/長文、GPT-6.1 Terra、Claude Fable 5.2、Gemini Helium、qwen3.8-max、qwen4-max を追加）のテキスト100万トークン当たり米ドル単価です。利用する経路と時間帯を選び、通常の入力、キャッシュの読み出し、出力を分けて計算します。`null != 0`（未確認は無料ではない）を厳守し、`qwen3.8-max` の 256K 上限バッチ割引は自動適用しません。上の例では通常料金が9ドル、キャッシュを使うと約5.96ドル、バッチだけなら4.50ドルです。未確認の値は無料を意味しません。

[月額プランと API の損益分岐点を計算する](https://www.aiboss88.com/ja/calculators/subscription-vs-api)。6 種類のプランから選ぶか、月額を直接入力できます。金額が同じでも利用枠や機能は異なります。月額料金がそのまま API の利用料に充当されるわけではありません。
