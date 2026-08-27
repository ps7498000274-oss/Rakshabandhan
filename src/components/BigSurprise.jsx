import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { RAKHI_CONFIG } from '../config/rakhiConfig';
import { Gift, RotateCcw, HelpCircle, X, Sparkles, Heart } from 'lucide-react';
import RupeeNote500 from './RupeeNote500';

/**
 * BigSurprise Component
 * 
 * Features a realistic physical envelope with 3D flap opening,
 * suspense pause, ₹500 banknote sliding out from inside the pocket,
 * golden confetti, staggered reveal messages, real-world clue modal,
 * and a full interactive replay trigger.
 */
export default function BigSurprise() {
  // Animation states: 'closed' | 'opening' | 'suspense' | 'revealingNote' | 'revealed'
  const [animStage, setAnimStage] = useState('closed');
  const [showModal, setShowModal] = useState(false);

  const handleStartReveal = () => {
    if (animStage !== 'closed') return;

    // STEP 1: Envelope movement & Button fade out
    setAnimStage('opening');

    // STEP 3: Envelope Flap opens over 0.8s (after 0.4s initial delay)
    setTimeout(() => {
      // STEP 4: Suspense pause after flap opens
      setTimeout(() => {
        setAnimStage('suspense');

        // STEP 5: ₹500 Note emerges slowly from inside envelope (1.5s duration)
        setTimeout(() => {
          setAnimStage('revealingNote');
          fireConfetti();

          // STEP 6: Final revealed state
          setTimeout(() => {
            setAnimStage('revealed');
          }, 1500);

        }, 500); // 0.5s suspense pause

      }, 800); // 0.8s flap open animation

    }, 400); // 0.4s button fade & initial float
  };

  const handleReplay = () => {
    setShowModal(false);
    setAnimStage('closed');
  };

  const fireConfetti = () => {
    try {
      const count = 200;
      const defaults = { origin: { y: 0.65 } };

      const fire = (particleRatio, opts) => {
        confetti({
          ...defaults,
          ...opts,
          particleCount: Math.floor(count * particleRatio)
        });
      };

      fire(0.25, { spread: 26, startVelocity: 55, colors: ['#D4AF37', '#F7E7B4'] });
      fire(0.2, { spread: 60, colors: ['#B91C1C', '#10B981'] });
      fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
      fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, colors: ['#FFF', '#D4AF37'] });
      fire(0.1, { spread: 120, startVelocity: 45 });
    } catch (e) {
      console.log('Confetti effect failed:', e);
    }
  };

  const isEnvelopeOpen = animStage !== 'closed';
  const isFlapOpen = animStage !== 'closed';
  const isNoteEmerging = animStage === 'revealingNote' || animStage === 'revealed';
  const isFullyRevealed = animStage === 'revealed';

  return (
    <section 
      id="gift" 
      style={{
        background: 'linear-gradient(180deg, #14070A 0%, #200D14 100%)',
        color: '#FFF',
        padding: '100px 20px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Background Glow */}
      <div 
        style={{
          position: 'absolute',
          top: '45%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '550px',
          height: '550px',
          background: 'radial-gradient(circle, rgba(212, 175, 55, 0.18) 0%, rgba(185, 28, 28, 0.08) 45%, transparent 70%)',
          filter: 'blur(75px)',
          pointerEvents: 'none'
        }}
      />

      <div style={{ maxWidth: '720px', margin: '0 auto', position: 'relative', zIndex: 2 }}>
        {/* Section Heading & Transitions */}
        <p style={{ fontSize: '1.15rem', color: 'var(--accent-rose-soft)', fontStyle: 'italic', marginBottom: '8px' }}>
          "{RAKHI_CONFIG.GIFT.TRANSITION_1}"
        </p>

        <p style={{ fontSize: '1.45rem', color: 'var(--text-gold)', fontWeight: 600, marginBottom: '20px' }}>
          {RAKHI_CONFIG.GIFT.TRANSITION_2}
        </p>

        <h2 
          style={{
            fontSize: 'clamp(2rem, 5vw, 3.4rem)',
            color: '#FFF',
            marginBottom: '30px',
            fontFamily: 'var(--font-heading)',
            textShadow: '0 2px 10px rgba(0,0,0,0.5)'
          }}
        >
          {RAKHI_CONFIG.GIFT.TRANSITION_3}
        </h2>

        {/* ENVELOPE INTERACTIVE STAGE */}
        <div 
          style={{
            position: 'relative',
            width: '100%',
            maxWidth: '320px',
            height: '215px',
            margin: isNoteEmerging ? '110px auto 40px auto' : '40px auto 30px auto',
            perspective: '1000px',
            transition: 'margin 0.8s ease-out',
            userSelect: 'none'
          }}
          className={animStage === 'closed' ? 'envelope-floating-anim' : ''}
        >
          {/* Envelope Back Base Layer */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(145deg, #FDFBF7 0%, #F3ECDF 100%)',
              borderRadius: '16px',
              border: '1.5px solid #D4AF37',
              boxShadow: '0 15px 35px rgba(0, 0, 0, 0.45), inset 0 0 20px rgba(185, 28, 28, 0.05)',
              zIndex: 1,
              overflow: 'hidden'
            }}
          >
            {/* Interior shadow gradient */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '90px',
                background: 'linear-gradient(180deg, rgba(0,0,0,0.18) 0%, transparent 100%)'
              }}
            />
          </div>

          {/* ₹500 BANKNOTE LAYER (Slides UP from inside envelope) */}
          <div
            style={{
              position: 'absolute',
              left: '10px',
              right: '10px',
              bottom: '15px',
              zIndex: 2,
              transition: 'transform 1.5s cubic-bezier(0.25, 1, 0.5, 1)',
              transform: isNoteEmerging
                ? 'translateY(-140px) rotate(-1.5deg) scale(1.02)'
                : 'translateY(0px) rotate(0deg) scale(0.96)',
              filter: 'drop-shadow(0 8px 16px rgba(0,0,0,0.4))'
            }}
            className={isFullyRevealed ? 'note-gentle-float' : ''}
          >
            <RupeeNote500 amount={RAKHI_CONFIG.GIFT.GIFT_AMOUNT || 500} />
          </div>

          {/* Envelope Front Pocket Layer (V-Cut shape) */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              borderRadius: '16px',
              zIndex: 3,
              pointerEvents: 'none',
              overflow: 'hidden'
            }}
          >
            {/* V-Pocket Paper Geometry */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(135deg, #FBF8F1 0%, #EFE5D5 100%)',
                clipPath: 'polygon(0 38%, 50% 68%, 100% 38%, 100% 100%, 0 100%)',
                borderBottomLeftRadius: '16px',
                borderBottomRightRadius: '16px',
                boxShadow: 'inset 0 2px 8px rgba(0,0,0,0.08)'
              }}
            />

            {/* Gold & Crimson Trim Lines */}
            <svg
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
              viewBox="0 0 320 215"
              preserveAspectRatio="none"
            >
              <polyline
                points="0,81.7 160,146.2 320,81.7"
                fill="none"
                stroke="#D4AF37"
                strokeWidth="2"
              />
              <polyline
                points="0,84 160,148.5 320,84"
                fill="none"
                stroke="#B91C1C"
                strokeWidth="1.5"
                strokeDasharray="4 2"
              />
            </svg>

            {/* Envelope Text */}
            <div
              style={{
                position: 'absolute',
                bottom: '20px',
                left: 0,
                right: 0,
                textAlign: 'center',
                color: '#80051D',
                fontWeight: 700,
                fontSize: '0.92rem',
                letterSpacing: '0.3px',
                textShadow: '0 1px 0 rgba(255,255,255,0.8)'
              }}
            >
              {RAKHI_CONFIG.GIFT.ENVELOPE_LABEL}
            </div>
          </div>

          {/* Envelope Top Flap Layer (Animated 3D hinge) */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '118px',
              transformOrigin: 'top center',
              transformStyle: 'preserve-3d',
              transition: 'transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
              transform: isFlapOpen ? 'rotateX(180deg)' : 'rotateX(0deg)',
              zIndex: (animStage === 'closed' || animStage === 'opening') ? 4 : 0,
              pointerEvents: 'none'
            }}
          >
            {/* Triangular Paper Flap */}
            <div
              style={{
                width: '100%',
                height: '100%',
                background: 'linear-gradient(180deg, #FDFBF7 0%, #EBE1D0 100%)',
                clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                borderTopLeftRadius: '16px',
                borderTopRightRadius: '16px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.18)'
              }}
            />

            {/* Gold Accent Border */}
            <svg
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
              viewBox="0 0 320 118"
              preserveAspectRatio="none"
            >
              <polygon
                points="0,0 320,0 160,118"
                fill="none"
                stroke="#D4AF37"
                strokeWidth="2"
              />
            </svg>

            {/* Wax Seal Stamp on Flap Tip */}
            <div
              style={{
                position: 'absolute',
                left: '50%',
                bottom: '6px',
                transform: 'translateX(-50%)',
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, #DC2626 0%, #991B1B 70%, #7F1D1D 100%)',
                border: '1.5px solid #D4AF37',
                boxShadow: '0 2px 6px rgba(0,0,0,0.35)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FFF',
                fontSize: '0.75rem',
                fontWeight: 'bold'
              }}
            >
              ❤️
            </div>
          </div>
        </div>

        {/* SUBTITLE & INITIAL TRIGGER BUTTON */}
        {animStage === 'closed' && (
          <div style={{ animation: 'fadeIn 0.5s ease', marginTop: '10px' }}>
            <p style={{ fontSize: '1.05rem', color: 'var(--accent-rose-soft)', marginBottom: '24px' }}>
              {RAKHI_CONFIG.GIFT.ENVELOPE_SUBTITLE}
            </p>

            <button 
              onClick={handleStartReveal}
              className="btn-primary-luxury"
              aria-label="Open my gift"
            >
              <Gift size={20} />
              <span>{RAKHI_CONFIG.GIFT.BUTTON_TEXT}</span>
            </button>
          </div>
        )}

        {/* STAGGERED REVEAL MESSAGES & ACTIONS */}
        {isFullyRevealed && (
          <div 
            style={{
              animation: 'fadeInUp 0.8s ease',
              marginTop: '30px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '16px'
            }}
          >
            {/* Amount Banner */}
            <div 
              style={{
                fontSize: 'clamp(3rem, 7vw, 4.8rem)',
                fontWeight: 800,
                fontFamily: 'var(--font-heading)',
                color: 'var(--text-gold)',
                textShadow: '0 0 25px rgba(212, 175, 55, 0.4)',
                lineHeight: 1
              }}
            >
              {RAKHI_CONFIG.GIFT.AMOUNT}
            </div>

            {/* Gift Message */}
            <p style={{ fontSize: '1.2rem', color: '#FFF', fontWeight: 500, maxWidth: '500px' }}>
              {RAKHI_CONFIG.GIFT.GIFT_MESSAGE}
            </p>

            {/* Playful Footnote */}
            <p style={{ fontSize: '0.95rem', color: 'var(--accent-rose-soft)', fontStyle: 'italic', maxWidth: '450px' }}>
              "{RAKHI_CONFIG.GIFT.FOOTNOTE}"
            </p>

            {/* Action Buttons Row */}
            <div 
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                gap: '16px',
                marginTop: '16px'
              }}
            >
              {/* WHERE IS MY MONEY? Button */}
              <button
                onClick={() => setShowModal(true)}
                className="btn-primary-luxury"
                style={{
                  background: 'linear-gradient(135deg, #B91C1C 0%, #80051D 100%)',
                  boxShadow: '0 4px 20px rgba(185, 28, 28, 0.4)'
                }}
              >
                <HelpCircle size={18} />
                <span>{RAKHI_CONFIG.GIFT.REAL_GIFT_BUTTON_TEXT}</span>
              </button>

              {/* REPLAY THE MAGIC Button */}
              <button
                onClick={handleReplay}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '14px 24px',
                  borderRadius: '50px',
                  background: 'rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(212, 175, 55, 0.4)',
                  color: 'var(--text-gold)',
                  fontWeight: 600,
                  fontSize: '0.95rem',
                  cursor: 'pointer',
                  transition: 'var(--transition-bounce)'
                }}
              >
                <RotateCcw size={18} />
                <span>{RAKHI_CONFIG.GIFT.REPLAY_BUTTON_TEXT}</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* REAL WORLD SURPRISE CLUE MODAL */}
      {showModal && (
        <div 
          className="lightbox-backdrop"
          onClick={() => setShowModal(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(10, 3, 5, 0.85)',
            backdropFilter: 'blur(12px)',
            zIndex: 999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px'
          }}
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            style={{
              background: 'linear-gradient(145deg, #1C0B12 0%, #2A101C 100%)',
              border: '1px solid rgba(212, 175, 55, 0.5)',
              borderRadius: '24px',
              padding: '36px 28px',
              maxWidth: '440px',
              width: '100%',
              textAlign: 'center',
              boxShadow: 'var(--shadow-gold)',
              position: 'relative',
              animation: 'fadeInUp 0.4s ease'
            }}
          >
            {/* Close Button */}
            <button
              onClick={() => setShowModal(false)}
              style={{
                position: 'absolute',
                top: '16px',
                right: '16px',
                background: 'rgba(255, 255, 255, 0.1)',
                border: 'none',
                color: '#FFF',
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}
              aria-label="Close modal"
            >
              <X size={20} />
            </button>

            <div 
              style={{
                width: '56px',
                height: '56px',
                borderRadius: '50%',
                background: 'rgba(212, 175, 55, 0.15)',
                border: '1px solid var(--accent-gold)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 20px auto',
                color: 'var(--text-gold)'
              }}
            >
              <Sparkles size={28} />
            </div>

            <h3 
              style={{
                fontSize: '1.75rem',
                color: 'var(--text-gold)',
                marginBottom: '14px',
                fontFamily: 'var(--font-heading)'
              }}
            >
              {RAKHI_CONFIG.GIFT.REAL_GIFT_TITLE}
            </h3>

            <p style={{ fontSize: '1.1rem', color: '#FFF', lineHeight: 1.5, marginBottom: '16px' }}>
              {RAKHI_CONFIG.GIFT.REAL_GIFT_CLUE_MESSAGE}
            </p>

            <button
              onClick={() => setShowModal(false)}
              className="btn-primary-luxury"
              style={{ width: '100%', marginTop: '10px' }}
            >
              Got it! 🤫
            </button>
          </div>
        </div>
      )}

      {/* KEYFRAME ANIMATIONS & HOVER STYLES */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .envelope-floating-anim {
          animation: floatEnvelope 3.5s ease-in-out infinite;
        }
        @keyframes floatEnvelope {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        .note-gentle-float {
          animation: floatEmergingNote 3s ease-in-out infinite;
        }
        @keyframes floatEmergingNote {
          0%, 100% { transform: translateY(-140px) rotate(-1.5deg) scale(1.02); }
          50% { transform: translateY(-147px) rotate(-0.5deg) scale(1.03); }
        }
      `}</style>
    </section>
  );
}
