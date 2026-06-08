export default function TechSpecs() {
  return (
    <section className="section-padding" style={{ background: '#0a0a0a', borderBottom: '1px solid var(--glass-border)' }}>
      <div className="container">
        <h2 style={{ fontSize: '3rem', textAlign: 'center', marginBottom: '50px' }}>WHY LED NEON?</h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
           <div className="glass-panel" style={{ padding: '30px', background: 'rgba(255, 255, 255, 0.05)' }}>
              <h3 style={{ fontSize: '1.5rem', color: 'var(--primary)' }}>SHATTERPROOF & SAFE</h3>
              <p style={{ fontSize: '1.1rem' }}>Unlike traditional glass neon, our flexible LED tubes are practically indestructible. They stay cool to the touch, making them completely safe for bedrooms, events, and kids.</p>
           </div>
           <div className="glass-panel" style={{ padding: '30px', background: 'rgba(255, 255, 255, 0.05)' }}>
              <h3 style={{ fontSize: '1.5rem', color: 'var(--primary)' }}>ECO-FRIENDLY & EFFICIENT</h3>
              <p style={{ fontSize: '1.1rem' }}>Consume up to 80% less energy than standard glass neon. Enjoy a brilliant glow that lasts for over 50,000 hours without the high electricity bills.</p>
           </div>
           <div className="glass-panel" style={{ padding: '30px', background: 'rgba(255, 255, 255, 0.05)' }}>
              <h3 style={{ fontSize: '1.5rem', color: 'var(--primary)' }}>EASY INSTALLATION</h3>
              <p style={{ fontSize: '1.1rem' }}>Every sign comes mounted on a high-quality, pre-drilled acrylic backing. Simply hang it like a picture frame and plug it in. No electrician required.</p>
           </div>
           <div className="glass-panel" style={{ padding: '30px', background: 'rgba(255, 255, 255, 0.05)' }}>
              <h3 style={{ fontSize: '1.5rem', color: 'var(--primary)' }}>VIBRANT COLORS</h3>
              <p style={{ fontSize: '1.1rem' }}>Available in 20+ stunning colors. Whether you want a warm vintage white or an eye-popping hot pink, our LEDs deliver unmatched brightness.</p>
           </div>
        </div>
      </div>
    </section>
  );
}
