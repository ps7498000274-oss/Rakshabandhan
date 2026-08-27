import React from 'react';
import { RAKHI_CONFIG } from '../config/rakhiConfig';
import { BarChart3, ShieldAlert, Sparkles } from 'lucide-react';

export default function SisterStats() {
  return (
    <section id="stats" className="section-padding">
      <div style={{ textAlign: 'center', marginBottom: '50px' }}>
        <span className="badge-rose">
          <BarChart3 size={14} />
          CHAPTER 04
        </span>
        <h2 
          style={{
            fontSize: 'clamp(2rem, 4.5vw, 3rem)',
            marginTop: '16px',
            color: 'var(--text-dark)'
          }}
        >
          {RAKHI_CONFIG.STATS.HEADING}
        </h2>
      </div>

      <div 
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '24px',
          maxWidth: '960px',
          margin: '0 auto'
        }}
      >
        {RAKHI_CONFIG.STATS.ITEMS.map((stat, idx) => (
          <div 
            key={idx}
            className="glass-card"
            style={{
              padding: '24px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              transition: 'var(--transition-bounce)'
            }}
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <span style={{ fontSize: '0.88rem', fontWeight: 700, letterSpacing: '0.05em', color: 'var(--text-dark)' }}>
                  {stat.label}
                </span>
                <span 
                  style={{
                    fontSize: '1.25rem',
                    fontWeight: 700,
                    fontFamily: 'var(--font-heading)',
                    color: stat.color === 'gold' ? 'var(--accent-gold-dark)' : 'var(--accent-crimson)'
                  }}
                >
                  {stat.value}
                </span>
              </div>

              {/* Progress Bar Container */}
              <div 
                style={{
                  width: '100%',
                  height: '10px',
                  borderRadius: '10px',
                  background: 'rgba(217, 119, 127, 0.15)',
                  overflow: 'hidden',
                  position: 'relative'
                }}
              >
                <div 
                  style={{
                    width: `${stat.percentage}%`,
                    height: '100%',
                    borderRadius: '10px',
                    background: stat.color === 'gold'
                      ? 'linear-gradient(90deg, #D4AF37 0%, #F7E7B4 100%)'
                      : 'linear-gradient(90deg, #B91C1C 0%, #D9777F 100%)',
                    transition: 'width 1.2s cubic-bezier(0.16, 1, 0.3, 1)'
                  }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Funny Microcopy at bottom */}
      <div 
        style={{
          textAlign: 'center',
          marginTop: '36px',
          fontSize: '0.9rem',
          color: 'var(--text-muted)',
          fontStyle: 'italic',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px'
        }}
      >
        <ShieldAlert size={15} className="text-crimson" />
        {RAKHI_CONFIG.STATS.FOOTER_TEXT}
      </div>
    </section>
  );
}
