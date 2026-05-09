import React from 'react';
import './Hero.css';
import heroLens from '../assets/hero-lens.png';
import heroPhoto from '../assets/hero-photo.png';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-visual">
        <div className="lens-container">
          <img src={heroLens} alt="Polaroid I2 Lens" className="hero-lens" />
        </div>
        <div className="photo-container">
          <img src={heroPhoto} alt="Polaroid Photo" className="hero-photo" />
        </div>
      </div>
      
      <div className="hero-content">
        <h1 className="hero-title">IMPERFECTLY PERFECT</h1>
        <p className="hero-subtitle">The first analog instant camera with built-in manual controls.</p>
      </div>

      <div className="scroll-indicator">
        <span>Scroll to discover</span>
        <div className="indicator-line"></div>
      </div>
    </section>
  );
};

export default Hero;
