import React from 'react';
import realNoteImg from '../assets/real-500-note.png';

/**
 * RupeeNote500 Component
 * Displays the authentic photograph of the Indian ₹500 Banknote.
 * Preserves true photograph appearance, sharp details, and realistic paper depth.
 */
export default function RupeeNote500({ amount = 500 }) {
  return (
    <div
      className="rupee-note-photo-wrapper"
      style={{
        width: '100%',
        maxWidth: '310px',
        height: '144px',
        borderRadius: '6px',
        overflow: 'hidden',
        boxShadow: '0 12px 28px rgba(0, 0, 0, 0.45)',
        position: 'relative',
        margin: '0 auto',
        boxSizing: 'border-box',
        background: '#819280'
      }}
    >
      {/* Real Photograph of ₹500 Note */}
      <img
        src={realNoteImg}
        alt="Real ₹500 Indian Currency Note Photograph"
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center',
          transform: 'scale(1.06)',
          display: 'block',
          borderRadius: '4px',
          filter: 'contrast(1.02) brightness(1.01)'
        }}
        loading="eager"
      />
      
      {/* Subtle realistic paper depth overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          boxShadow: 'inset 0 0 8px rgba(0, 0, 0, 0.25)',
          borderRadius: '6px',
          pointerEvents: 'none'
        }}
      />
    </div>
  );
}
