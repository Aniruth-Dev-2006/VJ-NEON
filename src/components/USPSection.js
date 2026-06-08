"use client";
import React from 'react';

export default function USPSection() {
  const usps = [
    {
      title: "FREE RETURNS",
      desc: "Hassle-free 30 day return policy. If you aren't satisfied, send it back for a full refund.",
      icon: "📦"
    },
    {
      title: "2-YEAR WARRANTY",
      desc: "All our neon signs are built to last and come with an extensive 2-year warranty.",
      icon: "🛡️"
    },
    {
      title: "FREE SHIPPING",
      desc: "Enjoy free express shipping across the USA on all orders.",
      icon: "🚚"
    }
  ];

  return (
    <section style={{ padding: '15px 0', background: 'rgba(255,255,255,0.02)', borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
      <div className="container" style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
          {usps.map((usp, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <div style={{ fontSize: '1.8rem' }}>{usp.icon}</div>
              <div>
                <h3 style={{ color: '#fff', fontSize: '1.1rem', margin: '0 0 5px 0', fontWeight: 400, letterSpacing: '1px' }}>{usp.title}</h3>
                <p style={{ color: '#aaa', fontSize: '0.9rem', margin: 0 }}>{usp.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
