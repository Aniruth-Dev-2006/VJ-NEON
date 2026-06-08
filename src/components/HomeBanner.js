"use client";
import { useState, useEffect } from 'react';

export default function HomeBanner() {
  const [text, setText] = useState('');
  const fullText = "UNMATCHED QUALITY.";
  
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) {
        clearInterval(interval);
      }
    }, 150);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="section-padding" style={{ position: 'relative', overflow: 'hidden' }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', gap: '50px', position: 'relative', zIndex: 1 }}>
        <div style={{ flex: 1 }}>
          <h2 style={{ fontSize: '4.5rem', margin: '0 0 20px 0', lineHeight: 1.1, textTransform: 'uppercase' }}>
            CUSTOM NEON.<br/>
            <span className="neon-text-primary" style={{ display: 'inline-block', minHeight: '1.2em' }}>
              {text}
              <span className="cursor" style={{ animation: 'blink 1s step-end infinite' }}>|</span>
            </span>
          </h2>
          <p style={{ fontSize: '1.2rem', marginBottom: '40px', color: '#ccc', lineHeight: 1.6, maxWidth: '500px' }}>
            Premium LED neon signs for homes, businesses, weddings, and events. Fully custom designs with fast worldwide delivery.
          </p>
          <button className="btn">
            Design Your Sign
          </button>
        </div>
        <div style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
          <div className="neon-box-primary" style={{ borderRadius: 'var(--border-radius)', overflow: 'hidden', width: '100%', maxWidth: '500px', aspectRatio: '4/5' }}>
            <img 
              src="/images/neon_wedding.png" 
              alt="VJ NEON Wedding Sign" 
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} 
            />
          </div>
        </div>
      </div>
      
      {/* Background ambient glow */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '600px',
        height: '600px',
        background: 'radial-gradient(circle, rgba(255,0,255,0.15) 0%, rgba(10,10,10,0) 70%)',
        zIndex: 0,
        pointerEvents: 'none'
      }}></div>
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}} />
    </section>
  );
}
