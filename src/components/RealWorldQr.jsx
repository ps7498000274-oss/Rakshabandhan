import React from 'react';
import { RAKHI_CONFIG } from '../config/rakhiConfig';
import { QrCode, Compass, Lock } from 'lucide-react';

export default function RealWorldQr() {
  return (
    <section id="qr-section" className="section-padding">
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <span className="badge-gold">
          <Compass size={14} />
          CHAPTER 08
        </span>
        <h2 
          style={{
            fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
            marginTop: '16px',
            color: 'var(--text-dark)'
          }}
        >
          {RAKHI_CONFIG.QR_SECTION.HEADING}
        </h2>
        <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', marginTop: '8px' }}>
          {RAKHI_CONFIG.QR_SECTION.SUBTEXT}
        </p>
      </div>

      {/* Mystery QR Placeholder Card */}
      <div 
        className="glass-card"
        style={{
          maxWidth: '420px',
          margin: '0 auto',
          padding: '36px 28px',
          textAlign: 'center',
          border: '1px solid rgba(212, 175, 55, 0.3)',
          boxShadow: 'var(--shadow-gold)'
        }}
      >
        <span className="badge-rose" style={{ marginBottom: '20px' }}>
          <QrCode size={14} />
          {RAKHI_CONFIG.QR_SECTION.BADGE_TEXT}
        </span>

        {/* REPLACE QR CODE IMAGE SOURCE IN RAKHI_CONFIG.QR_SECTION.QR_IMAGE_URL */}
        <div 
          style={{
            width: '200px',
            height: '200px',
            margin: '0 auto 20px auto',
            padding: '12px',
            background: '#FFF',
            borderRadius: '16px',
            boxShadow: 'var(--shadow-md)',
            border: '2px dashed var(--accent-pink-main)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <img 
            src={RAKHI_CONFIG.QR_SECTION.QR_IMAGE_URL} 
            alt="Real world surprise QR code"
            style={{ width: '100%', height: '100%', objectFit: 'contain' }}
          />
        </div>

        <p style={{ fontSize: '0.9rem', color: 'var(--accent-crimson)', fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
          <Lock size={14} />
          {RAKHI_CONFIG.QR_SECTION.WARNING_TEXT}
        </p>
      </div>
    </section>
  );
}
