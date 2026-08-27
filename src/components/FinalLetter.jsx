import React from 'react';
import { RAKHI_CONFIG } from '../config/rakhiConfig';
import { Feather } from 'lucide-react';

export default function FinalLetter() {
  return (
    <section id="final-letter" className="section-padding">
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <span className="badge-rose">
          <Feather size={14} />
          CHAPTER 09
        </span>
        <h2 
          style={{
            fontSize: 'clamp(2rem, 4.5vw, 3rem)',
            marginTop: '16px',
            color: 'var(--text-dark)'
          }}
        >
          {RAKHI_CONFIG.FINAL_LETTER.HEADING}
        </h2>
      </div>

      {/* Realistic Handwritten Scrapbook Paper Card */}
      <div 
        className="handwritten-card"
        style={{
          maxWidth: '720px',
          margin: '0 auto'
        }}
      >
        <div 
          className="handwritten-font"
          style={{
            whiteSpace: 'pre-line',
            color: '#2A101A'
          }}
        >
          {RAKHI_CONFIG.FINAL_LETTER.LETTER_TEXT}
        </div>

        <div 
          className="handwritten-font"
          style={{
            marginTop: '36px',
            textAlign: 'right',
            fontWeight: 700,
            color: 'var(--accent-crimson)',
            fontSize: '2rem'
          }}
        >
          {RAKHI_CONFIG.FINAL_LETTER.SIGNATURE}
        </div>
      </div>
    </section>
  );
}
