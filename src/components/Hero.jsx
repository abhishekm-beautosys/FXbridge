export default function Hero() {
  return (
    <section id="hero">
      <div className="container">
        <div className="hero-badge">
          <span className="hero-badge-dot" />
          Now live across Southern Africa & beyond
        </div>
        <h1>
          Stop Losing Money<br />
          on <span className="hero-grad">FX Transfers</span>
        </h1>
        <p className="hero-sub">
          FXBridge helps businesses cut foreign exchange costs by up to 75% — specialising in
          Southern African corridors with live ZAR rates and deep SADC liquidity.
        </p>
        <div className="hero-cta">
          <a href="#fx-tool" className="btn btn-accent" style={{ fontSize: 15, padding: '13px 26px' }}>
            Calculate your savings
          </a>
          <a href="#how" className="btn btn-ghost" style={{ fontSize: 15, padding: '13px 26px' }}>
            See how it works
          </a>
        </div>
        <div className="hero-stats">
          <div>
            <div className="hero-stat-num">2.5<span>%</span></div>
            <div className="hero-stat-label">Our all-in FX fee</div>
          </div>
          <div>
            <div className="hero-stat-num">vs <span>10%</span></div>
            <div className="hero-stat-label">Industry average cost</div>
          </div>
          <div>
            <div className="hero-stat-num">75<span>%</span></div>
            <div className="hero-stat-label">Average savings for clients</div>
          </div>
          <div>
            <div className="hero-stat-num">SADC<span>+</span></div>
            <div className="hero-stat-label">Priority region coverage</div>
          </div>
        </div>
      </div>
    </section>
  );
}
