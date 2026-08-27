import React from 'react';
import { RAKHI_CONFIG } from '../config/rakhiConfig';
import { RotateCcw, Heart, Stars } from 'lucide-react';

export default function FinalScreen() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section 
      id="finale"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '80px 24px 40px 24px',
        background: 'radial-gradient(circle at 50% 50%, rgba(244, 232, 238, 0.9) 0%, rgba(250, 247, 242, 1) 80%)',
        overflow: 'hidden'
      }}
    >
      <div style={{ maxWidth: '800px', position: 'relative', zIndex: 2 }}>
        <Stars size={36} className="text-gold" style={{ margin: '0 auto 24px auto', opacity: 0.8 }} />

        {/* Emotional Quote */}
        <h2 
          style={{
            fontSize: 'clamp(2rem, 5vw, 3.8rem)',
            fontFamily: 'var(--font-heading)',
            color: 'var(--text-dark)',
            lineHeight: 1.25,
            marginBottom: '32px'
          }}
        >
          {RAKHI_CONFIG.FINAL_SCREEN.QUOTE_LINE1}<br />
          <span className="text-rose-gradient">
            {RAKHI_CONFIG.FINAL_SCREEN.QUOTE_LINE2}<br />
            {RAKHI_CONFIG.FINAL_SCREEN.QUOTE_LINE3}
          </span>
        </h2>

        {/* Happy Raksha Bandhan */}
        <div 
          style={{
            fontSize: 'clamp(1.5rem, 3.5vw, 2.5rem)',
            fontFamily: 'var(--font-heading)',
            color: 'var(--accent-crimson)',
            fontWeight: 700,
            marginBottom: '12px'
          }}
        >
          {RAKHI_CONFIG.FINAL_SCREEN.GREETING}
        </div>

        {/* Signature */}
        <div 
          style={{
            fontSize: '1.2rem',
            color: 'var(--text-muted)',
            fontWeight: 500,
            marginBottom: '60px'
          }}
        >
          {RAKHI_CONFIG.FINAL_SCREEN.SIGNATURE}
        </div>

        {/* Replay Surprise Button */}
        <div>
          <button 
            onClick={scrollToTop}
            className="btn-primary-luxury"
            aria-label="Replay the surprise"
          >
            <RotateCcw size={18} />
            <span>{RAKHI_CONFIG.FINAL_SCREEN.REPLAY_BUTTON}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
