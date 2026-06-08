export default function HowItWorks() {
  const steps = [
    { num: "1", title: "DESIGN", desc: "Use our customizer or upload your logo. We send a free mockup in 24h." },
    { num: "2", title: "CRAFT", desc: "Our artisans handcraft your LED neon sign to your exact specifications." },
    { num: "3", title: "GLOW", desc: "Receive your sign in 6-9 days. Plug it in and watch your space transform." }
  ];
  return (
    <section className="section-padding" style={{ borderBottom: '1px solid var(--glass-border)' }}>
      <div className="container">
        <h2 style={{ fontSize: '3rem', textAlign: 'center', marginBottom: '50px' }}>HOW IT WORKS</h2>
        <div style={{ display: 'flex', gap: '40px' }}>
          {steps.map(s => (
            <div key={s.num} className="glass-panel" style={{ flex: 1, padding: '40px', textAlign: 'center' }}>
              <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'var(--primary)', color: '#fff', fontSize: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px auto', fontWeight: 'bold' }}>
                {s.num}
              </div>
              <h3 style={{ fontSize: '1.8rem', margin: '0 0 15px 0' }}>{s.title}</h3>
              <p style={{ fontSize: '1.1rem', margin: 0 }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
