export default function FAQ() {
  return (
    <section className="section-padding" style={{ borderBottom: '1px solid var(--glass-border)' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        <h2 style={{ fontSize: '3rem', textAlign: 'center', marginBottom: '50px' }}>FAQ</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div className="glass-panel" style={{ padding: '20px' }}>
             <h3 style={{ margin: '0 0 10px 0' }}>How long does shipping take?</h3>
             <p style={{ margin: 0 }}>Standard delivery takes 6-9 business days worldwide.</p>
          </div>
          <div className="glass-panel" style={{ padding: '20px' }}>
             <h3 style={{ margin: '0 0 10px 0' }}>Are the signs safe and energy efficient?</h3>
             <p style={{ margin: 0 }}>Yes! We use LED neon flex which is shatterproof and uses 80% less energy than traditional glass neon.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
