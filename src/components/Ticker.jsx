import { useEffect, useState } from 'react';
import { mockRates } from '../data/currencies.js';

const PAIRS = [
  { f: 'USD', t: 'ZAR', live: true },
  { f: 'USD', t: 'BWP' },
  { f: 'GBP', t: 'ZAR', live: true },
  { f: 'USD', t: 'ZMW' },
  { f: 'EUR', t: 'ZAR', live: true },
  { f: 'USD', t: 'MZN' },
  { f: 'USD', t: 'NAD' },
  { f: 'GBP', t: 'BWP' },
  { f: 'AED', t: 'ZAR' },
  { f: 'USD', t: 'NGN' },
];

export default function Ticker() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      let zarRates = {};
      try {
        const res = await fetch('https://api.frankfurter.dev/v1/latest?base=USD&symbols=ZAR,GBP,EUR,CNY');
        if (res.ok) {
          const data = await res.json();
          zarRates = data.rates || {};
        }
      } catch (e) {
        console.warn('[Ticker] Frankfurter fetch failed, using mock rates:', e?.message || e);
      }

      const built = PAIRS.map(({ f, t, live }) => {
        let rate = null;
        let isLive = false;
        if (live && f === 'USD' && zarRates['ZAR']) {
          rate = zarRates['ZAR'];
          isLive = true;
        } else if (live && f === 'GBP' && zarRates['ZAR'] && zarRates['GBP']) {
          rate = zarRates['ZAR'] / zarRates['GBP'];
          isLive = true;
        } else if (live && f === 'EUR' && zarRates['ZAR'] && zarRates['EUR']) {
          rate = zarRates['ZAR'] / zarRates['EUR'];
          isLive = true;
        }
        if (!rate) {
          const base = mockRates[`${f}_${t}`];
          rate = base ? base * (1 + (Math.random() - 0.5) * 0.003) : null;
        }
        if (!rate) return null;
        const display = rate >= 1000
          ? Math.round(rate).toLocaleString()
          : parseFloat(rate.toFixed(2));
        const change = ((Math.random() - 0.45) * 0.6).toFixed(2);
        const positive = parseFloat(change) > 0;
        return {
          pair: `${f}/${t}`,
          rate: display,
          change: (positive ? '+' : '') + change + '%',
          color: positive ? '#00b884' : '#ff6b6b',
          isLive,
        };
      }).filter(Boolean);

      if (!cancelled) setItems(built);
    })();
    return () => { cancelled = true; };
  }, []);

  // Duplicate the array to make the marquee loop seamless
  const looped = items.concat(items);

  return (
    <div className="ticker-wrap">
      <div className="ticker-track">
        {looped.map((it, i) => (
          <div key={i} className="ticker-item">
            <span>{it.pair}</span>
            <span className="ticker-rate">{it.rate}</span>
            <span style={{ color: it.color, fontSize: 11 }}>{it.change}</span>
            {it.isLive && <span className="ticker-src">ECB</span>}
            <span className="ticker-sep">|</span>
          </div>
        ))}
      </div>
    </div>
  );
}
