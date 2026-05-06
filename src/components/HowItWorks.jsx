const STEPS = [
  {
    num: '01',
    icon: '🔗',
    title: 'Connect your flows',
    desc: 'Tell us your inbound and outbound currency needs across SADC corridors. We map your flows and identify netting opportunities in real time.',
  },
  {
    num: '02',
    icon: '⚡',
    title: 'We match & net',
    desc: 'FXBridge netts opposing flows — reducing your exposure to local spreads. ZAR, BWP, ZMW and MZN trades settle faster and at tighter rates.',
  },
  {
    num: '03',
    icon: '💰',
    title: 'You keep the savings',
    desc: 'We charge a flat 2.5% fee, period. Volume rewards reduce this further. High-frequency SADC senders can reach as low as 1.8%.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how">
      <div className="container">
        <div className="section-label">How it works</div>
        <h2>Simple. Transparent.<br />Dramatically cheaper.</h2>
        <p className="section-sub">
          Three steps to cut your FX costs across Southern Africa — no hidden fees, no surprises.
        </p>
        <div className="steps-grid">
          {STEPS.map((s) => (
            <div key={s.num} className="step-card">
              <div className="step-num">{s.num}</div>
              <div className="step-icon">{s.icon}</div>
              <div className="step-title">{s.title}</div>
              <p className="step-desc">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
