import React from 'react';
import { RAKHI_CONFIG } from '../config/rakhiConfig';
import { Bookmark, Sparkles } from 'lucide-react';

export default function StoryIntro() {
  return (
    <section id="story-intro" className="section-padding">
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <span className="badge-rose">
          <Bookmark size={13} />
          {RAKHI_CONFIG.STORY_INTRO.CHAPTER_BADGE}
        </span>
        <h2 
          style={{
            fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
            marginTop: '16px',
            color: 'var(--text-dark)'
          }}
        >
          {RAKHI_CONFIG.STORY_INTRO.SECTION_HEADING}
        </h2>
      </div>

      <div 
        className="glass-card"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '36px',
          padding: '36px',
          alignItems: 'center'
        }}
      >
        {/* Large Cinematic Image Card */}
        <div 
          style={{
            position: 'relative',
            borderRadius: '20px',
            overflow: 'hidden',
            boxShadow: 'var(--shadow-md)'
          }}
        >
          {/* REPLACE THIS IMAGE WITH SISTER PHOTO 01 */}
          <img 
            src={RAKHI_CONFIG.STORY_INTRO.IMAGE_URL} 
            alt="Sister & Brother Story" 
            style={{
              width: '100%',
              height: '380px',
              objectFit: 'cover',
              display: 'block',
              transition: 'var(--transition-smooth)'
            }}
            loading="lazy"
          />
          <div 
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              padding: '16px 20px',
              background: 'linear-gradient(transparent, rgba(20, 7, 10, 0.75))',
              color: '#FFF',
              fontSize: '0.85rem',
              fontWeight: 500
            }}
          >
            {RAKHI_CONFIG.STORY_INTRO.IMAGE_CAPTION}
          </div>
        </div>

        {/* Narrative Text */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <h3 
            style={{
              fontSize: 'clamp(1.5rem, 3vw, 2.2rem)',
              color: 'var(--accent-crimson)',
              lineHeight: 1.25
            }}
          >
            {RAKHI_CONFIG.STORY_INTRO.HEADLINE}
          </h3>

          <div 
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              color: 'var(--text-muted)',
              fontSize: '1.05rem'
            }}
          >
            {RAKHI_CONFIG.STORY_INTRO.PARAGRAPHS.map((paragraph, index) => (
              <p 
                key={index}
                style={{
                  fontWeight: index === RAKHI_CONFIG.STORY_INTRO.PARAGRAPHS.length - 1 ? 600 : 400,
                  color: index === RAKHI_CONFIG.STORY_INTRO.PARAGRAPHS.length - 1 ? 'var(--text-dark)' : 'var(--text-muted)'
                }}
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
