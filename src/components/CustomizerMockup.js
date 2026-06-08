"use client";
import { useState } from 'react';

export default function CustomizerMockup() {
  const [text, setText] = useState("Your Text Here");
  const [color, setColor] = useState("#ff00ff");
  const [font, setFont] = useState("cursive");

  return (
    <section className="section-padding" style={{ position: 'relative', padding: '80px 0', background: '#ffffff' }}>
      <h2 style={{ fontSize: '3rem', textAlign: 'center', marginBottom: '50px', letterSpacing: '2px', color: '#111', fontWeight: 800 }}>
        DESIGN IT <span style={{ color: '#ff00ff' }}>YOUR WAY</span>
      </h2>
      <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '50px', alignItems: 'center' }}>
        
        {/* Mockup Display */}
        <div style={{ position: 'relative', width: '100%', height: '500px', background: '#1a1a1a', borderRadius: '20px', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'inset 0 0 50px rgba(0,0,0,0.8)' }}>
           {/* Subtle brick texture overlay */}
           <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', opacity: 0.1, backgroundImage: 'url("https://www.transparenttextures.com/patterns/brick-wall.png")', pointerEvents: 'none' }}></div>
           
           <h2 style={{ fontFamily: font, color: color, fontSize: '4rem', textShadow: `0 0 10px #fff, 0 0 20px ${color}, 0 0 40px ${color}, 0 0 80px ${color}`, textAlign: 'center', zIndex: 2, padding: '20px', transition: 'all 0.3s ease' }}>
             {text || "Your Text"}
           </h2>
        </div>

        {/* Controls */}
        <div>
           <p style={{ color: '#555', fontSize: '1.2rem', marginBottom: '40px', lineHeight: '1.6' }}>Create the perfect neon sign for your space. Type your text, pick a color, and select a font.</p>
           
           <div style={{ background: '#fff', borderRadius: '20px', padding: '40px', boxShadow: '0 15px 40px rgba(0,0,0,0.08)', border: '1px solid #eee' }}>
            
            <p style={{ fontWeight: '600', marginBottom: '10px', color: '#333', fontSize: '1rem', textTransform: 'uppercase' }}>1. Enter Text</p>
            <input 
              type="text" 
              value={text} 
              onChange={(e) => setText(e.target.value)} 
              placeholder="Type something..."
              style={{ 
                width: '100%', 
                padding: '18px 25px', 
                fontSize: '1.2rem', 
                marginBottom: '30px', 
                outline: 'none',
                background: '#fafafa',
                border: '1px solid #ddd',
                color: '#111',
                borderRadius: '10px',
                transition: 'border 0.3s'
              }}
            />
            
             <p style={{ fontWeight: '600', marginBottom: '10px', color: '#333', fontSize: '1rem', textTransform: 'uppercase' }}>2. Pick Color</p>
             <div style={{ display: 'flex', gap: '15px', marginBottom: '30px', flexWrap: 'wrap' }}>
                {['#ff00ff', '#00ffff', '#ffea00', '#00ff00', '#ff0055', '#ffffff'].map(c => (
                   <button 
                     key={c} 
                     onClick={() => setColor(c)}
                     style={{ 
                       width: '45px', 
                       height: '45px', 
                       backgroundColor: c, 
                       cursor: 'pointer', 
                       borderRadius: '50%',
                       boxShadow: color === c ? `0 0 15px ${c}` : '0 2px 5px rgba(0,0,0,0.1)',
                       border: color === c ? '3px solid #111' : '3px solid transparent',
                       transform: color === c ? 'scale(1.1)' : 'scale(1)', 
                       transition: 'all 0.3s ease',
                       padding: 0,
                       margin: 0,
                       display: 'inline-block'
                     }} 
                     aria-label={`Select color ${c}`}
                   />
                ))}
             </div>
            
            <p style={{ fontWeight: '600', marginBottom: '10px', color: '#333', fontSize: '1rem', textTransform: 'uppercase' }}>3. Select Font</p>
            <select 
              value={font} 
              onChange={(e) => setFont(e.target.value)} 
              style={{ 
                width: '100%', 
                padding: '18px 25px', 
                fontSize: '1.2rem', 
                marginBottom: '40px', 
                outline: 'none',
                background: '#fafafa',
                border: '1px solid #ddd',
                color: '#111',
                borderRadius: '10px',
                appearance: 'none',
                cursor: 'pointer'
              }}
            >
               <option value="cursive">Neon Cursive</option>
               <option value="impact, sans-serif">Bold Block</option>
               <option value="'Courier New', monospace">Retro 80s</option>
            </select>
            
            <button style={{ 
              width: '100%', 
              padding: '20px', 
              background: 'linear-gradient(45deg, #ff00ff, #8A2BE2)', 
              color: '#fff', 
              border: 'none', 
              borderRadius: '50px', 
              fontSize: '1.2rem', 
              fontWeight: 800, 
              cursor: 'pointer',
              boxShadow: '0 10px 20px rgba(255,0,255,0.2)',
              transition: 'transform 0.3s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-3px)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              ADD TO CART - $149
            </button>
           </div>
        </div>
      </div>
    </section>
  );
}
