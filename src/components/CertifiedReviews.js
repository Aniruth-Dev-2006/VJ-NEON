export default function CertifiedReviews() {
  const reviews = [
    { name: "John Doe", text: "Absolutely stunning quality. It completely transformed my living room!" },
    { name: "Sarah Smith", text: "Fast delivery and the neon colors are so vibrant. Will buy again." },
    { name: "Mike Johnson", text: "Incredible customer service and a perfectly crafted custom sign." }
  ];
  return (
    <section className="section-padding" style={{ background: '#0a0a0a', borderBottom: '1px solid var(--glass-border)' }}>
      <div className="container">
        <h2 style={{ fontSize: '3rem', textAlign: 'center', marginBottom: '50px' }}>CERTIFIED REVIEWS</h2>
        <div style={{ display: 'flex', gap: '30px' }}>
          {reviews.map((r, i) => (
            <div key={i} className="glass-panel" style={{ flex: 1, background: 'rgba(255, 255, 255, 0.05)', padding: '30px' }}>
              <div style={{ color: 'var(--primary)', fontSize: '1.5rem', marginBottom: '10px' }}>★★★★★</div>
              <p style={{ fontStyle: 'italic', marginBottom: '20px' }}>"{r.text}"</p>
              <h4 style={{ margin: 0 }}>- {r.name}</h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
