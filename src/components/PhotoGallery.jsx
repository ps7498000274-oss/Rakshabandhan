import React, { useState } from 'react';
import { RAKHI_CONFIG } from '../config/rakhiConfig';
import { Camera, X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';

export default function PhotoGallery() {
  const [activePhotoIndex, setActivePhotoIndex] = useState(null);

  const photos = RAKHI_CONFIG.GALLERY.PHOTOS;

  const openLightbox = (index) => {
    setActivePhotoIndex(index);
  };

  const closeLightbox = () => {
    setActivePhotoIndex(null);
  };

  const nextPhoto = (e) => {
    e.stopPropagation();
    if (activePhotoIndex !== null) {
      setActivePhotoIndex((activePhotoIndex + 1) % photos.length);
    }
  };

  const prevPhoto = (e) => {
    e.stopPropagation();
    if (activePhotoIndex !== null) {
      setActivePhotoIndex((activePhotoIndex - 1 + photos.length) % photos.length);
    }
  };

  return (
    <section id="gallery" className="section-padding">
      <div style={{ textAlign: 'center', marginBottom: '50px' }}>
        <span className="badge-gold">
          <Camera size={14} />
          CHAPTER 05
        </span>
        <h2 
          style={{
            fontSize: 'clamp(2rem, 4.5vw, 3rem)',
            marginTop: '16px',
            color: 'var(--text-dark)'
          }}
        >
          {RAKHI_CONFIG.GALLERY.HEADING}
        </h2>
      </div>

      {/* Masonry Photo Grid */}
      <div 
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
          gap: '20px',
          maxWidth: '1080px',
          margin: '0 auto'
        }}
      >
        {photos.map((photo, idx) => (
          <div 
            key={photo.id}
            onClick={() => openLightbox(idx)}
            style={{
              position: 'relative',
              borderRadius: '18px',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-md)',
              cursor: 'pointer',
              height: idx % 3 === 0 ? '340px' : '260px',
              transition: 'var(--transition-bounce)'
            }}
            className="gallery-card-item"
          >
            {/* REPLACE THIS IMAGE WITH SISTER PHOTO */}
            <img 
              src={photo.url} 
              alt={photo.caption}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
                transition: 'transform 0.5s ease'
              }}
              loading="lazy"
            />
            
            {/* Hover overlay with caption */}
            <div 
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to top, rgba(20, 7, 10, 0.85) 0%, transparent 60%)',
                opacity: 0,
                transition: 'opacity 0.3s ease',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
                padding: '20px',
                color: '#FFF'
              }}
              className="gallery-hover-overlay"
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '0.95rem', fontWeight: 500 }}>{photo.caption}</span>
                <Maximize2 size={16} className="text-gold" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Fullscreen Lightbox Modal */}
      {activePhotoIndex !== null && (
        <div className="lightbox-backdrop" onClick={closeLightbox}>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button className="lightbox-close-btn" onClick={closeLightbox} aria-label="Close photo">
              <X size={24} />
            </button>

            {/* Navigation Arrows */}
            <button 
              onClick={prevPhoto}
              style={{
                position: 'absolute',
                left: '-60px',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'rgba(255, 255, 255, 0.15)',
                border: 'none',
                color: '#FFF',
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}
              aria-label="Previous photo"
            >
              <ChevronLeft size={24} />
            </button>

            <button 
              onClick={nextPhoto}
              style={{
                position: 'absolute',
                right: '-60px',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'rgba(255, 255, 255, 0.15)',
                border: 'none',
                color: '#FFF',
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}
              aria-label="Next photo"
            >
              <ChevronRight size={24} />
            </button>

            {/* REPLACE THIS IMAGE WITH SISTER PHOTO IN LIGHTBOX */}
            <img 
              src={photos[activePhotoIndex].url} 
              alt={photos[activePhotoIndex].caption} 
              className="lightbox-image"
            />
            
            <p className="lightbox-caption">
              {photos[activePhotoIndex].caption}
            </p>
          </div>
        </div>
      )}

      {/* Inline styles for hover overlay effect */}
      <style>{`
        .gallery-card-item:hover .gallery-hover-overlay {
          opacity: 1 !important;
        }
        .gallery-card-item:hover img {
          transform: scale(1.06);
        }
      `}</style>
    </section>
  );
}
