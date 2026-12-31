# LLM API pricing 2026: what will one workload cost?

**2026-12-29 data | 23 routes | 18 model names | 7 ecosystems | USD per million text tokens**

Estimate the same input and output on each billing route, offline. The two commands below read the same [pricing snapshot](./data/llm-api-pricing.json). Neither installs packages, calls a model nor sends your usage anywhere. For a visual comparison, use the [interactive LLM API cost calculator](https://www.aiboss88.com/en/calculators/llm-api-cost).

## Quick start

From the repository root, run either command with Python 3.9+ or Node.js 18+:

```sh
python scripts/estimate_cost.py
node scripts/estimate-cost.mjs
```

With no arguments, both sort **6 million input tokens and 3 million output tokens** by total workload cost in USD. There is no implicit daily or monthly multiplier. The first row is not a recommendation: check the billing region, peak hours and context tier before choosing a route.

Compare cache reads with batch processing:

```sh
python scripts/estimate_cost.py --input-m 6 --output-m 3 --cache-hit 0.7 --ecosystem DeepSeek --json
node scripts/estimate-cost.mjs --input-m 6 --output-m 3 --cache-hit 0.7 --ecosystem DeepSeek --json
node scripts/estimate-cost.mjs --cache-hit 0.7 --batch --json
```

| Flag | Default | Meaning |
| --- | --- | --- |
| `--input-m` | 6 | Total input in millions, including hits |
| `--output-m` | 3 | Total output in millions |
| `--cache-hit` | 0 | Fraction of input billed as cached reads, from 0 to 1 |
| `--batch` | off | Prefer a verified batch rate; otherwise keep the ordinary cache calculation |
| `--ecosystem` | all | One exact provider, case insensitive; quote names with spaces |
| `--json` | off | Emit an array of route IDs, providers, applied modes and USD strings |

Use a space before each value. Enter plain nonnegative numbers with at most nine integer and six fractional digits. Invalid values and unknown providers exit with code 2. Both scripts resolve the data relative to their own location. Costs sort by unrounded amount, then ASCII route ID. Display uses six decimals, rounded half up. A tiny amount displayed as zero is not a free offer.

## Check the arithmetic

For input I and output O in millions, ordinary cost is `I * inputPer1M + O * outputPer1M`. For hit ratio h, split the input into misses and reads. Charge output once. If the cached rate is null, bill reads at the ordinary input price.

With `deepseek-v4-1-flash-1214-direct-peak`, the default costs **$5.400000**. At a 70% hit rate the same workload costs `1.8 * 0.3 + 4.2 * 0.006 + 3 * 1.2 = 4.165200` USD. Asking for batch keeps that result because this route has no verified percentage.

When a verified batch percentage is strictly between 0 and 100, batch mode instead multiplies **ordinary** input plus output by `1 - batchDiscountPct / 100`. It does not stack the cache reduction or pick the cheaper of two methods. For `gpt-6-3-astra`, the default falls from $168.000000 to $84.000000 with batch, even with a hit ratio supplied. A null discount never grants free processing.

### Budgeting for an agent loop

Suppose 100 tasks each run four model calls. Every call sends 12,000 input tokens and returns 300 output tokens. If the first call per task misses and the next three reuse the entire prefix, the upper bound on the hit share is 0.75. Compare it with a cold run; real tool output may change the prefix. The CLI does not read traces.

```sh
python scripts/estimate_cost.py --input-m 4.8 --output-m 0.12 --cache-hit 0.75 --ecosystem DeepSeek --json
```

For `deepseek-v4-1-flash-1214-direct-peak`, the estimated read scenario is $0.525600. Check measured hits before using it as a spending limit; storage, writes and retries are separate.

## Reading the snapshot

| Field | How to interpret it |
| --- | --- |
| `schema`, `verifiedAt`, `currency`, `unit` | `aiboss88-llm-api-pricing/v1`, snapshot date, USD, `per_1m_tokens` |
| `disclaimer`, `models` | Three-language caveats and the array of independently priced routes |
| `id`, `provider`, `channel`, `modelName` | Key by route ID, not name. Direct peak, off-peak, gateway and long-context rates can differ. |
| `inputPer1M`, `outputPer1M`, `cachedInputPer1M` | Normal input, generated output and verified cache-read price; null means unconfirmed, not zero |
| `batchDiscountPct`, `contextWindowTokens` | Standalone discount in percentage points or null; context window per request, not the workload total |
| `verifiedAt`, `officialPricingUrl`, `notes` | Per-route date, primary billing source and scope in zh, en and ja |

Provider labels: `DeepSeek`, `OpenAI`, `Anthropic`, `Google`, `Alibaba`, `Zhipu GLM`, `xAI`. Apply time and tier rules per request, then sum compatible groups. The scripts do not infer the request mix, availability or regional eligibility. Cache writes, storage, tool calls, taxes and other fees are outside this calculation. Review the row notes and vendor terms before committing a budget.

[Local model memory calculator](https://www.aiboss88.com/en/calculators/local-llm-vram) · [Subscription or API?](https://www.aiboss88.com/en/calculators/subscription-vs-api) · [Snapshot history](./CHANGELOG.md)

## zh

按计费路由比较同一批请求。默认输入 600 万、输出 300 万个文本令牌。命中率 0.7 表示七成输入按缓存读取核算；有明确批量折扣时，批处理只按原价打折。未确认折扣的路由仍按普通或缓存价格估算。先分时段和上下文档，再合计[用量成本](https://www.aiboss88.com/calculators/llm-api-cost)。

## ja

入力600万トークン、出力300万トークンを同じ条件で比較します。入力のうちキャッシュから読み出す割合を指定できます。バッチ割引を確認できた場合は通常料金から割り引き、キャッシュ割引と併用しません。料金が不明でも無料とはみなしません。[計算例を調整する](https://www.aiboss88.com/ja/calculators/llm-api-cost)。

## License

MIT. See [LICENSE](https://github.com/aiboss88/llm-api-pricing-2026/blob/main/LICENSE). Provider names and pricing terms belong to their respective owners. This is a dated reference, not a billing guarantee.
