const OLD_ROWS = [
  ['FX spread hidden in rate', '4–8%'],
  ['Transfer fee', '1–3%'],
  ['SADC settlement time', '2–5 days'],
  ['Transparency', 'Hidden markups'],
  ['ZAR corridor liquidity', 'Shallow'],
  ['Volume rewards', 'None'],
];

const NEW_ROWS = [
  ['FX spread', 'Netted & reduced'],
  ['Platform fee', '2.5% flat'],
  ['SADC settlement time', 'Same day'],
  ['Transparency', 'Full breakdown'],
  ['ZAR corridor liquidity', 'Deep & live'],
  ['Volume rewards', 'Down to 1.8%'],
];

export default function Compare() {
  return (
    <section id="compare">
      <div className="container">
        <div className="section-label">Before vs After</div>
        <h2>The FXBridge<br />difference</h2>
        <p className="section-sub">Same SADC corridor. Same transaction. Radically different costs.</p>
        <div className="compare-grid">
          {/* Traditional */}
          <div className="compare-card old">
            <div className="compare-title old">⚠ Traditional Provider</div>
            {OLD_ROWS.map(([label, val]) => (
              <div key={label} className="compare-row">
                <span className="compare-label">{label}</span>
                <span className="compare-val bad">{val}</span>
              </div>
            ))}
            <div
              className="compare-row"
              style={{ borderTop: '1px solid rgba(255,255,255,0.1)', marginTop: 8, paddingTop: 20 }}
            >
              <span className="compare-label">Effective cost</span>
              <span className="compare-val bad" style={{ fontSize: 22 }}>~10%</span>
            </div>
          </div>

          {/* FXBridge */}
          <div className="compare-card new">
            <div className="compare-title new">✦ FXBridge</div>
            {NEW_ROWS.map(([label, val]) => (
              <div key={label} className="compare-row">
                <span className="compare-label">{label}</span>
                <span className="compare-val good">{val}</span>
              </div>
            ))}
            <div
              className="compare-row"
              style={{ borderTop: '1px solid rgba(0,184,132,0.2)', marginTop: 8, paddingTop: 20 }}
            >
              <span className="compare-label">Effective cost</span>
              <span className="compare-val good" style={{ fontSize: 22 }}>2.5%</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
