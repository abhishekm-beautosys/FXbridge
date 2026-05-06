import { useState, useMemo } from 'react';
import { currencyFlags, spreadData } from '../data/currencies.js';

const INBOUND_CURRENCIES = [
  { code: 'USD', flag: '🇺🇸', name: 'US Dollar', status: 'live' },
  { code: 'GBP', flag: '🇬🇧', name: 'British Pound', status: 'live' },
  { code: 'EUR', flag: '🇪🇺', name: 'Euro', status: 'live' },
  { code: 'AED', flag: '🇦🇪', name: 'UAE Dirham', status: 'live' },
  { code: 'CNY', flag: '🇨🇳', name: 'Chinese Yuan', status: 'live' },
  { code: 'CAD', flag: '🇨🇦', name: 'Canadian Dollar', status: 'soon' },
];

const SADC_OUTBOUND = [
  { code: 'ZAR', flag: '🇿🇦', name: 'South African Rand', badge: 'Live ECB Rate', cls: 'badge-live-api' },
  { code: 'BWP', flag: '🇧🇼', name: 'Botswana Pula', badge: 'Live · Priority' },
  { code: 'ZMW', flag: '🇿🇲', name: 'Zambian Kwacha', badge: 'Live · Priority' },
  { code: 'MZN', flag: '🇲🇿', name: 'Mozambican Metical', badge: 'Live · Priority' },
  { code: 'NAD', flag: '🇳🇦', name: 'Namibian Dollar', badge: 'Live · Priority' },
  { code: 'SZL', flag: '🇸🇿', name: 'Swazi Lilangeni', badge: 'Live' },
];

const OTHER_AFRICA_OUTBOUND = [
  { code: 'NGN', flag: '🇳🇬', name: 'Nigerian Naira', badge: 'Live' },
  { code: 'KES', flag: '🇰🇪', name: 'Kenyan Shilling', badge: 'Live' },
  { code: 'GHS', flag: '🇬🇭', name: 'Ghanaian Cedi', badge: 'Coming Soon', cls: 'badge-soon' },
];

function CurrencyButton({ item, selected, disabled, onClick }) {
  const cls = ['currency-btn'];
  if (selected) cls.push('selected');
  if (disabled) cls.push('dimmed');
  return (
    <button className={cls.join(' ')} onClick={onClick} disabled={disabled}>
      <span className="currency-flag">{item.flag}</span>
      <span className="currency-code">{item.code}</span>
      <span className="currency-name">{item.name}</span>
      <span className={`currency-badge ${item.cls || (item.status === 'soon' ? 'badge-soon' : 'badge-live')}`}>
        {item.badge || (item.status === 'soon' ? 'Coming Soon' : 'Live')}
      </span>
    </button>
  );
}

export default function Liquidity() {
  const [step, setStep] = useState(1);
  const [maxStep, setMaxStep] = useState(1);
  const [inbound, setInbound] = useState(null);
  const [outbound, setOutbound] = useState(null);
  const [liqVolume, setLiqVolume] = useState(100000);

  function selectInbound(code, isDisabled) {
    if (isDisabled) return;
    setInbound(code);
  }
  function selectOutbound(code) {
    setOutbound(code);
  }
  function goToStep(n) {
    if (n <= maxStep) setStep(n);
  }
  function nextStep(n) {
    setStep(n);
    setMaxStep((m) => Math.max(m, n));
  }

  // Live calculations for step 3
  const corridorMetrics = useMemo(() => {
    const out = outbound || 'ZAR';
    const data = spreadData[out] || { spread: 2.5, label: '' };
    const v = liqVolume;
    let fee = 0.025;
    if (v >= 1000000) fee = 0.018;
    else if (v >= 500000) fee = 0.020;
    else if (v >= 250000) fee = 0.022;
    const savings = v * (0.10 - fee);
    return {
      spread: data.spread,
      label: data.label,
      fee: (fee * 100).toFixed(1),
      savings: Math.round(savings),
      annual: Math.round(savings * 12),
    };
  }, [outbound, liqVolume]);

  const corridorDisplay =
    `${currencyFlags[inbound] || ''} → ${currencyFlags[outbound] || ''}`;
  const corridorText = `${inbound || ''} → ${outbound || ''}`;
  const corridorApiNote = outbound === 'ZAR'
    ? `${outbound} rate sourced live from ECB via Frankfurter API`
    : outbound
      ? `${outbound} rate based on calibrated market data (${spreadData[outbound]?.label || ''})`
      : '';

  const tabClass = (n) => {
    const c = ['step-tab'];
    if (n === step) c.push('active');
    else if (n < step) c.push('completed');
    return c.join(' ');
  };

  return (
    <section id="liquidity">
      <div className="container">
        <div className="section-label">Liquidity Mapping</div>
        <h2>Map your corridors</h2>
        <p className="section-sub">
          See live status, spreads, and savings — with Southern Africa as our priority region.
        </p>

        <div className="sadc-banner">
          <div className="sadc-flags">🇿🇦🇧🇼🇿🇲🇲🇿🇳🇦</div>
          <div className="sadc-text">
            <strong>SADC Priority Region</strong>
            <p>South Africa, Botswana, Zambia, Mozambique & Namibia — our deepest liquidity and tightest spreads.</p>
          </div>
          <div style={{ marginLeft: 'auto' }}>
            <span className="api-tag live">ZAR — Live ECB rate</span>
          </div>
        </div>

        <div className="stepper">
          <div className="stepper-header">
            <div className={tabClass(1)} onClick={() => goToStep(1)}>
              <span className="step-tab-num">1</span><span>Inbound</span>
            </div>
            <div className={tabClass(2)} onClick={() => goToStep(2)}>
              <span className="step-tab-num">2</span><span>Outbound</span>
            </div>
            <div className={tabClass(3)} onClick={() => goToStep(3)}>
              <span className="step-tab-num">3</span><span>Results</span>
            </div>
          </div>

          <div className="stepper-body">
            {/* STEP 1 */}
            {step === 1 && (
              <div className="step-panel active">
                <div className="step-question">Where is money coming in from?</div>
                <div className="step-hint">Select the hard currency you receive from clients or international partners.</div>
                <div className="currency-grid">
                  {INBOUND_CURRENCIES.map((c) => (
                    <CurrencyButton
                      key={c.code}
                      item={c}
                      selected={inbound === c.code}
                      disabled={c.status === 'soon'}
                      onClick={() => selectInbound(c.code, c.status === 'soon')}
                    />
                  ))}
                </div>
                <div className="stepper-actions">
                  <button className="btn btn-primary" onClick={() => nextStep(2)} disabled={!inbound}>
                    Next: Select outbound →
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2 */}
            {step === 2 && (
              <div className="step-panel active">
                <div className="step-question">Where is money going out to?</div>
                <div className="step-hint">Select the local currency your recipients need — Southern African corridors are our priority.</div>

                <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--accent-deep)', marginBottom: 12 }}>
                  🌍 Southern Africa — Priority
                </div>
                <div className="currency-grid" style={{ marginBottom: 24 }}>
                  {SADC_OUTBOUND.map((c) => (
                    <CurrencyButton
                      key={c.code}
                      item={c}
                      selected={outbound === c.code}
                      onClick={() => selectOutbound(c.code)}
                    />
                  ))}
                </div>

                <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--ink-faint)', marginBottom: 12 }}>
                  Other Africa
                </div>
                <div className="currency-grid">
                  {OTHER_AFRICA_OUTBOUND.map((c) => (
                    <CurrencyButton
                      key={c.code}
                      item={c}
                      selected={outbound === c.code}
                      disabled={c.cls === 'badge-soon'}
                      onClick={() => c.cls !== 'badge-soon' && selectOutbound(c.code)}
                    />
                  ))}
                </div>

                <div className="stepper-actions">
                  <button className="btn btn-ghost" onClick={() => setStep(1)}>← Back</button>
                  <button className="btn btn-primary" onClick={() => nextStep(3)} disabled={!outbound}>
                    View corridor results →
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3 */}
            {step === 3 && (
              <div className="step-panel active">
                <div className="step-question">Your corridor analysis</div>
                <div className="step-hint">Live spread data and savings estimate for your selected corridor.</div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 16, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', padding: '14px 18px', marginBottom: 24, flexWrap: 'wrap' }}>
                  <span style={{ fontSize: 24 }}>{corridorDisplay}</span>
                  <div>
                    <div style={{ fontWeight: 700, letterSpacing: '-0.015em' }}>{corridorText}</div>
                    <div style={{ fontSize: 13, color: 'var(--ink-muted)' }}>{corridorApiNote}</div>
                  </div>
                  <div style={{ marginLeft: 'auto' }}>
                    <div className="corridor-status status-live">Live</div>
                  </div>
                </div>

                <div className="form-group" style={{ marginBottom: 24 }}>
                  <label className="form-label">Monthly send volume (USD equivalent)</label>
                  <div className="volume-display">${liqVolume.toLocaleString()}</div>
                  <input
                    type="range"
                    min={10000}
                    max={5000000}
                    step={10000}
                    value={liqVolume}
                    onChange={(e) => setLiqVolume(parseInt(e.target.value))}
                  />
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--ink-faint)', marginTop: 8 }}>
                    <span>$10K</span><span>$5M</span>
                  </div>
                </div>

                <div className="corridor-results">
                  <div className="corridor-card">
                    <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--ink-faint)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 16 }}>
                      Corridor breakdown
                    </div>
                    <div className="corridor-metric">
                      <div className="corridor-metric-label">Spread reduction</div>
                      <div className="corridor-metric-val">{corridorMetrics.spread}%</div>
                    </div>
                    <div className="corridor-metric" style={{ marginTop: 16 }}>
                      <div className="corridor-metric-label">Your FXBridge fee</div>
                      <div className="corridor-metric-val" style={{ color: 'var(--accent-2)' }}>{corridorMetrics.fee}%</div>
                    </div>
                    <div className="corridor-metric" style={{ marginTop: 16 }}>
                      <div className="corridor-metric-label">Competitor avg</div>
                      <div className="corridor-metric-val" style={{ color: 'var(--danger)' }}>10.0%</div>
                    </div>
                  </div>

                  <div className="corridor-card highlight">
                    <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--accent-deep)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 16 }}>
                      Your monthly savings
                    </div>
                    <div style={{ fontSize: 'clamp(32px, 4.2vw, 42px)', fontWeight: 700, letterSpacing: '-0.035em', color: 'var(--accent-deep)' }}>
                      ${corridorMetrics.savings.toLocaleString()}
                    </div>
                    <div style={{ fontSize: 14, color: 'var(--ink-muted)', marginTop: 8 }}>saved vs traditional FX</div>
                    <div style={{ marginTop: 20, paddingTop: 20, borderTop: '1px solid var(--border)' }}>
                      <div style={{ fontSize: 13, color: 'var(--ink-muted)' }}>Annualised</div>
                      <div style={{ fontSize: 24, fontWeight: 700, color: 'var(--ink)', letterSpacing: '-0.025em' }}>
                        ${corridorMetrics.annual.toLocaleString()}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="stepper-actions" style={{ marginTop: 24 }}>
                  <button className="btn btn-ghost" onClick={() => setStep(2)}>← Back</button>
                  <a href="#fx-tool" className="btn btn-accent">Get detailed quote →</a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
