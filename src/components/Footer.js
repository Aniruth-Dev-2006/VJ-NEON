"use client";
import dynamic from 'next/dynamic';

const MapWithNoSSR = dynamic(() => import('./MapComponent'), {
  ssr: false,
  loading: () => <div style={{ height: '300px', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#ccc' }}>Loading Map...</div>
});

export default function Footer() {
  return (
    <footer style={{ background: '#111', color: '#fff', padding: '60px 0', borderTop: '1px solid var(--glass-border)' }}>
      <div className="container">
        <div style={{ display: 'flex', gap: '60px', alignItems: 'center', flexWrap: 'wrap' }}>
          
          {/* Left Side: Map */}
          <div style={{ flex: 1, minWidth: '300px' }}>
             <h3 style={{ margin: '0 0 20px 0', fontSize: '1.5rem', color: 'var(--primary)' }}>OUR LOCATION</h3>
             <div className="glass-panel" style={{ padding: '5px', background: 'rgba(255, 255, 255, 0.05)' }}>
               <MapWithNoSSR />
             </div>
          </div>

          {/* Right Side: Info */}
          <div style={{ flex: 1, minWidth: '300px', textAlign: 'left' }}>
            <h2 style={{ color: 'var(--primary)', margin: '0 0 20px 0', fontSize: '3rem' }}>VJ NEON</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', fontSize: '1.2rem' }}>
              <p style={{ margin: 0 }}>📍 55 Pinho Ave, Carteret, NJ 07008, USA</p>
              <p style={{ margin: 0 }}>📞 +1 (848) 316-8660</p>
              <p style={{ margin: 0 }}>✉️ info@vjneons.com</p>
              <p style={{ margin: '20px 0 0 0', fontWeight: 'bold' }}>
                Premium LED quality • Fully custom designs <br/> Eco-friendly • Fast delivery
              </p>
              <p style={{ marginTop: '30px', color: 'gray', fontSize: '1rem' }}>© 2026 VJ NEON. All rights reserved.</p>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
}
