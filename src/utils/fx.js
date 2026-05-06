import { mockRates, FRANKFURTER_SUPPORTED } from '../data/currencies.js';

// Module-level cache so the entire app shares one rate cache
const rateCache = {};

// Last-known reasonable rates for major pairs the API normally supplies live.
// These are only used when Frankfurter is unreachable (e.g. CORS error,
// network failure, or upstream outage), so the demo never breaks for users.
const FALLBACK_MAJOR_RATES = {
  USD_ZAR: 18.42, GBP_ZAR: 23.21, EUR_ZAR: 19.95, AED_ZAR: 5.01, CNY_ZAR: 2.54,
  USD_GBP: 0.794, USD_EUR: 0.923, EUR_GBP: 0.860, EUR_USD: 1.083, GBP_USD: 1.260,
  USD_CAD: 1.371, USD_CNY: 7.245, USD_AUD: 1.535,
};

export function currencySymbol(c) {
  const map = { USD: '$', GBP: '£', EUR: '€', AED: 'د.إ', CNY: '¥', CAD: '$' };
  return map[c] || c + ' ';
}

export function formatRate(r) {
  if (r >= 1000) return r.toLocaleString('en', { maximumFractionDigits: 0 });
  if (r >= 100) return r.toFixed(2);
  if (r >= 10) return r.toFixed(3);
  return r.toFixed(4);
}

export function formatAmt(val, currency) {
  if (val >= 1000000) return (val / 1000000).toFixed(2) + 'M ' + currency;
  if (val >= 1000) return Math.round(val).toLocaleString() + ' ' + currency;
  return val.toFixed(2) + ' ' + currency;
}

/**
 * Fetch an FX rate using Frankfurter v2 API.
 * Falls through to hardcoded fallback rates if the API is unreachable,
 * so the UI never shows a "rate unavailable" error for major pairs.
 *
 * @returns {Promise<{rate: number|null, source: string|null}>}
 */
export async function fetchRate(from, to) {
  const key = `${from}_${to}`;
  if (rateCache[key]) {
    return { rate: rateCache[key].rate, source: rateCache[key].source };
  }

  // ── 1. Try live ECB rate via Frankfurter v2 ──
  if (FRANKFURTER_SUPPORTED.includes(from) && FRANKFURTER_SUPPORTED.includes(to)) {
    try {
      const url = `https://api.frankfurter.dev/v2/rates?base=${from}&quotes=${to}`;
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        const rate = data?.rates?.[to] ?? data?.[to];
        if (rate) {
          const result = { rate, source: 'ECB · Frankfurter' };
          rateCache[key] = result;
          return result;
        }
        console.warn(`[FX] Frankfurter response missing rate for ${key}:`, data);
      } else {
        console.warn(`[FX] Frankfurter returned ${res.status} for ${key}`);
      }
    } catch (e) {
      console.warn(`[FX] Frankfurter fetch failed for ${key}:`, e?.message || e);
    }
  }

  // ── 2. Hardcoded fallback for major pairs ──
  if (FALLBACK_MAJOR_RATES[key]) {
    const base = FALLBACK_MAJOR_RATES[key];
    const jitter = base * (1 + (Math.random() - 0.5) * 0.004);
    const decimals = base >= 100 ? 1 : base >= 10 ? 3 : 4;
    const rate = parseFloat(jitter.toFixed(decimals));
    const result = { rate, source: 'Cached estimate' };
    rateCache[key] = result;
    return result;
  }

  // ── 3. Calibrated mock for SADC/African pairs ──
  let base = mockRates[key];
  if (!base) {
    const fromUSD = mockRates[`USD_${from}`] ? 1 / mockRates[`USD_${from}`] : null;
    const toUSD = mockRates[`USD_${to}`];
    if (fromUSD && toUSD) base = toUSD * fromUSD;
  }
  if (base) {
    const jitter = base * (1 + (Math.random() - 0.5) * 0.004);
    const decimals = base >= 100 ? 1 : base >= 10 ? 3 : 4;
    const rate = parseFloat(jitter.toFixed(decimals));
    const result = { rate, source: 'Market estimate' };
    rateCache[key] = result;
    return result;
  }

  return { rate: null, source: null };
}
