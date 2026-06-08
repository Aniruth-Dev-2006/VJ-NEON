"use client";

export default function ImageSlider() {
  const baseImages = [
    "/images/neon_wedding.png",
    "/images/neon_cafe.png",
    "/images/neon_lounge.png",
    "/images/neon_gaming_sign_1780925347370.png"
  ];
  // Duplicate images for infinite CSS marquee effect
  const images = [...baseImages, ...baseImages, ...baseImages];

  return (
    <section style={{ padding: '80px 0', background: '#ffffff', overflow: 'hidden' }}>
      <style>{`
        @keyframes scroll-fast {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
      <div className="container" style={{ maxWidth: '100%', margin: '0', padding: 0 }}>
        <h2 style={{ fontSize: '3rem', textAlign: 'center', marginBottom: '50px', letterSpacing: '2px', color: '#111' }}>
          OUR <span className="neon-text-secondary" style={{ color: '#ff00ff' }}>INSTALLATIONS</span>
        </h2>
        
        <div style={{ whiteSpace: 'nowrap' }}>
          <div style={{ animation: 'scroll-fast 40s linear infinite', display: 'inline-flex', gap: '30px' }}>
            {images.map((img, i) => (
               <div 
                 key={i} 
                 className="glass-panel" 
                 style={{ 
                   width: '350px', 
                   height: '400px', 
                   flexShrink: 0, 
                   overflow: 'hidden',
                   transition: 'transform 0.3s ease',
                   cursor: 'pointer'
                 }}
                 onMouseEnter={(e) => { 
                   e.currentTarget.style.transform = 'translateY(-15px) scale(1.08) perspective(500px) rotateX(5deg)'; 
                   e.currentTarget.style.boxShadow = '0 20px 40px rgba(0, 255, 255, 0.6)'; 
                   e.currentTarget.style.zIndex = '10';
                 }}
                 onMouseLeave={(e) => { 
                   e.currentTarget.style.transform = 'scale(1) translateY(0) rotateX(0)'; 
                   e.currentTarget.style.boxShadow = 'none'; 
                   e.currentTarget.style.zIndex = '1';
                 }}
               >
                  <img src={img} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
               </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
