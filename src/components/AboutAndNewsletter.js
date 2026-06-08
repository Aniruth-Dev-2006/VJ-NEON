"use client";
import React, { useEffect } from 'react';

export default function AboutAndNewsletter() {
  
  useEffect(() => {
    const counters = document.querySelectorAll('.neon-counter');
    const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const target = +entry.target.getAttribute('data-target');
          const duration = 2000;
          const startTime = performance.now();

          const update = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const current = Math.floor(easeOutCubic(progress) * target);
            entry.target.innerText = current.toLocaleString() + "+";

            if (progress < 1) requestAnimationFrame(update);
            else entry.target.innerText = target.toLocaleString() + "+";
          };
          requestAnimationFrame(update);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(c => observer.observe(c));
  }, []);

  return (
    <section style={{ background: '#f5f5f5', padding: '80px 20px', borderTop: '1px solid #eaeaea' }}>
      <div className="container" style={{ maxWidth: '1200px', margin: '0 auto' }}>
        
        {/* About Section */}
        <div style={{ textAlign: 'center', marginBottom: '80px' }}>
          <h2 style={{ fontSize: '3rem', color: '#111', letterSpacing: '2px', fontWeight: 800, marginBottom: '20px' }}>
            ABOUT <span style={{ color: '#ff00ff' }}>VJ NEON®</span>
          </h2>
          <p style={{ color: '#555', fontSize: '1.2rem', lineHeight: '1.8', maxWidth: '800px', margin: '0 auto 40px auto', fontWeight: 400 }}>
            <strong>VJ NEON®</strong> is a premier, UL-listed signage manufacturer specializing in high-quality LED Neon Signs, Channel Letters, Metal Signs, Neon + UV Prints, Acrylic Signs, and UV-Printed Illuminated Signs. VJ NEON® has grown into a trusted name for signage needs, proudly serving clients globally.
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '50px', flexWrap: 'wrap' }}>
            {[{num: 35000, label: "Happy Customers"}, {num: 60000, label: "Unique Signs"}, {num: 100, label: "Craftsmen"}, {num: 15, label: "Years Expertise"}].map((stat, i) => (
              <div key={i} style={{ textAlign: 'center' }}>
                <span className="neon-counter" data-target={stat.num} style={{ display: 'block', fontSize: '3.5rem', color: '#111', fontWeight: 800 }}>0+</span>
                <p style={{ color: '#555', fontSize: '1.1rem', marginTop: '10px', fontWeight: 600, textTransform: 'uppercase' }}>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Newsletter Section */}
        <div style={{ background: '#fff', borderRadius: '30px', padding: '60px', textAlign: 'center', boxShadow: '0 20px 50px rgba(0,0,0,0.05)', border: '1px solid #eee' }}>
          <h3 style={{ fontSize: '2.5rem', color: '#111', fontWeight: 800, marginBottom: '15px' }}>Join VJ NEON® Club</h3>
          <p style={{ color: '#555', fontSize: '1.2rem', marginBottom: '40px', fontWeight: 400 }}>Be the first one to hear about our new arrivals and special offers.</p>
          
          <form style={{ display: 'flex', maxWidth: '600px', margin: '0 auto', background: '#fafafa', borderRadius: '50px', padding: '10px', border: '1px solid #ddd' }}>
            <input type="email" placeholder="Enter your email" required style={{ flex: 1, background: 'transparent', border: 'none', padding: '15px 25px', color: '#111', fontSize: '1.1rem', outline: 'none' }} />
            <button type="submit" style={{ background: 'linear-gradient(45deg, #ff00ff, #8A2BE2)', color: '#fff', border: 'none', padding: '15px 35px', borderRadius: '40px', fontSize: '1.1rem', fontWeight: 800, cursor: 'pointer', transition: 'transform 0.3s', boxShadow: '0 5px 15px rgba(255,0,255,0.2)' }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
            >
              SUBSCRIBE NOW
            </button>
          </form>
        </div>

      </div>
    </section>
  );
}
