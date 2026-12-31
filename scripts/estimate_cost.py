"""Compare text-token routes offline. Python 3.9+; no network requests."""
import argparse
import json
import re
from decimal import Decimal, ROUND_HALF_UP, getcontext
from pathlib import Path

DATA = Path(__file__).resolve().parents[1] / "data" / "llm-api-pricing.json"
getcontext().prec = 60


def rate(value):
    # The input grammar is shared with the Node CLI. Do not silently clamp.
    if not re.fullmatch(r"[0-9]{1,9}(?:\.[0-9]{1,6})?", value):
        raise argparse.ArgumentTypeError("expected a nonnegative decimal (9+6 digits max)")
    return Decimal(value)


def estimate(row, inputs, outputs, hit, batch):
    base = inputs * row["inputPer1M"] + outputs * row["outputPer1M"]
    pct = row["batchDiscountPct"]
    cached = row["cachedInputPer1M"]
    if batch and pct is not None and 0 < pct < 100:
        return base * (1 - pct / Decimal(100)), "batch"
    if hit and cached is not None:
        return base + inputs * hit * (cached - row["inputPer1M"]), "cache"
    return base, "standard"


def main():
    parser = argparse.ArgumentParser(description=__doc__, allow_abbrev=False)
    parser.add_argument("--input-m", type=rate, default=Decimal(6), help="million input tokens")
    parser.add_argument("--output-m", type=rate, default=Decimal(3), help="million output tokens")
    parser.add_argument("--cache-hit", type=rate, default=Decimal(0), help="input hit fraction, 0 to 1")
    parser.add_argument("--batch", action="store_true", help="prefer verified batch discounts")
    parser.add_argument("--ecosystem", help="exact provider name, case insensitive")
    parser.add_argument("--json", action="store_true", help="emit a JSON array")
    args = parser.parse_args()
    if args.cache_hit > 1:
        parser.error("--cache-hit must be between 0 and 1")
    data = json.loads(DATA.read_text(encoding="utf-8"), parse_float=Decimal)
    rows = []
    for row in data["models"]:
        if args.ecosystem is not None and row["provider"].lower() != args.ecosystem.lower():
            continue
        amount, mode = estimate(row, args.input_m, args.output_m, args.cache_hit, args.batch)
        rows.append((amount, row["id"], row["provider"], mode))
    if not rows:
        parser.error("unknown ecosystem: use a provider name from the data")
    results = [
        dict(id=key, provider=provider, mode=mode,
             usd=format(cost.quantize(Decimal("0.000001"), rounding=ROUND_HALF_UP), "f"))
        for cost, key, provider, mode in sorted(rows)
    ]
    if args.json:
        print(json.dumps(results, separators=(",", ":")))
    else:
        print("USD (workload)  Mode      Ecosystem    Route")
        for r in results:
            print(f"{r['usd']:>14}  {r['mode']:<8}  {r['provider']:<11}  {r['id']}")


if __name__ == "__main__":
    main()
