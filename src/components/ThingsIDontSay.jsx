import React, { useState } from 'react';
import { RAKHI_CONFIG } from '../config/rakhiConfig';
import { Lock, Unlock, Key, Heart } from 'lucide-react';

export default function ThingsIDontSay() {
  const [flipped, setFlipped] = useState({});

  const toggleCard = (id) => {
    setFlipped(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section 
      id="unsaid" 
      style={{
        background: 'linear-gradient(180deg, #14070A 0%, #200D14 50%, #14070A 100%)',
        color: '#FFF',
        padding: '100px 24px',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Background ambient lighting */}
      <div 
        style={{
          position: 'absolute',
          top: '30%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '600px',
          height: '600px',
          background: 'radial-gradient(circle, rgba(185, 28, 28, 0.15) 0%, rgba(212, 175, 55, 0.05) 50%, transparent 70%)',
          filter: 'blur(80px)',
          pointerEvents: 'none'
        }}
      />

      <div style={{ maxWidth: '1000px', margin: '0 auto', position: 'relative', zIndex: 2 }}>
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <span className="badge-gold">
            <Key size={13} />
            SECRET CHAPTER
          </span>
          <h2 
            style={{
              fontSize: 'clamp(2rem, 4.5vw, 3.2rem)',
              marginTop: '16px',
              color: 'var(--text-gold)'
            }}
          >
            {RAKHI_CONFIG.THINGS_UNSAID.HEADING}
          </h2>
          <p style={{ color: 'var(--accent-rose-soft)', fontSize: '1.1rem', marginTop: '8px' }}>
            {RAKHI_CONFIG.THINGS_UNSAID.SUBHEADING}
          </p>
        </div>

        {/* 5 Interactive Flip Cards */}
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '24px'
          }}
        >
          {RAKHI_CONFIG.THINGS_UNSAID.CARDS.map((card) => {
            const isFlipped = flipped[card.num];
            return (
              <div 
                key={card.num} 
                className={`flip-card-container ${isFlipped ? 'flipped' : ''}`}
                onClick={() => toggleCard(card.num)}
                aria-label={`Card ${card.num}: Click to reveal secret message`}
              >
                <div className="flip-card-inner">
                  {/* Front Side */}
                  <div className="flip-card-front">
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
                      <span 
                        style={{
                          fontSize: '3.2rem',
                          fontFamily: 'var(--font-heading)',
                          fontWeight: 700,
                          background: 'linear-gradient(135deg, #D4AF37 0%, #F7E7B4 100%)',
                          WebkitBackgroundClip: 'text',
                          WebkitTextFillColor: 'transparent'
                        }}
                      >
                        {card.num}
                      </span>
                      <span style={{ fontSize: '0.85rem', color: 'rgba(255, 255, 255, 0.6)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <Lock size={14} className="text-gold" /> Click to reveal secret
                      </span>
                    </div>
                  </div>

                  {/* Back Side (Revealed Message) */}
                  <div className="flip-card-back">
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
                      <Heart size={20} className="text-rose-pink" style={{ color: '#D9777F' }} />
                      <p style={{ fontSize: '1.05rem', lineHeight: 1.5, fontWeight: 500 }}>
                        "{card.text}"
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
