# Changelog

Versions below describe dataset revisions. They do not imply that a tag or GitHub release already exists.

## v2026.12.2 - 2026-12-31

- Refresh the 2026-12-29 snapshot: 18 model names, 23 billing routes and 7 ecosystems. All 16 previous route IDs remain. The schema is unchanged.
- Add `gpt-6-1-terra`, `claude-fable-5-2`, `gemini-helium`, `qwen3-8-max-intl`, `qwen4-max-intl`, `grok-4-7-short`, `grok-4-7-long`. The last two rows price different context tiers, not two separate models.
- Add a byte-identical copy of the site data at [data/llm-api-pricing.json](./data/llm-api-pricing.json). Preserve the root download for existing consumers.
- Add offline Python and Node.js estimators. Batch takes precedence only for a documented discount. Missing cache prices fall back to standard input.

## v2026.12.1 - 2026-12-25

- Initial reference snapshot: 16 billing routes for 12 model names across 6 ecosystems, with vendor references and multilingual notes.
