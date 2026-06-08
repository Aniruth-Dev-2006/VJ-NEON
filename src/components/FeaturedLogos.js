export default function FeaturedLogos() {
  const logos = ["FORBES", "VOGUE", "WIRED", "GQ", "HYPEBEAST"];
  return (
    <section className="section-padding" style={{ borderBottom: '1px solid var(--glass-border)' }}>
      <div className="container">
        <p style={{ textAlign: 'center', fontWeight: 'bold', margin: '0 0 30px 0', fontSize: '1.2rem', color: 'gray' }}>AS SEEN ON</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '40px', flexWrap: 'wrap' }}>
          {logos.map((logo, i) => (
             <h3 key={i} style={{ margin: 0, fontSize: '2rem', color: '#fff', opacity: 0.8 }}>{logo}</h3>
          ))}
        </div>
      </div>
    </section>
  );
}
