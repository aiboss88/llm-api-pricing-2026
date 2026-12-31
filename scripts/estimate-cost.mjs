// Node.js 18+; offline. Keep decimal arithmetic exact through the final rounding.
import { readFileSync } from 'node:fs';

const file = new URL('../data/llm-api-pricing.json', import.meta.url);
const scale = 1_000_000n;

function units(value) {
  const [whole, part = ''] = String(value).split('.');
  if (!/^[0-9]{1,9}(?:\.[0-9]{1,6})?$/.test(String(value))) {
    throw new Error('expected a nonnegative decimal (9+6 digits max)');
  }
  return BigInt(whole) * scale + BigInt(part.padEnd(6, '0'));
}

function parse(args) {
  const options = { 'input-m': '6', 'output-m': '3', 'cache-hit': '0' };
  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === '--json' || arg === '--batch') {
      options[arg.slice(2)] = true;
    } else if (['--input-m', '--output-m', '--cache-hit', '--ecosystem'].includes(arg)) {
      const value = args[++i];
      if (value === undefined || value.startsWith('--')) throw new Error('missing value for ' + arg);
      options[arg.slice(2)] = value;
    } else {
      throw new Error('unexpected argument');
    }
  }
  const hit = units(options['cache-hit']);
  if (hit > scale) throw new Error('--cache-hit must be between 0 and 1');
  return { input: units(options['input-m']), output: units(options['output-m']),
    hit, batch: options.batch, filter: options.ecosystem?.toLowerCase(), json: options.json };
}

function estimate(row, { input, output, hit, batch }) {
  const rate = units(row.inputPer1M);
  const base = input * rate + output * units(row.outputPer1M);
  const pct = row.batchDiscountPct;
  // All routes share a denominator of scale^3 * 100, including cache fallback.
  if (batch && typeof pct === 'number' && pct > 0 && pct < 100) {
    return [base * (100n * scale - units(pct)), 'batch'];
  }
  if (hit > 0n && row.cachedInputPer1M !== null) {
    const delta = input * hit * (units(row.cachedInputPer1M) - rate);
    return [(base * scale + delta) * 100n, 'cache'];
  }
  return [base * scale * 100n, 'standard'];
}

function dollars(amount) {
  const divisor = scale * scale * 100n;
  const micros = (amount + divisor / 2n) / divisor;
  return String(micros / scale) + '.' + String(micros % scale).padStart(6, '0');
}

function main() {
  const opts = parse(process.argv.slice(2));
  const { models } = JSON.parse(readFileSync(file, 'utf8'));
  const rows = [];
  for (const row of models) {
    if (opts.filter !== undefined && row.provider.toLowerCase() !== opts.filter) continue;
    const [amount, mode] = estimate(row, opts);
    rows.push({ amount, id: row.id, provider: row.provider, mode });
  }
  if (!rows.length) throw new Error('unknown ecosystem: use a provider name from the data');
  rows.sort((a, b) => a.amount < b.amount ? -1 : a.amount > b.amount ? 1 :
    a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
  if (opts.json) {
    console.log(JSON.stringify(rows.map(({ id, provider, mode, amount }) =>
      ({ id, provider, mode, usd: dollars(amount) }))));
  } else {
    console.log('USD (workload)  Mode      Ecosystem    Route');
    for (const r of rows) {
      console.log([dollars(r.amount).padStart(14), r.mode.padEnd(8),
        r.provider.padEnd(11), r.id].join('  '));
    }
  }
}

try {
  main();
} catch (err) {
  console.error('Error: ' + err.message);
  process.exitCode = 2;
}
