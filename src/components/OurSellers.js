"use client";
import React from 'react';

export default function OurSellers() {
  const products = [
    { title: "Palm Tree Neon Sign - Multicolor", price: "$249.00 USD", oldPrice: "$324.00 USD", img: "/images/neon_gaming_sign_1780925347370.png", rating: "4.8" },
    { title: "Slay Queen Neon Sign", price: "$166.00 USD", oldPrice: "$215.00 USD", img: "/images/neon_wedding.png", rating: "4.8" },
    { title: "Personalized IND Jersey Basketball Neon Artwork", price: "$339.00 USD", oldPrice: "$451.00 USD", img: "/images/neon_cafe.png", rating: "4.8" },
    { title: "Let's Party Golf Neon Sign", price: "$273.00 USD", oldPrice: "$355.00 USD", img: "/images/neon_lounge.png", rating: "4.8" },
    { title: "Be a Badass with a Good Ass Neon Sign", price: "$199.00 USD", oldPrice: "$258.00 USD", img: "/images/neon_gaming_sign_1780925347370.png", rating: "4.8" }
  ];

  return (
    <section style={{ padding: '60px 0', background: '#ffffff', fontFamily: '"Inter", sans-serif' }}>
      <div className="container" style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 20px' }}>
        
        {/* Header Row */}
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={{ fontSize: '2.5rem', color: '#ff4d79', fontWeight: 800, margin: 0 }}>Our Best Sellers</h2>
        </div>

        {/* Categories Row */}
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginBottom: '40px' }}>
          <div style={{ display: 'flex', gap: '20px', overflowX: 'auto', paddingBottom: '10px' }}>
            <span style={{ padding: '10px 20px', background: '#ff4d79', color: '#fff', borderRadius: '30px', fontWeight: 'bold', cursor: 'pointer', whiteSpace: 'nowrap' }}>Neon Sign Gifts</span>
            <span style={{ padding: '10px 20px', color: '#888', fontWeight: 'bold', cursor: 'pointer', whiteSpace: 'nowrap' }}>Cowboy Neon Sign</span>
            <span style={{ padding: '10px 20px', color: '#888', fontWeight: 'bold', cursor: 'pointer', whiteSpace: 'nowrap' }}>Gen Z Neon Signs</span>
            <span style={{ padding: '10px 20px', color: '#888', fontWeight: 'bold', cursor: 'pointer', whiteSpace: 'nowrap' }}>Kids Neon Signs</span>
          </div>
        </div>

        {/* Products Grid */}
        <div style={{ display: 'flex', gap: '20px', overflowX: 'auto', paddingBottom: '20px' }}>
          {products.map((p, i) => (
            <div key={i} style={{ minWidth: '280px', flex: 1, textAlign: 'center', cursor: 'pointer' }}>
              
              {/* Image Container */}
              <div style={{ position: 'relative', height: '320px', borderRadius: '12px', overflow: 'hidden', marginBottom: '15px', background: '#111' }}>
                <img src={p.img} alt={p.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s' }} />
                <div style={{ position: 'absolute', bottom: '10px', right: '10px', background: '#fff', color: '#0088cc', padding: '5px 15px', borderRadius: '20px', fontSize: '0.9rem', fontWeight: 'bold', boxShadow: '0 2px 5px rgba(0,0,0,0.2)' }}>
                  Sale
                </div>
              </div>

              {/* Title */}
              <h3 style={{ fontSize: '1.1rem', color: '#444', marginBottom: '8px', fontWeight: 500, lineHeight: '1.4' }}>{p.title}</h3>
              
              {/* Reviews */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px', marginBottom: '8px' }}>
                <span style={{ color: '#0088cc', fontWeight: 'bold' }}>{p.rating}</span>
                <span style={{ color: '#ff9900', fontSize: '1.1rem', letterSpacing: '2px' }}>★★★★★</span>
                <span style={{ background: '#0088cc', color: '#fff', fontSize: '0.45rem', width: '20px', height: '20px', borderRadius: '50%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', lineHeight: 1 }}>
                  <span>YOT</span>
                  <span>PO.</span>
                </span>
              </div>

              {/* Price */}
              <div>
                <span style={{ color: '#ff4d79', fontWeight: 800, fontSize: '1.1rem' }}>From {p.price}</span>
                <br />
                <span style={{ color: '#aaa', textDecoration: 'line-through', fontSize: '0.9rem' }}>{p.oldPrice}</span>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
