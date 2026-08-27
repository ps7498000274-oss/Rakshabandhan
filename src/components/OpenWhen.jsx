import React, { useState } from 'react';
import { RAKHI_CONFIG } from '../config/rakhiConfig';
import { Mail, X, Heart, Sparkles, Flame, Smile, CloudRain } from 'lucide-react';

const ICON_MAP = {
  'cloud-rain': CloudRain,
  'heart-handshake': Heart,
  'flame': Flame,
  'smile': Smile,
  'sparkles': Sparkles
};

export default function OpenWhen() {
  const [activeEnvelope, setActiveEnvelope] = useState(null);

  const openLetter = (card) => {
    setActiveEnvelope(card);
  };

  const closeLetter = () => {
    setActiveEnvelope(null);
  };

  return (
    <section id="open-when" className="section-padding">
      <div style={{ textAlign: 'center', marginBottom: '50px' }}>
        <span className="badge-rose">
          <Mail size={14} />
          CHAPTER 06
        </span>
        <h2 
          style={{
            fontSize: 'clamp(2rem, 4.5vw, 3rem)',
            marginTop: '16px',
            color: 'var(--text-dark)'
          }}
        >
          {RAKHI_CONFIG.OPEN_WHEN.HEADING}
        </h2>
      </div>

      {/* Grid of physical envelope cards */}
      <div 
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '24px',
          maxWidth: '1000px',
          margin: '0 auto'
        }}
      >
        {RAKHI_CONFIG.OPEN_WHEN.CARDS.map((card) => {
          const IconComp = ICON_MAP[card.icon] || Mail;

          return (
            <div 
              key={card.id}
              onClick={() => openLetter(card)}
              className="envelope-card"
              role="button"
              aria-label={card.title}
            >
              <div className="envelope-seal">
                <IconComp size={24} />
              </div>
              <h3 
                style={{
                  fontSize: '1rem',
                  fontFamily: 'var(--font-body)',
                  fontWeight: 700,
                  letterSpacing: '0.04em',
                  color: 'var(--text-dark)'
                }}
              >
                {card.title}
              </h3>
              <span 
                style={{
                  fontSize: '0.8rem',
                  color: 'var(--accent-crimson)',
                  marginTop: '10px',
                  fontWeight: 600
                }}
              >
                Click to unseal envelope ✉️
              </span>
            </div>
          );
        })}
      </div>

      {/* Unsealed Envelope Letter Reader Modal */}
      {activeEnvelope && (
        <div className="lightbox-backdrop" onClick={closeLetter}>
          <div 
            className="handwritten-card"
            style={{
              maxWidth: '560px',
              width: '100%',
              margin: 'auto',
              position: 'relative',
              animation: 'popIn 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              className="lightbox-close-btn" 
              onClick={closeLetter}
              style={{ top: '-16px', right: '-16px', background: 'var(--text-dark)' }}
              aria-label="Close letter"
            >
              <X size={20} />
            </button>

            <div style={{ textAlign: 'center', marginBottom: '20px' }}>
              <span className="badge-rose" style={{ marginBottom: '8px' }}>
                {activeEnvelope.title}
              </span>
            </div>

            <div className="handwritten-font" style={{ whiteSpace: 'pre-line', color: 'var(--text-dark)' }}>
              {activeEnvelope.message}
            </div>

            <div style={{ marginTop: '28px', textAlign: 'right', fontWeight: 600, color: 'var(--accent-crimson)' }}>
              — With love, your brother ❤️
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes popIn {
          0% { transform: scale(0.85); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </section>
  );
}
