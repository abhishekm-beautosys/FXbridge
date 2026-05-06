import { mockRates, FRANKFURTER_SUPPORTED } from '../data/currencies.js';

// Module-level cache so the entire app shares one rate cache
const rateCache = {};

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
 * Fetch an FX rate, preferring live ECB data via Frankfurter.
 * Falls back to calibrated mock rates (with small jitter) for SADC pairs.
 *
 * @returns {Promise<{rate: number|null, source: string|null}>}
 */
export async function fetchRate(from, to) {
  const key = `${from}_${to}`;
  if (rateCache[key]) {
    return { rate: rateCache[key].rate, source: rateCache[key].source };
  }

  // Live ECB rate via Frankfurter (free, no API key)
  if (FRANKFURTER_SUPPORTED.includes(from) && FRANKFURTER_SUPPORTED.includes(to)) {
    try {
      const res = await fetch(`https://api.frankfurter.app/latest?from=${from}&to=${to}`);
      if (res.ok) {
        const data = await res.json();
        const rate = data.rates?.[to];
        if (rate) {
          const result = { rate, source: 'ECB · Frankfurter' };
          rateCache[key] = result;
          return result;
        }
      }
    } catch (e) {
      // Network/CORS fallthrough — drop to mock rates below
    }
  }

  // Calibrated mock with small ±0.2% jitter
  let base = mockRates[key];
  if (!base) {
    // Try cross-rating through USD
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
