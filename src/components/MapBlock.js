"use client";
import dynamic from 'next/dynamic';

const MapWithNoSSR = dynamic(() => import('./MapComponent'), {
  ssr: false,
  loading: () => <div style={{ height: '400px', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#ccc' }}>Loading Map...</div>
});

export default function MapBlock() {
  return (
    <section className="section-padding" style={{ background: '#e0e0e0', borderBottom: '1px solid var(--glass-border)' }}>
      <div className="container">
        <h2 style={{ fontSize: '3rem', textAlign: 'center', marginBottom: '50px' }}>OUR LOCATION</h2>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div className="glass-panel" style={{ padding: '10px', background: 'rgba(255, 255, 255, 0.05)' }}>
             <MapWithNoSSR />
          </div>
        </div>
      </div>
    </section>
  );
}
