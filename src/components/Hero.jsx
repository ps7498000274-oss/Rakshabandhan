import React from 'react';
import { RAKHI_CONFIG } from '../config/rakhiConfig';
import { Heart, Sparkles, ArrowRight } from 'lucide-react';

export default function Hero() {
  const handleStart = () => {
    const nextSection = document.getElementById('story-intro');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="hero"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '80px 24px 40px 24px',
        overflow: 'hidden',
        background: 'radial-gradient(circle at 50% 30%, rgba(244, 232, 238, 0.7) 0%, rgba(250, 247, 242, 0.95) 70%)'
      }}
    >
      {/* Background ambient lighting blur */}
      <div 
        style={{
          position: 'absolute',
          top: '20%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, rgba(217, 119, 127, 0.15) 0%, rgba(212, 175, 55, 0.08) 50%, transparent 70%)',
          filter: 'blur(60px)',
          borderRadius: '50%',
          pointerEvents: 'none'
        }}
      />

      <div style={{ maxWidth: '780px', position: 'relative', zIndex: 2 }}>
        {/* Top Badge */}
        <div style={{ marginBottom: '28px' }}>
          <span className="badge-gold" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <Sparkles size={14} className="text-gold" />
            {RAKHI_CONFIG.HERO.TOP_BADGE}
          </span>
        </div>

        {/* Large Headline */}
        <h1 
          style={{
            fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
            fontFamily: 'var(--font-heading)',
            color: 'var(--text-dark)',
            marginBottom: '24px',
            lineHeight: 1.15,
            letterSpacing: '-0.02em'
          }}
        >
          {RAKHI_CONFIG.HERO.HEADLINE_LINE1}<br />
          <span className="text-rose-gradient">{RAKHI_CONFIG.HERO.HEADLINE_LINE2}</span>
        </h1>

        {/* Subhead Paragraphs */}
        <p 
          style={{
            fontSize: 'clamp(1.1rem, 2.2vw, 1.4rem)',
            color: 'var(--text-muted)',
            marginBottom: '8px',
            fontWeight: 400
          }}
        >
          {RAKHI_CONFIG.HERO.SUBHEAD_LINE1}
        </p>
        <p 
          style={{
            fontSize: 'clamp(1.1rem, 2.2vw, 1.4rem)',
            color: 'var(--text-dark)',
            marginBottom: '20px',
            fontWeight: 600
          }}
        >
          {RAKHI_CONFIG.HERO.SUBHEAD_LINE2}
        </p>
        
        <p 
          style={{
            fontSize: 'clamp(0.95rem, 1.8vw, 1.15rem)',
            color: 'var(--accent-crimson)',
            fontStyle: 'italic',
            marginBottom: '40px',
            fontFamily: 'var(--font-heading)'
          }}
        >
          "{RAKHI_CONFIG.HERO.SUBHEAD_SMALL}"
        </p>

        {/* Premium CTA Button */}
        <div>
          <button 
            onClick={handleStart}
            className="btn-primary-luxury"
            aria-label="Start the surprise"
          >
            <span>{RAKHI_CONFIG.HERO.CTA_BUTTON}</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </div>

      {/* Hero Footer */}
      <div 
        style={{
          marginTop: 'auto',
          paddingTop: '60px',
          fontSize: '0.88rem',
          color: 'var(--text-muted)',
          letterSpacing: '0.04em',
          position: 'relative',
          zIndex: 2
        }}
      >
        {RAKHI_CONFIG.HERO.FOOTER_NOTE}
      </div>
    </section>
  );
}
