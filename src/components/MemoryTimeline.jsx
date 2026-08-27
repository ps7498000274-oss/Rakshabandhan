import React from 'react';
import { RAKHI_CONFIG } from '../config/rakhiConfig';
import { Sparkles, Calendar } from 'lucide-react';

export default function MemoryTimeline() {
  return (
    <section id="timeline" className="section-padding">
      <div style={{ textAlign: 'center', marginBottom: '60px' }}>
        <span className="badge-gold">
          <Sparkles size={14} />
          CHAPTER 02
        </span>
        <h2 
          style={{
            fontSize: 'clamp(2rem, 4.5vw, 3rem)',
            marginTop: '16px',
            color: 'var(--text-dark)'
          }}
        >
          {RAKHI_CONFIG.TIMELINE.HEADING}
        </h2>
      </div>

      <div 
        style={{
          position: 'relative',
          maxWidth: '900px',
          margin: '0 auto',
          padding: '20px 0'
        }}
      >
        {/* Central Vertical Timeline Line */}
        <div 
          style={{
            position: 'absolute',
            left: '50%',
            top: 0,
            bottom: 0,
            width: '2px',
            background: 'linear-gradient(to bottom, transparent, var(--accent-pink-main) 15%, var(--accent-gold) 85%, transparent)',
            transform: 'translateX(-50%)',
            zIndex: 1
          }}
        />

        {RAKHI_CONFIG.TIMELINE.CARDS.map((card, idx) => {
          const isEven = idx % 2 === 0;
          return (
            <div 
              key={card.id}
              style={{
                display: 'flex',
                justifyContent: isEven ? 'flex-start' : 'flex-end',
                position: 'relative',
                marginBottom: '50px',
                width: '100%'
              }}
            >
              {/* Timeline Center Node */}
              <div 
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: '24px',
                  transform: 'translateX(-50%)',
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #B91C1C 0%, #D4AF37 100%)',
                  border: '4px solid #FAF7F2',
                  boxShadow: '0 0 15px rgba(212, 175, 55, 0.4)',
                  zIndex: 2,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#FFF',
                  fontSize: '0.75rem',
                  fontWeight: 700
                }}
              >
                {card.id}
              </div>

              {/* Card Body */}
              <div 
                className="glass-card"
                style={{
                  width: 'calc(50% - 40px)',
                  padding: '24px',
                  transition: 'var(--transition-bounce)',
                  borderRadius: '20px'
                }}
              >
                <div 
                  style={{
                    borderRadius: '14px',
                    overflow: 'hidden',
                    marginBottom: '16px',
                    maxHeight: '220px'
                  }}
                >
                  {/* REPLACE THIS IMAGE WITH SISTER PHOTO */}
                  <img 
                    src={card.image} 
                    alt={card.title} 
                    style={{
                      width: '100%',
                      height: '200px',
                      objectFit: 'cover',
                      display: 'block'
                    }}
                    loading="lazy"
                  />
                </div>
                <h3 
                  style={{
                    fontSize: '1.25rem',
                    color: 'var(--accent-crimson)',
                    marginBottom: '10px'
                  }}
                >
                  {card.title}
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                  {card.text}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
