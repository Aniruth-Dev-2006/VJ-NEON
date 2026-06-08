"use client";
import React from 'react';

export default function WhatWillYouCreate() {
  const baseCategories = [
    { title: "LED Text Neon", img: "/images/neon_wedding.png" },
    { title: "Custom LED Logo", img: "/images/neon_cafe.png" },
    { title: "Ultra-Thin Lightbox", img: "/images/neon_lounge.png" },
    { title: "Layered Acrylic Signs", img: "/images/neon_gaming_sign_1780925347370.png" },
    { title: "Metal Letters/Logo", img: "/images/neon_wedding.png" },
    { title: "Channel Letter/Box", img: "/images/neon_cafe.png" }
  ];
  const categories = [...baseCategories, ...baseCategories, ...baseCategories];

  return (
    <section style={{ padding: '80px 0', background: '#f9f9f9', overflow: 'hidden', position: 'relative' }}>
      <style>{`
        @keyframes scroll-fast {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
      <div className="container" style={{ maxWidth: '100%', margin: '0', padding: 0 }}>
        <h2 style={{ fontSize: '3rem', textAlign: 'center', marginBottom: '50px', letterSpacing: '2px', color: '#111' }}>
          WHAT WILL YOU <span className="neon-text-primary" style={{ color: '#ff00ff' }}>CREATE?</span>
        </h2>
        
        <div style={{ whiteSpace: 'nowrap' }}>
          <div style={{ animation: 'scroll-fast 40s linear infinite', display: 'inline-flex', gap: '30px' }}>
            {categories.map((cat, i) => (
              <div key={i} className="category-link glass-panel" style={{ width: '350px', flexShrink: 0, borderRadius: '15px', overflow: 'hidden', cursor: 'pointer', background: '#fff', border: '1px solid #eee', boxShadow: '0 10px 20px rgba(0,0,0,0.05)' }}>
                <div className="category-img" style={{ height: '300px', overflow: 'hidden' }}>
                  <img src={cat.img} alt={cat.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div style={{ padding: '20px' }}>
                  <button style={{ width: '100%', padding: '15px', background: 'transparent', color: '#111', border: '1px solid #111', borderRadius: '8px', fontSize: '1.1rem', fontWeight: 'bold', cursor: 'pointer', transition: '0.3s' }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = '#ff00ff'; e.currentTarget.style.color = '#fff'; e.currentTarget.style.borderColor = '#ff00ff'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#111'; e.currentTarget.style.borderColor = '#111'; }}
                  >
                    {cat.title}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
