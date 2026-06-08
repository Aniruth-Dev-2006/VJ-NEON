export default function Navbar() {
  return (
    <nav style={{ padding: '20px 0', borderBottom: '1px solid var(--glass-border)', background: 'rgba(255, 255, 255, 0.95)', backdropFilter: 'blur(10px)', position: 'fixed', top: '0', width: '100%', zIndex: 9999 }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '30px' }}>
          <h1 className="neon-text-primary" style={{ margin: 0, fontWeight: 900, fontSize: '2.5rem', letterSpacing: '2px', cursor: 'pointer' }}>
            VJ NEON
          </h1>
          <div style={{ display: 'flex', gap: '20px', fontWeight: '600', fontSize: '1.1rem' }}>
            <a href="#" style={{ color: '#000', textDecoration: 'none' }}>Create Your Neon</a>
            <a href="#" style={{ color: '#000', textDecoration: 'none' }}>Upload Design</a>
            <a href="#" style={{ color: '#000', textDecoration: 'none' }}>Shop</a>
            <a href="#" style={{ color: '#000', textDecoration: 'none' }}>Business</a>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <input 
            type="text" 
            placeholder="Search products..." 
            style={{ 
              padding: '10px 15px', 
              width: '220px', 
              outline: 'none', 
              background: '#f0f0f0', 
              border: '1px solid #ddd',
              borderRadius: '20px',
              color: '#000'
            }}
          />
          <span style={{ fontWeight: '600', color: '#000' }}>USA | USD $</span>
        </div>
      </div>
    </nav>
  );
}
