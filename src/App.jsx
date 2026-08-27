import React from 'react';
import Navigation from './components/Navigation';
import PetalCanvas from './components/PetalCanvas';
import Hero from './components/Hero';
import StoryIntro from './components/StoryIntro';
import MemoryTimeline from './components/MemoryTimeline';
import ThingsIDontSay from './components/ThingsIDontSay';
import SisterStats from './components/SisterStats';
import PhotoGallery from './components/PhotoGallery';
import OpenWhen from './components/OpenWhen';
import BigSurprise from './components/BigSurprise';
import RealWorldQr from './components/RealWorldQr';
import FinalLetter from './components/FinalLetter';
import FinalScreen from './components/FinalScreen';
import './styles/index.css';

export default function App() {
  return (
    <div className="rakhi-app-root">
      {/* Floating Canvas for Rose Petal & Golden Light Particle Physics */}
      <PetalCanvas />

      {/* Floating Chapter Progress Navigation & Music Toggle */}
      <Navigation />

      {/* Main Experience Journey */}
      <main>
        <Hero />
        <StoryIntro />
        <MemoryTimeline />
        <ThingsIDontSay />
        <SisterStats />
        <PhotoGallery />
        <OpenWhen />
        <BigSurprise />
        <RealWorldQr />
        <FinalLetter />
        <FinalScreen />
      </main>
    </div>
  );
}
