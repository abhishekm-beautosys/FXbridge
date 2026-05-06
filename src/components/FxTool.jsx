import { useState, useMemo, useRef } from 'react';
import { fetchRate, currencySymbol, formatRate, formatAmt } from '../utils/fx.js';

const FROM_OPTIONS = [
  { code: 'USD', flag: '🇺🇸', name: 'US Dollar' },
  { code: 'GBP', flag: '🇬🇧', name: 'British Pound' },
  { code: 'EUR', flag: '🇪🇺', name: 'Euro' },
  { code: 'AED', flag: '🇦🇪', name: 'UAE Dirham' },
  { code: 'CNY', flag: '🇨🇳', name: 'Chinese Yuan' },
];

const SADC_OPTIONS = [
  { code: 'ZAR', flag: '🇿🇦', name: 'South African Rand' },
  { code: 'BWP', flag: '🇧🇼', name: 'Botswana Pula' },
  { code: 'ZMW', flag: '🇿🇲', name: 'Zambian Kwacha' },
  { code: 'MZN', flag: '🇲🇿', name: 'Mozambican Metical' },
  { code: 'NAD', flag: '🇳🇦', name: 'Namibian Dollar' },
  { code: 'SZL', flag: '🇸🇿', name: 'Swazi Lilangeni' },
  { code: 'MWK', flag: '🇲🇼', name: 'Malawian Kwacha' },
  { code: 'ZWL', flag: '🇿🇼', name: 'Zimbabwean Dollar' },
];

const OTHER_AFRICA = [
  { code: 'NGN', flag: '🇳🇬', name: 'Nigerian Naira' },
  { code: 'GHS', flag: '🇬🇭', name: 'Ghanaian Cedi' },
  { code: 'KES', flag: '🇰🇪', name: 'Kenyan Shilling' },
  { code: 'UGX', flag: '🇺🇬', name: 'Ugandan Shilling' },
];

function getApiNoteFor(to) {
  if (to === 'ZAR') return { text: 'Live ECB', bg: 'rgba(0,102,255,0.12)', color: '#0055cc' };
  if (['BWP', 'ZMW', 'MZN', 'NAD', 'SZL', 'MWK', 'ZWL'].includes(to)) {
    return { text: 'SADC estimate', bg: 'rgba(0,184,132,0.12)', color: '#00946a' };
  }
  return { text: 'Market estimate', bg: 'rgba(217,119,6,0.1)', color: '#d97706' };
}

export default function FxTool() {
  const [amount, setAmount] = useState(50000);
  const [from, setFrom] = useState('USD');
  const [to, setTo] = useState('ZAR');
  const [volume, setVolume] = useState(250000);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);
  const resultsRef = useRef(null);

  const apiNote = useMemo(() => getApiNoteFor(to), [to]);

  async function handleQuote() {
    if (!amount || amount < 100) return;
    setLoading(true);
    setError(null);

    const { rate, source } = await fetchRate(from, to);

    setLoading(false);

    if (!rate) {
      setError('Rate unavailable — try again');
      return;
    }

    // Volume reward
    let reward = 0;
    if (volume >= 1000000) reward = 0.007;
    else if (volume >= 500000) reward = 0.005;
    else if (volume >= 250000) reward = 0.003;
    const effectiveMarkup = Math.max(0.018, 0.025 - reward);

    const compRate = rate * (1 - 0.10);
    const cfxRate = rate * (1 - effectiveMarkup);
    const compReceived = amount * compRate;
    const cfxReceived = amount * cfxRate;
    const compFeeUSD = amount * 0.10;
    const cfxFeeUSD = amount * effectiveMarkup;
    const savingsInTo = cfxReceived - compReceived;
    const savingsPct = ((savingsInTo / compReceived) * 100).toFixed(1);
    const annualSavings = savingsInTo * (volume / amount);

    setResults({
      rate, source, compRate, cfxRate, compReceived, cfxReceived,
      compFeeUSD, cfxFeeUSD, savingsInTo, savingsPct, annualSavings,
      reward, effectiveMarkup,
    });

    setTimeout(() => {
      resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 50);
  }

  const sym = currencySymbol(from);

  return (
    <section id="fx-tool">
      <div className="container">
        <div className="section-label">FX Pricing Tool</div>
        <h2>Get your live quote</h2>
        <p className="section-sub">
          Real rates from the ECB via Frankfurter API for ZAR and major pairs. Realistic market rates for all other SADC corridors.
        </p>

        <div className="api-banner">
          <span className="api-banner-dot" />
          <span>
            <strong>ZAR live via ECB</strong> — South African Rand rates are pulled from the European Central Bank in real time via Frankfurter API (free, no key required).
          </span>
          <span className="api-tag live">ZAR — Live ECB</span>
          <span className="api-tag mock">BWP / ZMW / MZN / NAD — Market estimate</span>
        </div>

        <div className="tool-card">
          <div className="tool-header">
            <div className="tool-title">Quote Generator</div>
            <div className="live-badge"><span className="live-badge-dot" />ZAR rates live</div>
          </div>
          <div className="tool-body">
            {results && (
              <div className="rate-display">
                <span>Live rate:</span>
                <span className="rate-val">{formatRate(results.rate)}</span>
                <span>{from}/{to}</span>
                <span className="rate-source-badge">
                  {results.source === 'ECB · Frankfurter'
                    ? <span className="api-tag live">Live ECB</span>
                    : <span className="api-tag mock">Market estimate</span>}
                </span>
              </div>
            )}

            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">Amount (sending currency)</label>
                <div className="input-wrap">
                  <span className="input-prefix">{sym}</span>
                  <input
                    className="form-input has-prefix"
                    type="number"
                    value={amount}
                    min={100}
                    max={10000000}
                    onChange={(e) => setAmount(parseFloat(e.target.value) || 0)}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">From currency</label>
                <select className="form-select" value={from} onChange={(e) => setFrom(e.target.value)}>
                  {FROM_OPTIONS.map(o => (
                    <option key={o.code} value={o.code}>{o.flag} {o.code} – {o.name}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">
                  To currency
                  <span style={{ fontSize: 11, fontWeight: 600, padding: '2px 8px', borderRadius: 50, background: apiNote.bg, color: apiNote.color }}>
                    {apiNote.text}
                  </span>
                </label>
                <select className="form-select" value={to} onChange={(e) => setTo(e.target.value)}>
                  <optgroup label="🌍 Southern Africa — Priority Corridors">
                    {SADC_OPTIONS.map(o => (
                      <option key={o.code} value={o.code}>{o.flag} {o.code} – {o.name}</option>
                    ))}
                  </optgroup>
                  <optgroup label="🌍 West & East Africa">
                    {OTHER_AFRICA.map(o => (
                      <option key={o.code} value={o.code}>{o.flag} {o.code} – {o.name}</option>
                    ))}
                  </optgroup>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Monthly volume (USD equivalent)</label>
                <div className="volume-display">${parseInt(volume).toLocaleString()}</div>
                <input
                  type="range"
                  min={10000}
                  max={5000000}
                  step={10000}
                  value={volume}
                  onChange={(e) => setVolume(parseInt(e.target.value))}
                />
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--ink-faint)', marginTop: 8 }}>
                  <span>$10K</span><span>$5M</span>
                </div>
              </div>
            </div>

            <button className="quote-btn" onClick={handleQuote} disabled={loading}>
              {loading
                ? (<><div className="spinner" /><span>Fetching live rate…</span></>)
                : (<><span>{results ? 'Recalculate' : 'Calculate Savings'}</span><span>→</span></>)}
            </button>
            {error && <div style={{ marginTop: 14, color: 'var(--danger)', fontSize: 14 }}>{error}</div>}

            {results && (
              <div ref={resultsRef}>
                <div className="results-grid">
                  <div className="result-card competitor">
                    <div className="result-label">Traditional FX</div>
                    <div className="result-name competitor">Banks & Operators</div>
                    <div className="result-rate">Rate: 1 {from} = {formatRate(results.compRate)} {to}</div>
                    <div className="result-amount">{formatAmt(results.compReceived, to)}</div>
                    <div className="result-fee">
                      Fee: <span>{sym}{Math.round(results.compFeeUSD).toLocaleString()}</span> (10% all-in)
                    </div>
                  </div>
                  <div className="result-card fxbridge">
                    <div className="result-label">FXBridge</div>
                    <div className="result-name fxbridge">FXBridge Platform</div>
                    <div className="result-rate">Rate: 1 {from} = {formatRate(results.cfxRate)} {to}</div>
                    <div className="result-amount">{formatAmt(results.cfxReceived, to)}</div>
                    <div className="result-fee">
                      Fee: <span className="good">{sym}{Math.round(results.cfxFeeUSD).toLocaleString()}</span> (2.5% flat)
                    </div>
                  </div>
                </div>

                <div className="savings-banner">
                  <div>
                    <div className="savings-label">You save on this transaction</div>
                    <div className="savings-amount">{formatAmt(results.savingsInTo, to)}</div>
                    <div className="savings-note">
                      {results.reward > 0
                        ? `Volume reward applied −${(results.reward * 100).toFixed(1)}% · Effective fee: ${(results.effectiveMarkup * 100).toFixed(1)}% · Source: ${results.source}`
                        : `Live rate · Standard 2.5% pricing · Source: ${results.source}`}
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div className="savings-pct">{results.savingsPct}% cheaper</div>
                    <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.3)', marginTop: 4 }}>cheaper than traditional</div>
                    <div style={{ marginTop: 16 }}>
                      <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)' }}>Annualised at your volume</div>
                      <div style={{ fontSize: 22, fontWeight: 700, color: 'var(--accent)', letterSpacing: '-0.025em' }}>
                        {sym}{Math.round(results.annualSavings).toLocaleString()}/yr
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
