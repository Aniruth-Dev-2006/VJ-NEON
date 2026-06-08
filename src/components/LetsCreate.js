export default function LetsCreate() {
  return (
    <section className="section-padding" style={{ background: 'var(--primary)', borderBottom: '1px solid var(--glass-border)' }}>
      <div className="container">
        <h2 style={{ fontSize: '3rem', textAlign: 'center', margin: '0 0 40px 0', color: '#fff' }}>BRING YOUR VISION TO LIGHT</h2>
        <div style={{ display: 'flex', gap: '40px' }}>
          <div className="glass-panel" style={{ flex: 1, background: 'rgba(255, 255, 255, 0.05)', padding: '40px', textAlign: 'center' }}>
            <h3 style={{ fontSize: '2rem', margin: '0 0 20px 0' }}>UPLOAD YOUR DESIGN</h3>
            <p style={{ fontSize: '1.1rem', marginBottom: '30px' }}>Have a logo or specific artwork? Upload it here for a free quote within 24 hours.</p>
            <button className="btn glass-panel">Upload File</button>
          </div>
          <div className="glass-panel" style={{ flex: 1, background: 'rgba(255, 255, 255, 0.05)', padding: '40px', textAlign: 'center' }}>
            <h3 style={{ fontSize: '2rem', margin: '0 0 20px 0' }}>TEXT TO NEON</h3>
            <p style={{ fontSize: '1.1rem', marginBottom: '30px' }}>Use our custom builder to type your text, choose fonts, and see a live preview.</p>
            <button className="btn glass-panel">Create Custom</button>
          </div>
        </div>
      </div>
    </section>
  );
}
