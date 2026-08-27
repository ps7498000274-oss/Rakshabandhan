import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Music } from 'lucide-react';
import { RAKHI_CONFIG } from '../config/rakhiConfig';

const NAV_SECTIONS = [
  { id: 'hero', label: 'Start' },
  { id: 'story-intro', label: '01. Story' },
  { id: 'timeline', label: '02. Timeline' },
  { id: 'unsaid', label: '03. Unsaid' },
  { id: 'stats', label: '04. Stats' },
  { id: 'gallery', label: '05. Gallery' },
  { id: 'open-when', label: '06. Open When' },
  { id: 'gift', label: '07. Surprise' },
  { id: 'qr-section', label: '08. Mystery' },
  { id: 'final-letter', label: '09. Letter' },
  { id: 'finale', label: '10. Finale' }
];

export default function Navigation() {
  const [activeSection, setActiveSection] = useState('hero');
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    // Create audio element for background music
    audioRef.current = new Audio(RAKHI_CONFIG.MUSIC.URL);
    audioRef.current.loop = true;
    audioRef.current.volume = 0.5;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const toggleMusic = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(err => {
          console.warn("Audio play prevented by browser policy:", err);
          setIsPlaying(false);
        });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 250;
      
      for (let i = NAV_SECTIONS.length - 1; i >= 0; i--) {
        const sec = document.getElementById(NAV_SECTIONS[i].id);
        if (sec && sec.offsetTop <= scrollPosition) {
          setActiveSection(NAV_SECTIONS[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Floating Audio Button Top Right */}
      <button 
        onClick={toggleMusic}
        className={`music-toggle-btn ${isPlaying ? 'playing' : ''}`}
        title="Toggle Background Music"
        aria-label="Toggle Music"
      >
        {isPlaying ? (
          <>
            <Music className="w-4 h-4 music-note-icon text-crimson" size={16} />
            <span>{RAKHI_CONFIG.MUSIC.LABEL_ON}</span>
          </>
        ) : (
          <>
            <VolumeX className="w-4 h-4 text-muted" size={16} />
            <span>{RAKHI_CONFIG.MUSIC.LABEL_OFF}</span>
          </>
        )}
      </button>

      {/* Floating Chapter Progress Bar */}
      <nav className="floating-nav" aria-label="Chapter navigation">
        {NAV_SECTIONS.map((sec, idx) => (
          <button
            key={sec.id}
            onClick={() => scrollToSection(sec.id)}
            className={`nav-dot-wrapper ${activeSection === sec.id ? 'active' : ''}`}
            aria-label={`Scroll to ${sec.label}`}
          >
            <div className="nav-dot"></div>
            <span className="nav-tooltip">{sec.label}</span>
          </button>
        ))}
      </nav>
    </>
  );
}
