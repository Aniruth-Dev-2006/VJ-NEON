export default function BestSellers() {
  const products = [
    { id: 1, name: "VJ Logo Sign", price: "$180", img: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
    { id: 2, name: "Lightning Bolt", price: "$99", img: "https://images.unsplash.com/photo-1581337204873-ef36aa186caa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
    { id: 3, name: "Bold Typography", price: "$250", img: "https://images.unsplash.com/photo-1516550893923-42d28e5677af?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
  ];
  return (
    <section className="section-padding" style={{ position: 'relative' }}>
      <div className="container">
        <h2 style={{ fontSize: '3rem', textAlign: 'center', marginBottom: '50px', textTransform: 'uppercase', letterSpacing: '2px' }}>
          BEST <span className="neon-text-primary">SELLERS</span>
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>
          {products.map((p) => (
            <div key={p.id} className="glass-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column', transition: 'transform 0.3s ease, box-shadow 0.3s ease', cursor: 'pointer' }}
                 onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-10px)'; e.currentTarget.style.boxShadow = '0 10px 30px rgba(255, 0, 255, 0.2)'; }}
                 onMouseLeave={(e) => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}>
              <div style={{ borderRadius: 'var(--border-radius)', marginBottom: '20px', aspectRatio: '1/1', overflow: 'hidden' }}>
                 <img src={p.img} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }} 
                      onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                      onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}/>
              </div>
              <h3 style={{ margin: '0 0 10px 0', fontSize: '1.5rem', fontWeight: '600' }}>{p.name}</h3>
              <p style={{ margin: '0 0 20px 0', fontWeight: 'bold', color: 'var(--secondary)', fontSize: '1.2rem' }}>{p.price}</p>
              <button className="btn" style={{ marginTop: 'auto', width: '100%' }}>Add to Cart</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
