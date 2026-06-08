export default function Newsletter() {
  return (
    <section className="section-padding" style={{ background: 'var(--primary)', borderBottom: '1px solid var(--glass-border)' }}>
      <div className="container" style={{ textAlign: 'center', color: '#fff' }}>
        <h2 style={{ fontSize: '3rem', margin: '0 0 20px 0' }}>JOIN THE CLUB</h2>
        <p style={{ fontSize: '1.2rem', marginBottom: '30px' }}>Subscribe to get 10% off your first custom sign.</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
           <input type="email" placeholder="Enter your email" className="glass-panel" style={{ padding: '15px', width: '300px', fontSize: '1.1rem', outline: 'none' }} />
           <button className="btn glass-panel" style={{ background: 'var(--foreground)' }}>SUBSCRIBE</button>
        </div>
      </div>
    </section>
  );
}
