"use client";
import { useState, useEffect } from 'react';

export default function HeroCarousel() {
  const baseImages = [
    "/images/neon_wedding.png",
    "/images/neon_cafe.png",
    "/images/neon_lounge.png",
    "/images/neon_gaming_sign_1780925347370.png"
  ];
  // Duplicate images for infinite CSS marquee effect
  const images = [...baseImages, ...baseImages, ...baseImages, ...baseImages];

  const [text, setText] = useState('');
  const fullText = "CUSTOM NEON SIGNS";
  
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) {
        clearInterval(interval);
      }
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <section style={{ position: 'relative', overflow: 'hidden', height: '600px', width: '100%', background: '#000' }}>
      
      {/* Moving Carousel Background */}
      <div style={{ position: 'absolute', top: 0, left: 0, height: '100%', whiteSpace: 'nowrap', opacity: 0.5 }}>
        <div className="marquee-content-fast" style={{ animationDuration: '60s', display: 'inline-flex', height: '100%' }}>
          {images.map((img, i) => (
              <img key={i} src={img} style={{ width: '800px', height: '100%', objectFit: 'cover', display: 'block', flexShrink: 0 }} />
          ))}
        </div>
      </div>

      {/* Elegant Dark Overlay */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'linear-gradient(to right, rgba(10, 5, 20, 0.8), rgba(20, 10, 40, 0.4))', pointerEvents: 'none' }} />

      {/* Foreground Content */}
      <div className="container" style={{ position: 'relative', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', zIndex: 10 }}>
        <h2 style={{ fontSize: '1.2rem', letterSpacing: '6px', marginBottom: '10px', color: '#ff00ff', fontWeight: 800, textShadow: '0 2px 10px rgba(0,0,0,0.8)' }}>
          PREMIUM LED QUALITY
        </h2>
        <h1 style={{ fontSize: '5rem', fontWeight: 800, color: '#ffffff', margin: '0 0 20px 0', minHeight: '100px', fontFamily: '"Outfit", "Inter", sans-serif', letterSpacing: '-1px', lineHeight: '1.1', textShadow: '0 4px 20px rgba(0,0,0,0.8)' }}>
          {text}
        </h1>
        <p style={{ fontSize: '1.2rem', color: '#ffffff', maxWidth: '500px', lineHeight: '1.6', marginBottom: '30px', fontWeight: 500, textShadow: '0 2px 10px rgba(0,0,0,0.8)' }}>
          Eco-friendly, energy-saving, fully custom designs. Fast delivery and long-lasting durability for homes, businesses, weddings, and events.
        </p>
        <div style={{ display: 'flex', gap: '20px' }}>
          <button style={{ padding: '15px 40px', fontSize: '1.1rem', borderRadius: '40px', background: 'linear-gradient(45deg, #ff00ff, #8A2BE2)', color: '#fff', border: 'none', cursor: 'pointer', fontWeight: 600, boxShadow: '0 10px 20px rgba(255,0,255,0.2)', transition: 'transform 0.3s' }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-3px)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
          >DESIGN YOUR OWN</button>
          <button style={{ padding: '15px 40px', fontSize: '1.1rem', borderRadius: '40px', background: '#fff', color: '#111', border: '2px solid #111', cursor: 'pointer', fontWeight: 600, transition: 'all 0.3s' }}
            onMouseEnter={(e) => { e.currentTarget.style.background = '#111'; e.currentTarget.style.color = '#fff'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.color = '#111'; }}
          >UPLOAD LOGO</button>
        </div>
      </div>

      <style>{`
        .marquee-content-fast {
          animation: scroll-fast var(--animation-duration, 60s) linear infinite;
        }
        @keyframes scroll-fast {
          0% { transform: translateX(0); }
          100% { transform: translateX(calc(-100% / 4)); }
        }
      `}</style>
    </section>
  );
}
